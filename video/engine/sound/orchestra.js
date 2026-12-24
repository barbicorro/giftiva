import { execFile } from "node:child_process";
import { existsSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { promisify } from "node:util";

import { midi } from "./midi.js";
import { RATE, Track } from "./synth.js";

const { SOUNDFONT = "/usr/share/sounds/sf2/FluidR3_GM.sf2" } = process.env;

/** Volumen de las redes, en LUFS. */
const LOUDNESS = -14;

/** El instrumento de General MIDI, el volumen y el lugar de cada parte. */
const INSTRUMENTS = {
  spiccato: { program: 48, volume: 1.7, pan: -0.25 },
  cellos: { program: 42, volume: 1.7, pan: 0.3 },
  strings: { program: 48, volume: 0.36, pan: 0 },
  violins: { program: 48, volume: 1.1, pan: -0.35 },
  basses: { program: 43, volume: 0.42, pan: 0.15 },
  pizzicato: { program: 45, volume: 1.5, pan: 0 },
  choir: { program: 52, volume: 0.42, pan: 0 },
  horns: { program: 60, volume: 0.5, pan: -0.15 },
  trombones: { program: 57, volume: 0.42, pan: 0.25 },
  trumpets: { program: 61, volume: 0.42, pan: 0.15 },
  celesta: { program: 8, volume: 1.3, pan: 0.1 },
  timpani: { program: 47, volume: 2, pan: 0 },
  taiko: { program: 116, volume: 3.2, pan: 0 },
  snare: { program: 48, volume: 2.2, pan: 0.05, drums: true },
};

const execute = promisify(execFile);
const run = (command, args) =>
  execute(command, args.map(String), { maxBuffer: 1e8 });
const ffmpeg = (...args) => run("ffmpeg", ["-hide_banner", "-y", ...args]);

export class Score {
  parts = new Map();

  play = (name, time, note, length, velocity) => {
    if (!INSTRUMENTS[name]) throw new Error(`No existe el instrumento ${name}`);
    if (!this.parts.has(name)) this.parts.set(name, []);
    this.parts
      .get(name)
      .push({ time, note, length, velocity: Math.min(127, velocity) });
  };
}

/** La sala: un eco que se apaga en dos segundos y medio. */
function buildRoom() {
  const room = new Track(2.6);
  for (const pan of [-1, 1])
    room.add(0.018, 2.5, (t) => room.noise() * Math.exp(-t * 2.7), { pan });
  return room.wav();
}

async function measure(file) {
  const { stderr } = await ffmpeg(
    "-i",
    file,
    "-af",
    "ebur128",
    "-f",
    "null",
    "-",
  );
  return Number(/I:\s+(-?[\d.]+) LUFS\s+Threshold/.exec(stderr)[1]);
}

/** Toca la partitura, le suma los efectos y la deja al volumen de las redes. */
export async function perform({ score, effects, length, folder }) {
  if (!existsSync(SOUNDFONT))
    throw new Error("Falta el banco de sonidos: mirá docs/video.md");
  const path = (name) => join(folder, name);
  const names = [...score.parts.keys()];
  writeFileSync(path("effects.wav"), effects.wav());
  writeFileSync(path("room.wav"), buildRoom());
  await Promise.all(
    names.map(async (name) => {
      const { program, drums } = INSTRUMENTS[name];
      writeFileSync(
        path(`${name}.mid`),
        midi({ program, drums, notes: score.parts.get(name) }),
      );
      await run("fluidsynth", [
        "-niq",
        "-R",
        0,
        "-C",
        0,
        "-g",
        0.6,
        "-r",
        RATE,
        "-F",
        path(`${name}.wav`),
        SOUNDFONT,
        path(`${name}.mid`),
      ]);
    }),
  );

  const inputs = [...names, "effects", "room"].flatMap((name) => [
    "-i",
    path(`${name}.wav`),
  ]);
  const effectsInput = names.length;
  const roomInput = names.length + 1;
  const mix = [
    ...names.map((name, i) => {
      const { volume, pan } = INSTRUMENTS[name];
      return `[${i}]volume=${volume},stereotools=balance_out=${pan},apad=whole_dur=${length},atrim=0:${length}[part${i}]`;
    }),
    `${names.map((_, i) => `[part${i}]`).join("")}amix=${names.length}:normalize=0,highpass=28,asplit[dry][send]`,
    `[send]highpass=180[bright];[bright][${roomInput}]afir=dry=0:wet=1,volume=0.5[hall]`,
    // Menos grave y más brillo: casi todos lo van a oír en un teléfono.
    "[dry][hall]amix=2:normalize=0,acompressor=threshold=0.2:ratio=2.5:attack=12:release=160:makeup=1.6,equalizer=f=3200:t=q:w=0.9:g=2,equalizer=f=300:t=q:w=1:g=-2,bass=g=-8:f=95,treble=g=4:f=5000[orchestra]",
    `[orchestra][${effectsInput}]amix=2:normalize=0,atrim=0:${length}`,
  ].join(";");
  const rough = path("mix.wav");
  await ffmpeg(
    ...inputs,
    "-filter_complex",
    mix,
    "-c:a",
    "pcm_f32le",
    "-ar",
    RATE,
    rough,
  );

  const file = path("music.wav");
  let gain = LOUDNESS - (await measure(rough));
  // El limitador baja un poco el volumen, así que se corrige y se repite.
  for (let pass = 0; pass < 3; pass++) {
    const master = `volume=${gain}dB,alimiter=limit=0.79:attack=4:release=60:level=0,afade=t=out:st=${length - 0.9}:d=0.9`;
    await ffmpeg("-i", rough, "-af", master, "-c:a", "pcm_s24le", file);
    gain += LOUDNESS - (await measure(file));
  }
  return file;
}
