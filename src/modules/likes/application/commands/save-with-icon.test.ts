import { expect, test, vi } from "vitest";

import type { Icon } from "@/core/icon";
import { createTestImageStore } from "@/core/images/test-image-store";
import { ok, type Result } from "@/core/result";

import type { IconChange } from "../../domain/icon-change";
import { saveWithIcon } from "./save-with-icon";

const findCurrent = async (): Promise<Icon> => ({
  kind: "image",
  path: "vieja",
});

async function change(next: IconChange) {
  const images = createTestImageStore();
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
