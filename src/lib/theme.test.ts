import { expect, test } from "vitest";

import { THEMES, themeOf, WRAP_COUNT, wrapOf } from "./theme";

const key = (id: string) => JSON.stringify(wrapOf(id).style);

function luminance(hex: string): number {
  const [r, g, b] = [1, 3, 5].map((start) => {
    const value = parseInt(hex.slice(start, start + 2), 16) / 255;
    return value <= 0.03928 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

const contrast = (light: string, dark: string) =>
  (luminance(light) + 0.05) / (luminance(dark) + 0.05);

test.each(THEMES)("$name se lee bien", ({ paper, soft }) => {
  expect(contrast("#ffffff", paper)).toBeGreaterThanOrEqual(4.5);
  expect(contrast(soft, paper)).toBeGreaterThanOrEqual(4.5);
});

test("sin color elegido, las primeras seis personas no comparten color", () => {
  const ids = [0, 1, 2, 3, 4, 5].map((position) => themeOf(null, position).id);
  expect(new Set(ids).size).toBe(6);
});

test("un color desconocido no rompe la pantalla", () => {
  expect(themeOf("fucsia", 0)).toBe(THEMES[0]);
});

test("un regalo tiene siempre el mismo papel", () => {
  const id = crypto.randomUUID();
  expect(key(id)).toBe(key(id));
});

test("aparecen todos los papeles", () => {
  const seen = new Set<string>();
  for (let i = 0; i < 4000; i++) seen.add(key(`regalo-${i}`));
  expect(seen.size).toBe(WRAP_COUNT);
});
