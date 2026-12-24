import { expect, it } from "vitest";

import { arrange } from "./film.js";
import { chord } from "./sound/chords.js";

const logo = (length) => ({ type: "logo", length });

it("pone cada escena donde termina la anterior", () => {
  const { scenes, length } = arrange({ scenes: [logo(2), logo(1.5)] });

  expect(scenes.map(({ start, end }) => [start, end])).toEqual([
    [0, 2],
    [2, 3.5],
  ]);
  expect(length).toBe(3.5);
});

it("avisa si una escena no tiene un tipo conocido o no dice cuánto dura", () => {
  expect(() => arrange({ scenes: [{ type: "nada", length: 1 }] })).toThrow(
    "nada",
  );
  expect(() => arrange({ scenes: [{ type: "logo" }] })).toThrow("dura");
});

it("arma un acorde por su nombre", () => {
  expect(chord("Dm")).toEqual({ bass: 38, tones: [62, 65, 69] });
  expect(chord("Bb")).toEqual({ bass: 34, tones: [58, 62, 65] });
  expect(() => chord("H")).toThrow("H");
});
