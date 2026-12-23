import { MAX_IMAGE_BYTES } from "@/core/images/image";

import { type Area, trimMargins } from "./trim-margins";

const PHOTO_SIDE = 1280;
const AVATAR_SIDE = 512;
const ICON_SIDE = 128;
/** Para buscar los márgenes alcanza con una copia chica. */
const SAMPLE_SIDE = 256;
const JPEG_QUALITIES = [0.82, 0.7, 0.55, 0.4];

const UNREADABLE = "No pudimos leer esa imagen. Probá con otra, en JPG o PNG.";
const TOO_BIG = "La imagen es muy pesada. Probá con otra.";

type Size = { width: number; height: number };
type Plan = (image: ImageBitmap) => { source: Area; target: Size };

const wholeOf = ({ width, height }: Size): Area => ({
  x: 0,
  y: 0,
  width,
  height,
});

const fitWithin =
  (side: number, areaOf: (image: ImageBitmap) => Area = wholeOf): Plan =>
  (image) => {
    const source = areaOf(image);
    const scale = Math.min(1, side / Math.max(source.width, source.height));
    return {
      source,
      target: {
        width: Math.max(1, Math.round(source.width * scale)),
        height: Math.max(1, Math.round(source.height * scale)),
      },
    };
  };

const centerSquare =
  (side: number): Plan =>
  ({ width, height }) => {
    const edge = Math.min(width, height);
    const [x, y] = [(width - edge) / 2, (height - edge) / 2];
    return {
      source: { x, y, width: edge, height: edge },
      target: { width: side, height: side },
    };
  };

function contextOf(canvas: HTMLCanvasElement, background?: string) {
  const context = canvas.getContext("2d");
  if (!context) throw new Error(UNREADABLE);
  if (background) {
    context.fillStyle = background;
    context.fillRect(0, 0, canvas.width, canvas.height);
  }
  return context;
}

/** La foto sin los márgenes blancos, medida sobre una copia chica. */
function withoutMargins(image: ImageBitmap): Area {
  const { target } = fitWithin(SAMPLE_SIDE)(image);
  const { width, height } = target;
  const canvas = Object.assign(document.createElement("canvas"), target);
  const context = contextOf(canvas, "white");
  context.drawImage(image, 0, 0, width, height);
  const area = trimMargins(context.getImageData(0, 0, width, height));
  const [scaleX, scaleY] = [image.width / width, image.height / height];
  return {
    x: area.x * scaleX,
    y: area.y * scaleY,
    width: area.width * scaleX,
    height: area.height * scaleY,
  };
}

async function draw(
  file: File,
  plan: Plan,
  background?: string,
): Promise<HTMLCanvasElement> {
  const image = await createImageBitmap(file).catch(() => {
    throw new Error(UNREADABLE);
  });
  const { source, target } = plan(image);
  const canvas = Object.assign(document.createElement("canvas"), target);
  const context = contextOf(canvas, background);
  const { x, y, width, height } = source;
  context.drawImage(
    image,
    x,
    y,
    width,
    height,
    0,
    0,
    target.width,
    target.height,
  );
  image.close();
  return canvas;
}

const encode = (canvas: HTMLCanvasElement, type: string, quality?: number) =>
  new Promise<Blob>((resolve, reject) => {
    canvas.toBlob(
      (blob) => (blob ? resolve(blob) : reject(new Error(UNREADABLE))),
      type,
      quality,
    );
  });

async function toJpeg(file: File, plan: Plan): Promise<File> {
  // JPEG no tiene transparencia: sin fondo, lo transparente sale negro.
  const canvas = await draw(file, plan, "white");
  for (const quality of JPEG_QUALITIES) {
    const blob = await encode(canvas, "image/jpeg", quality);
    if (blob.size <= MAX_IMAGE_BYTES) {
      return new File([blob], "foto.jpg", { type: blob.type });
    }
  }
  throw new Error(TOO_BIG);
}

export const resizePhoto = (file: File): Promise<File> =>
  toJpeg(file, fitWithin(PHOTO_SIDE, withoutMargins));

export const resizeAvatar = (file: File): Promise<File> =>
  toJpeg(file, centerSquare(AVATAR_SIDE));

export async function resizeIcon(file: File): Promise<File> {
  const canvas = await draw(file, fitWithin(ICON_SIDE));
  const blob = await encode(canvas, "image/png");
  return new File([blob], "icono.png", { type: blob.type });
}
