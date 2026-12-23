import { expect, test } from "vitest";

import { THEMES, themeOf } from "./theme";

function luminance(hex: string): number {
  const [r, g, b] = [1, 3, 5].map((start) => {
    const value = parseInt(hex.slice(start, start + 2), 16) / 255;
    return value <= 0.03928 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

const UNSET = { color: null, pattern: null };

const contrast = (light: string, dark: string) =>
  (luminance(light) + 0.05) / (luminance(dark) + 0.05);

test.each(THEMES)("$name se lee bien", ({ paper, soft }) => {
  expect(contrast("#ffffff", paper)).toBeGreaterThanOrEqual(4.5);
  expect(contrast(soft, paper)).toBeGreaterThanOrEqual(4.5);
});

test("sin color elegido, las primeras seis personas no comparten color", () => {
  const ids = [0, 1, 2, 3, 4, 5].map((position) => themeOf(UNSET, position).id);
  expect(new Set(ids).size).toBe(6);
});

test("un color o un patrón desconocido no rompe la pantalla", () => {
  expect(themeOf({ color: "fucsia", pattern: "<svg>" }, 0)).toBe(THEMES[0]);
});

test("el patrón elegido reemplaza al que viene con el color", () => {
  expect(themeOf({ color: "azul", pattern: "rayas" }, 0)).toMatchObject({
    id: "azul",
    pattern: "rayas",
  });
});

test("nadie recibe flores sin elegirlas", () => {
  expect(THEMES.map(({ pattern }) => pattern)).not.toContain("flores");
});
