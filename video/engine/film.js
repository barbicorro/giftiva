import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

import { ROOT, TAKES } from "./paths.js";
import { SCENES } from "./stage/scenes/index.js";

const FILMS = join(ROOT, "films");

/** Pone una escena atrás de la otra. Cada una dice solo cuánto dura. */
export function arrange(film) {
  let time = 0;
  const scenes = film.scenes.map((scene, index) => {
    if (!SCENES[scene.type])
      throw new Error(
        `La escena ${index + 1} es de un tipo que no existe: ${scene.type}`,
      );
    if (!(scene.length > 0))
      throw new Error(`Falta cuánto dura la escena ${index + 1}`);
    const start = time;
    time += scene.length;
    return { ...scene, start, end: time };
  });
  return { ...film, scenes, length: time };
}

export async function loadFilm(name) {
  const names = readdirSync(FILMS).map((file) => file.replace(/\.js$/, ""));
  if (!names.includes(name))
    throw new Error(`Elegí un video: ${names.join(", ")}`);
  const { default: film } = await import(join(FILMS, `${name}.js`));
  return { name, ...arrange(film) };
}

/** Las grabaciones que usa un video, por nombre. */
export function loadTakes({ scenes }) {
  const used = scenes.flatMap(({ clip, clips = [] }) =>
    clip ? [clip] : clips,
  );
  return Object.fromEntries(
    used.map(({ flow }) => {
      const file = join(TAKES, flow, "flow.json");
      if (!existsSync(file))
        throw new Error(`Falta grabar "${flow}": corré pnpm record`);
      return [flow, { name: flow, ...JSON.parse(readFileSync(file, "utf8")) }];
    }),
  );
}
