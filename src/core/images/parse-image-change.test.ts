import { describe, expect, test } from "vitest";

import { jpegDataUrl } from "./data-url";
import { MAX_IMAGE_BYTES } from "./image";
import { parseImageChange, parseImageFile } from "./parse-image-change";

const JPEG = [0xff, 0xd8, 0xff, 0xe0];
const PNG = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a];
const GIF = [0x47, 0x49, 0x46, 0x38];

const file = (bytes: number[], type: string) =>
  new File([new Uint8Array(bytes)], "foto", { type });

function sized(size: number): File {
  const bytes = new Uint8Array(size);
  bytes.set(JPEG);
  return new File([bytes], "foto");
}

function form(change: string, upload?: File): FormData {
  const data = new FormData();
  data.set("photo_change", change);
  if (upload) data.set("photo", upload);
  return data;
}

describe("parseImageFile", () => {
  test.each([
    [JPEG, "image/png", "image/jpeg"],
    [PNG, "text/plain", "image/png"],
  ])("el tipo sale del contenido", async (bytes, declared, detected) => {
    expect(await parseImageFile(file(bytes, declared))).toMatchObject({
      ok: true,
      data: { type: detected },
    });
  });

  test.each([GIF, [], PNG.slice(0, 4)])(
    "rechaza lo que no es JPG ni PNG aunque lo diga",
    async (...bytes) => {
      expect(await parseImageFile(file(bytes, "image/png"))).toMatchObject({
        ok: false,
      });
    },
  );

  test("acepta justo el tope y rechaza un byte más", async () => {
    expect((await parseImageFile(sized(MAX_IMAGE_BYTES))).ok).toBe(true);
    expect(await parseImageFile(sized(MAX_IMAGE_BYTES + 1))).toEqual({
      ok: false,
      error: "La imagen es muy pesada, probá con otra",
    });
  });

  test.each([null, "foto.jpg"])("rechaza %j", async (value) => {
    expect((await parseImageFile(value)).ok).toBe(false);
  });
});

describe("parseImageChange", () => {
  test.each(["", "keep", "otra cosa"])(
    "con %j no cambia nada",
    async (value) => {
      expect(await parseImageChange(form(value), "photo")).toEqual({
        ok: true,
        data: { kind: "keep" },
      });
    },
  );

  test("quita la imagen", async () => {
    expect(await parseImageChange(form("remove"), "photo")).toEqual({
      ok: true,
      data: { kind: "remove" },
    });
  });

  test("reemplaza con el archivo del campo", async () => {
    const data = form("replace", file(JPEG, "image/jpeg"));
    expect(await parseImageChange(data, "photo")).toMatchObject({
      ok: true,
      data: { kind: "replace", image: { type: "image/jpeg" } },
    });
  });

  test("copia solo desde el lugar de una imagen", async () => {
    const id = "00000000-0000-4000-8000-00000000000a";
    const path = `${id}/${id}/${id}.jpg`;
    const data = form("copy");
    data.set("photo_source", path);
    expect(await parseImageChange(data, "photo")).toEqual({
      ok: true,
      data: { kind: "copy", path },
    });
    data.set("photo_source", "../secreto.jpg");
    expect((await parseImageChange(data, "photo")).ok).toBe(false);
  });

  test("guarda la foto sugerida que viaja como texto", async () => {
    const data = form("suggestion");
    data.set("photo_source", jpegDataUrl(new Uint8Array(JPEG)));
    expect(await parseImageChange(data, "photo")).toEqual({
      ok: true,
      data: {
        kind: "replace",
        image: { bytes: new Uint8Array(JPEG), type: "image/jpeg" },
      },
    });
    for (const source of [
      "https://tienda.com/a.jpg",
      jpegDataUrl(new Uint8Array(GIF)),
    ]) {
      data.set("photo_source", source);
      expect((await parseImageChange(data, "photo")).ok).toBe(false);
    }
  });

  test("reemplazar sin archivo es un error", async () => {
    expect((await parseImageChange(form("replace"), "photo")).ok).toBe(false);
  });
});
