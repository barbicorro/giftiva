import sharp from "sharp";

import { trimMargins } from "./trim-margins";

/** Para buscar los márgenes alcanza con una copia chica. */
const SAMPLE_SIDE = 256;
const JPEG_QUALITY = 85;
/** Un archivo chico puede declarar una foto enorme y ocupar toda la memoria. */
const PIXELS_MAX = 4096 * 4096;

/** Una foto JPG sin los márgenes blancos. Si no tiene, es la misma de siempre. */
export async function trimPhoto(photo: Blob): Promise<Blob> {
  try {
    const image = sharp(await photo.arrayBuffer(), {
      limitInputPixels: PIXELS_MAX,
    });
    const { width, height } = await image.metadata();
    const { data, info } = await image
      .clone()
      .resize(SAMPLE_SIDE, SAMPLE_SIDE, {
        fit: "inside",
        withoutEnlargement: true,
      })
      .toColourspace("srgb")
      .ensureAlpha()
      .raw()
      .toBuffer({ resolveWithObject: true });

    const area = trimMargins({
      data,
      width: info.width,
      height: info.height,
    });
    if (area.width === info.width && area.height === info.height) return photo;

    const [scaleX, scaleY] = [width / info.width, height / info.height];
    const trimmed = await image
      .extract({
        left: Math.round(area.x * scaleX),
        top: Math.round(area.y * scaleY),
        width: Math.floor(area.width * scaleX),
        height: Math.floor(area.height * scaleY),
      })
      .jpeg({ quality: JPEG_QUALITY })
      .toBuffer();
    return new Blob([new Uint8Array(trimmed)], { type: "image/jpeg" });
  } catch (error) {
    // Con sus márgenes se ve peor, pero se ve.
    console.error("No se pudo recortar la foto:", error);
    return photo;
  }
}
