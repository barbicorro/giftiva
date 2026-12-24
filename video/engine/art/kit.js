import { join } from "node:path";
import { pathToFileURL } from "node:url";

import { rolldown } from "rolldown";

import { PEOPLE } from "../../app/world.js";
import { loadTakes } from "../film.js";
import { OUT, ROOT } from "../paths.js";
import { drawing, drawPhotos } from "./drawings.js";

/** Compila los componentes de la app para poder dibujarlos desde Node. */
async function loadBrand() {
  const file = join(OUT, "brand.mjs");
  const bundle = await rolldown({
    input: join(import.meta.dirname, "brand.tsx"),
    platform: "node",
    resolve: { alias: { "@": join(ROOT, "../src") } },
  });
  await bundle.write({ file, format: "esm" });
  await bundle.close();
  const { brand } = await import(pathToFileURL(file).href);
  return brand;
}

/** Todo lo que el escenario necesita para dibujar un video. */
export async function buildKit(film, browser) {
  const people = Object.entries(PEOPLE).map(([id, { art, color }]) => [
    id,
    { kind: "person", art, color },
  ]);
  const [brand, photos] = await Promise.all([
    loadBrand(),
    drawPhotos(browser, Object.fromEntries(people)),
  ]);
  const gifts = film.scenes.flatMap(({ gift }) => (gift ? [gift] : []));
  return {
    film,
    brand,
    takes: loadTakes(film),
    faces: Object.fromEntries(
      Object.entries(photos).map(([id, photo]) => [
        id,
        `data:image/jpeg;base64,${photo.toString("base64")}`,
      ]),
    ),
    drawings: Object.fromEntries(gifts.map((name) => [name, drawing(name)])),
  };
}
