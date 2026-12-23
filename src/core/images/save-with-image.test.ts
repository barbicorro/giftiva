import { describe, expect, test, vi } from "vitest";

import { fail, ok, type Result } from "@/core/result";

import type { ImageChange } from "./image";
import { saveWithImage } from "./save-with-image";
import { createTestImageStore } from "./test-image-store";

const REPLACE: ImageChange = {
  kind: "replace",
  image: { bytes: new Uint8Array([1]), type: "image/jpeg" },
};

async function run(
  change: ImageChange,
  saved: Result<null> = ok(null),
  uploaded: Result<string> = ok("nueva"),
) {
  const images = createTestImageStore(uploaded);
  const findCurrent = vi.fn<() => Promise<string>>(async () => "vieja");
  const save = vi.fn<
    (path: string | null | undefined) => Promise<Result<null>>
  >(async () => saved);
  const update = { ownerId: "a", change, findCurrent };
  const result = await saveWithImage(images, update, save);
  return { result, images, findCurrent, save };
}

describe("saveWithImage", () => {
  test("sin cambios no busca, no sube y no borra", async () => {
    const { save, images, findCurrent } = await run({ kind: "keep" });
    expect(save).toHaveBeenCalledWith(undefined);
    expect(findCurrent).not.toHaveBeenCalled();
    expect(images.upload).not.toHaveBeenCalled();
    expect(images.remove).not.toHaveBeenCalled();
  });

  test("al reemplazar guarda la nueva y borra la vieja", async () => {
    const { save, images } = await run(REPLACE);
    expect(save).toHaveBeenCalledWith("nueva");
    expect(images.remove.mock.calls).toEqual([["vieja"]]);
  });

  test("al copiar guarda la copia y no toca la original", async () => {
    const { save, images } = await run({ kind: "copy", path: "ajena" });
    expect(images.copy).toHaveBeenCalledExactlyOnceWith("a", "ajena");
    expect(save).toHaveBeenCalledWith("nueva");
    expect(images.remove).not.toHaveBeenCalledWith("ajena");
  });

  test("al quitar guarda null y borra la vieja", async () => {
    const { save, images } = await run({ kind: "remove" });
    expect(save).toHaveBeenCalledWith(null);
    expect(images.remove.mock.calls).toEqual([["vieja"]]);
  });

  test("si no se pudo guardar borra la nueva y deja la vieja", async () => {
    const { result, images } = await run(REPLACE, fail("no"));
    expect(result).toEqual(fail("no"));
    expect(images.remove.mock.calls).toEqual([["nueva"]]);
  });

  test("si no se pudo quitar no borra nada", async () => {
    const { images } = await run({ kind: "remove" }, fail("no"));
    expect(images.remove).not.toHaveBeenCalled();
  });

  test("si no se pudo subir no guarda ni borra", async () => {
    const { result, save, images } = await run(REPLACE, ok(null), fail("no"));
    expect(result).toEqual(fail("no"));
    expect(save).not.toHaveBeenCalled();
    expect(images.remove).not.toHaveBeenCalled();
  });
});
