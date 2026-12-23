import sharp from "sharp";
import { expect, test, vi } from "vitest";

import { trimPhoto } from "./trim-photo";

const WIDTH = 900;

/** Una foto azul, con márgenes blancos a los costados. */
async function photo(margin: number): Promise<Blob> {
  const jpeg = await sharp({
    create: {
      width: WIDTH - margin * 2,
      height: 600,
      channels: 3,
      background: "#4d60a4",
    },
  })
    .extend({ left: margin, right: margin, background: "white" })
    .jpeg()
    .toBuffer();
  return new Blob([new Uint8Array(jpeg)]);
}

test("saca los márgenes y no deja un filo blanco", async () => {
  const trimmed = sharp(await (await trimPhoto(await photo(90))).arrayBuffer());
  const { width, height } = await trimmed.metadata();
  expect(height).toBe(600);
  expect(width).toBeGreaterThan(700);
  expect(width).toBeLessThanOrEqual(720);

  const { channels } = await trimmed.stats();
  expect(channels[0].max).toBeLessThan(120);
});

test("una foto sin márgenes sale igual", async () => {
  const original = await photo(0);
  expect(await trimPhoto(original)).toBe(original);
});

test("si no la puede leer, devuelve la original", async () => {
  const log = vi.spyOn(console, "error").mockReturnValue();
  const broken = new Blob(["no es una foto"]);
  expect(await trimPhoto(broken)).toBe(broken);
  expect(log).toHaveBeenCalled();
});
