import { expect, test, vi } from "vitest";

import type { ImageStore } from "@/core/images/image-store.interface";
import { ok, type Result } from "@/core/lib/result";

import {
  deserializeIcon,
  type Icon,
  type IconChange,
  iconImagePath,
  serializeIcon,
} from "./icon";
import { saveWithIcon } from "./save-with-icon";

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

const findCurrent = async (): Promise<Icon> => ({
  kind: "image",
  path: "vieja",
});

async function change(next: IconChange) {
  const images = {
    upload: vi.fn<ImageStore["upload"]>(async () => ok("nueva")),
    remove: vi.fn<ImageStore["remove"]>(async () => {}),
    download: vi.fn<ImageStore["download"]>(async () => null),
  };
  const save = vi.fn<(icon: Icon | null | undefined) => Promise<Result<null>>>(
    async () => ok(null),
  );
  await saveWithIcon(images, { ownerId: "a", change: next, findCurrent }, save);
  return { saved: save.mock.calls[0][0], removed: images.remove.mock.calls };
}

test("elegir un ícono de la librería borra la imagen anterior", async () => {
  expect(await change({ kind: "preset", name: "book" })).toEqual({
    saved: { kind: "preset", name: "book" },
    removed: [["vieja"]],
  });
});

test("subir un ícono guarda el lugar de la imagen nueva", async () => {
  const image = { bytes: new Uint8Array([1]), type: "image/png" } as const;
  expect(await change({ kind: "upload", image })).toEqual({
    saved: { kind: "image", path: "nueva" },
    removed: [["vieja"]],
  });
});

test.each<[IconChange, null | undefined]>([
  [{ kind: "keep" }, undefined],
  [{ kind: "remove" }, null],
])("con %j guarda %j", async (next, saved) => {
  expect((await change(next)).saved).toBe(saved);
});
