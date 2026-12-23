import { expect, test } from "vitest";

import { trimMargins } from "./trim-margins";

const SIDE = 100;

/** Una imagen blanca con dibujo donde `isInk` lo dice. */
function picture(isInk: (x: number, y: number) => boolean) {
  const data = new Uint8ClampedArray(SIDE * SIDE * 4).fill(255);
  for (let y = 0; y < SIDE; y++) {
    for (let x = 0; x < SIDE; x++) {
      if (isInk(x, y))
        data.fill(80, (y * SIDE + x) * 4, (y * SIDE + x) * 4 + 3);
    }
  }
  return { data, width: SIDE, height: SIDE };
}

const WHOLE = { x: 0, y: 0, width: SIDE, height: SIDE };

test("saca los márgenes de los costados", () => {
  expect(trimMargins(picture((x) => x >= 10 && x < 95))).toEqual({
    ...WHOLE,
    x: 11,
    width: 83,
  });
});

test("saca los márgenes de los cuatro lados", () => {
  const box = picture((x, y) => x >= 10 && x < 90 && y >= 5 && y < 85);
  expect(trimMargins(box)).toEqual({ x: 11, y: 6, width: 78, height: 78 });
});

test("un borde un poco inclinado también es un borde", () => {
  const box = picture((x, y) => x >= 10 + y / 50 && x < 90);
  expect(trimMargins(box)).toMatchObject({ x: 12, width: 77 });
});

test("un objeto suelto conserva su aire", () => {
  const ball = picture((x, y) => Math.hypot(x - 50, y - 50) < 30);
  expect(trimMargins(ball)).toEqual(WHOLE);
});

test.each([
  ["sin márgenes", () => true],
  ["toda blanca", () => false],
])("una foto %s queda igual", (_name, isInk) => {
  expect(trimMargins(picture(isInk))).toEqual(WHOLE);
});
