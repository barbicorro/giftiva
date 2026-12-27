import sharp from "sharp";
import { expect, test } from "vitest";

import { toPhoto } from "./to-photo";

const canvas = (width: number, height: number) =>
  sharp({
    create: {
      width,
      height,
      channels: 4,
      background: { r: 0, g: 0, b: 0, alpha: 0 },
    },
  });

test("achica la foto y pone blanco lo transparente", async () => {
  const photo = await toPhoto(await canvas(2560, 1000).webp().toBuffer());
  const image = sharp(photo ?? undefined);
  expect(await image.metadata()).toMatchObject({
    format: "jpeg",
    width: 1280,
    height: 500,
  });
  expect((await image.stats()).channels[0].min).toBe(255);
});

test("no agranda una foto chica", async () => {
  const photo = await toPhoto(await canvas(300, 300).png().toBuffer());
  expect(await sharp(photo ?? undefined).metadata()).toMatchObject({
    width: 300,
  });
});

test.each([
  "no es una foto",
  '<svg xmlns="http://www.w3.org/2000/svg" width="10" height="10"/>',
])("null para %j", async (content) => {
  expect(await toPhoto(new TextEncoder().encode(content))).toBeNull();
});
