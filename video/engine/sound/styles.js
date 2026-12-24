import { chord } from "./chords.js";

const SIXTEENTH = 1 / 8;

/** Un redoble con una subida, que empuja a lo que viene. */
function swell({ play, fx }, end, length) {
  fx.riser(end - length, length, 0.35);
  for (let time = end - length; time < end; time += SIXTEENTH / 2)
    play("timpani", time, 45, 0.1, 40 + (78 * (time - end + length)) / length);
}

/** En puntas de pie: algo está por pasar. */
function tiptoe({ play }, { start, length, chords: [name = "Dm"] }) {
  const { bass, tones } = chord(name);
  for (let second = 0; second < length; second++) {
    const time = start + second;
    play("pizzicato", time, bass + second, 0.3, 118);
    for (const [i, note] of [...tones, tones[2] - 1].entries())
      play("pizzicato", time + i / 4, note + second, 0.2, 100);
  }
}

/** Un golpe seco. */
function hit({ play, fx }, { start, chords: [name = "Dm"] }) {
  const { bass, tones } = chord(name);
  fx.boom(start, 0.6);
  play("timpani", start, bass + 12, 1, 124);
  for (const note of [bass, bass + 12, ...tones])
    play("trombones", start, note, 0.8, 118);
}

/** Una caja de música, para respirar antes de lo más fuerte. */
function musicbox({ play }, { start, length, chords: [name = "D"] }) {
  const { tones } = chord(name);
  const climb = [12, 24].flatMap((octave) =>
    tones.map((note) => note + octave),
  );
  for (const [i, note] of climb.entries())
    play("celesta", start + (i * length * 0.9) / climb.length, note, 0.6, 104);
  for (const note of tones) play("strings", start, note, length, 60);
}

/** La orquesta entera. Con `force` de 0 a 1 va del suspenso al triunfo. */
function epic(
  { play },
  { start, length, end, chords, force = 1, melody = [] },
) {
  const bar = length / chords.length;
  const isFull = force > 0.8;
  for (const [index, name] of chords.entries()) {
    const from = start + index * bar;
    const to = Math.min(from + bar, end);
    const { bass, tones } = chord(name);
    // El motor: cuerdas en semicorcheas, con el acento en cada pulso.
    for (let i = 0; from + i * SIXTEENTH < to - 1e-6; i++) {
      const time = from + i * SIXTEENTH;
      const accent = force * (i % 4 === 0 ? 1 : 0.72);
      const tone = tones[[0, 2, 1, 2][i % 4]];
      play("spiccato", time, tone, 0.11, 112 * accent);
      if (isFull) play("spiccato", time, tone + 12, 0.1, 88 * accent);
      if (i % 2 === 0) play("cellos", time, bass + 12, 0.2, 118 * accent);
      if (i % 4 === 0)
        play("taiko", time, 47, 0.6, force * (i % 8 === 0 ? 126 : 92));
      if (isFull && i % 4 >= 2)
        play("taiko", time, 47, 0.6, i % 4 === 2 ? 74 : 88);
      if (isFull && i % 8 === 4) play("snare", time, 38, 0.2, 104 * force);
    }
    play("basses", from, bass, to - from, 112 * force);
    for (const tone of tones)
      play("strings", from, tone, to - from, 92 * force);
    if (!isFull) continue;
    play("timpani", from, bass + 12, 1, 124);
    for (const note of [bass + 12, bass + 19])
      play("trombones", from, note, 0.7, 114 * force);
    for (const tone of tones) {
      play("choir", from, tone < 62 ? tone + 12 : tone, to - from, 104 * force);
      play("horns", from, tone - 12, (to - from) * 0.95, 104 * force);
    }
  }
  for (const [offset, note, seconds] of melody) {
    play("horns", start + offset, note - 12, seconds, 122);
    play("trumpets", start + offset, note, seconds, 104);
    play("violins", start + offset, note + 12, seconds, 96);
  }
}

/** El último acorde, que queda sonando. */
function finale({ play }, { start, length, chords: [name = "D"] }) {
  const { bass, tones } = chord(name);
  const ring = length - 0.4;
  play("timpani", start, bass + 12, 1, 124);
  for (const note of [bass, bass + 12, ...tones, tones[0] + 12]) {
    play("strings", start, note, ring, 112);
    play("choir", start, Math.max(57, note), ring, 112);
    play("horns", start, Math.min(66, note), ring * 0.85, 116);
  }
  for (const note of tones) play("trumpets", start, note + 12, ring * 0.7, 108);
  for (const [i, note] of tones.entries())
    play("celesta", start + 0.75 + i / 8, note + 24, 1, 92);
}

const STYLES = { tiptoe, hit, musicbox, epic, finale };

/**
 * Toca la música de una escena, que es una lista de partes:
 *
 * - `style`: uno de los de acá arriba.
 * - `length`: cuánto dura. Si falta, lo que quede de la escena.
 * - `chords`: se reparten el tiempo en partes iguales.
 * - `rest`: silencio al final, para que lo próximo pegue más.
 * - `swell`: cuántos segundos de redoble y subida lleva al final.
 */
export function playScene(band, { start, end, music = [] }) {
  let time = start;
  for (const {
    style,
    length = end - time,
    chords = [],
    rest = 0,
    swell: rise = 0,
    ...options
  } of music) {
    if (!STYLES[style])
      throw new Error(`No existe el estilo de música ${style}`);
    const stop = time + length - rest;
    STYLES[style](band, { start: time, length, end: stop, chords, ...options });
    if (rise > 0) swell(band, stop, rise);
    time += length;
  }
}
