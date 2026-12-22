import { expect, test } from "vitest";

import {
  deserializeIcon,
  type Icon,
  iconImagePath,
  serializeIcon,
} from "./icon";

test.each<[Icon, string]>([
  [{ kind: "preset", name: "book" }, "preset:book"],
  [{ kind: "image", path: "a/b/c.jpg" }, "image:a/b/c.jpg"],
])("un ícono va y vuelve como texto", (icon, text) => {
  expect(serializeIcon(icon)).toBe(text);
  expect(deserializeIcon(text)).toEqual(icon);
});

test.each([null, "", "book"])("%j no es un ícono", (value) => {
  expect(deserializeIcon(value)).toBeNull();
});

test("solo los íconos propios tienen imagen", () => {
  expect(iconImagePath({ kind: "image", path: "p" })).toBe("p");
  expect(iconImagePath({ kind: "preset", name: "book" })).toBeNull();
  expect(iconImagePath(null)).toBeNull();
});
