import { expect, test } from "vitest";

import { PRESET_ICONS, searchIcons } from "./preset-icons";

const names = (query: string) => searchIcons(query).map(({ name }) => name);

test("los nombres no se repiten y entran en la base", () => {
  const all = PRESET_ICONS.map(({ name }) => name);
  expect(new Set(all).size).toBe(all.length);
  for (const name of all) expect(name).toMatch(/^[a-z0-9-]{1,40}$/);
});

test("la búsqueda no distingue acentos ni mayúsculas", () => {
  expect(names("CAMARA")).toContain("camera");
  expect(names("árbol")).toContain("tree");
  expect(names("Música")).toEqual(names("musica"));
});

test("cada palabra achica el resultado", () => {
  expect(names("mascota michi")).toEqual(["cat"]);
});

test("sin texto aparecen todos", () => {
  expect(searchIcons("  ")).toHaveLength(PRESET_ICONS.length);
});

test("sin coincidencias no aparece ninguno", () => {
  expect(searchIcons("zzzz")).toEqual([]);
});
