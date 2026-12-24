import { mkdirSync } from "node:fs";
import { join } from "node:path";

import { loadTakes } from "../film.js";
import { SCENES } from "../stage/scenes/index.js";
import { perform, Score } from "./orchestra.js";
import { playScene } from "./styles.js";
import { Track } from "./synth.js";

/** La música y los efectos de un video. Los dos salen de sus escenas. */
export async function buildSoundtrack(film, folder) {
  const takes = loadTakes(film);
  const score = new Score();
  const effects = new Track(film.length);
  const band = { play: score.play, fx: effects };
  for (const [index, scene] of film.scenes.entries()) {
    const { sounds, isCut } = SCENES[scene.type];
    playScene(band, scene);
    if (index > 0 && !isCut)
      effects.whoosh(scene.start, 0.32, 0.5, index % 2 ? 1 : -1);
    sounds?.(effects.from(scene.start), scene, takes);
  }
  const stems = join(folder, "sound");
  mkdirSync(stems, { recursive: true });
  return perform({ score, effects, length: film.length, folder: stems });
}
