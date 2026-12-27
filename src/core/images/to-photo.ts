import sharp from "sharp";

import { MAX_IMAGE_BYTES, PHOTO_SIDE, PIXELS_MAX } from "./image";

const JPEG_QUALITY = 82;
/** Sin SVG, que es un documento y no una foto. */
const FORMATS = new Set(["jpeg", "png", "webp", "gif", "heif"]);

/** Una imagen de afuera en el mismo JPG que arma el navegador, o null si no se puede leer. */
export async function toPhoto(
  bytes: Uint8Array,
): Promise<Uint8Array<ArrayBuffer> | null> {
  try {
    const image = sharp(bytes, { limitInputPixels: PIXELS_MAX });
    const { format } = await image.metadata();
    if (!FORMATS.has(format)) return null;

    const jpeg = await image
      .autoOrient()
      .resize(PHOTO_SIDE, PHOTO_SIDE, {
        fit: "inside",
        withoutEnlargement: true,
      })
      // JPEG no tiene transparencia: sin fondo, lo transparente sale negro.
      .flatten({ background: "white" })
      .jpeg({ quality: JPEG_QUALITY })
      .toBuffer();
    return jpeg.length <= MAX_IMAGE_BYTES ? new Uint8Array(jpeg) : null;
  } catch {
    return null;
  }
}
