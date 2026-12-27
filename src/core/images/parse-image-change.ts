import { fail, ok, type Result } from "@/core/result";
import { textField } from "@/core/validation";

import { jpegBytes } from "./data-url";
import {
  type ImageChange,
  type ImageFile,
  type ImageType,
  isImagePath,
  MAX_IMAGE_BYTES,
} from "./image";

const NOT_AN_IMAGE = "Elegí una imagen JPG o PNG";
const TOO_BIG = "La imagen es muy pesada, probá con otra";

const SIGNATURES: { type: ImageType; bytes: number[] }[] = [
  { type: "image/jpeg", bytes: [0xff, 0xd8, 0xff] },
  {
    type: "image/png",
    bytes: [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a],
  },
];

/** El tipo sale del contenido, porque el que declara el archivo se puede falsear. */
const detectType = (content: Uint8Array): ImageType | undefined =>
  SIGNATURES.find(({ bytes }) =>
    bytes.every((byte, index) => content[index] === byte),
  )?.type;

export async function parseImageFile(
  value: FormDataEntryValue | null,
): Promise<Result<ImageFile>> {
  if (!(value instanceof File)) return fail(NOT_AN_IMAGE);
  // Antes de leerlo, para no cargar en memoria uno enorme.
  if (value.size > MAX_IMAGE_BYTES) return fail(TOO_BIG);
  return parseBytes(new Uint8Array(await value.arrayBuffer()));
}

function parseBytes(bytes: Uint8Array<ArrayBuffer>): Result<ImageFile> {
  if (bytes.length > MAX_IMAGE_BYTES) return fail(TOO_BIG);
  const type = detectType(bytes);
  return type ? ok({ bytes, type }) : fail(NOT_AN_IMAGE);
}

const toReplace = (image: Result<ImageFile>): Result<ImageChange> =>
  image.ok ? ok({ kind: "replace", image: image.data }) : image;

const parseCopy = (path: string): Result<ImageChange> =>
  isImagePath(path) ? ok({ kind: "copy", path }) : fail(NOT_AN_IMAGE);

function parseSuggestion(source: string): Result<ImageChange> {
  const bytes = jpegBytes(source);
  return bytes ? toReplace(parseBytes(bytes)) : fail(NOT_AN_IMAGE);
}

/** Lee lo que manda `PhotoPicker`: `<field>_change`, el archivo en `<field>` y en `<field>_source` la ruta a copiar o la foto sugerida. */
export async function parseImageChange(
  form: FormData,
  field: string,
): Promise<Result<ImageChange>> {
  const change = textField(form, `${field}_change`);
  if (change === "remove") return ok({ kind: "remove" });
  const source = textField(form, `${field}_source`);
  if (change === "copy") return parseCopy(source);
  if (change === "suggestion") return parseSuggestion(source);
  if (change !== "replace") return ok({ kind: "keep" });
  return toReplace(await parseImageFile(form.get(field)));
}
