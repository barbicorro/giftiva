import { MAX_IMAGE_BYTES } from "@/core/images/image";

const PHOTO_SIDE = 1280;
const AVATAR_SIDE = 512;
const ICON_SIDE = 128;
const JPEG_QUALITIES = [0.82, 0.7, 0.55, 0.4];

const UNREADABLE = "No pudimos leer esa imagen. Probá con otra, en JPG o PNG.";
const TOO_BIG = "La imagen es muy pesada. Probá con otra.";

type Area = { x: number; y: number; width: number; height: number };
type Size = { width: number; height: number };
type Plan = (image: Size) => { source: Area; target: Size };

const fitWithin =
  (side: number): Plan =>
  ({ width, height }) => {
    const scale = Math.min(1, side / Math.max(width, height));
    return {
      source: { x: 0, y: 0, width, height },
      target: {
        width: Math.max(1, Math.round(width * scale)),
        height: Math.max(1, Math.round(height * scale)),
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
  const context = canvas.getContext("2d");
  if (!context) throw new Error(UNREADABLE);
  if (background) {
    context.fillStyle = background;
    context.fillRect(0, 0, target.width, target.height);
  }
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
  toJpeg(file, fitWithin(PHOTO_SIDE));

export const resizeAvatar = (file: File): Promise<File> =>
  toJpeg(file, centerSquare(AVATAR_SIDE));

export async function resizeIcon(file: File): Promise<File> {
  const canvas = await draw(file, fitWithin(ICON_SIDE));
  const blob = await encode(canvas, "image/png");
  return new File([blob], "icono.png", { type: blob.type });
}
