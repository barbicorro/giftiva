import { fail, ok, type Result } from "@/core/result";
import { textField } from "@/core/validation";

import {
  type ImageChange,
  type ImageFile,
  type ImageType,
  isImagePath,
  MAX_IMAGE_BYTES,
} from "./image";

const NOT_AN_IMAGE = "Elegí una imagen JPG o PNG.";
const TOO_BIG = "La imagen es muy pesada. Probá con otra.";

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
  if (value.size > MAX_IMAGE_BYTES) return fail(TOO_BIG);

  const bytes = new Uint8Array(await value.arrayBuffer());
  const type = detectType(bytes);
  return type ? ok({ bytes, type }) : fail(NOT_AN_IMAGE);
}

const parseCopy = (path: string): Result<ImageChange> =>
  isImagePath(path) ? ok({ kind: "copy", path }) : fail(NOT_AN_IMAGE);

/** Lee lo que manda `PhotoPicker`: `<field>_change`, el archivo en `<field>` y qué copiar en `<field>_source`. */
export async function parseImageChange(
  form: FormData,
  field: string,
): Promise<Result<ImageChange>> {
  const change = textField(form, `${field}_change`);
  if (change === "remove") return ok({ kind: "remove" });
  if (change === "copy") return parseCopy(textField(form, `${field}_source`));
  if (change !== "replace") return ok({ kind: "keep" });

  const image = await parseImageFile(form.get(field));
  return image.ok ? ok({ kind: "replace", image: image.data }) : image;
}
