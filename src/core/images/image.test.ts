import { expect, test } from "vitest";

import { imageUrl, isImagePath } from "./image";

const ID = "00000000-0000-0000-0000-00000000000a";
const PATH = `${ID}/${ID}/${ID}.jpg`;

test.each([PATH, PATH.replace(".jpg", ".png")])("acepta %s", (path) => {
  expect(isImagePath(path)).toBe(true);
});

test.each([
  "",
  `../${PATH}`,
  `${PATH}/..`,
  `${ID}/../${ID}.jpg`,
  `${ID}/%2e%2e/${ID}.jpg`,
  `${ID}/${ID}.jpg`,
  `/${PATH}`,
  `${PATH}\n`,
  PATH.replace(".jpg", ".svg"),
  PATH.toUpperCase(),
])("rechaza %j", (path) => {
  expect(isImagePath(path)).toBe(false);
});

test("imageUrl pasa por nuestra API", () => {
  expect(imageUrl(PATH)).toBe(`/api/images/${PATH}?v=2`);
});
