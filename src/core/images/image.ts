export const IMAGE_TYPES = { "image/jpeg": "jpg", "image/png": "png" } as const;

export type ImageType = keyof typeof IMAGE_TYPES;

export type ImageFile = { bytes: Uint8Array<ArrayBuffer>; type: ImageType };

export type ImageChange =
  | { kind: "keep" }
  | { kind: "remove" }
  | { kind: "replace"; image: ImageFile }
  /** Duplica una que ya está guardada, para que cada fila tenga la suya. */
  | { kind: "copy"; path: string };

/** El navegador achica cada imagen antes de subirla. Es también el tope del bucket. */
export const MAX_IMAGE_BYTES = 1024 * 1024;

/** Lado más largo con el que se guarda una foto. */
export const PHOTO_SIDE = 1280;

/** Un archivo chico puede declarar una foto enorme y ocupar toda la memoria. */
export const PIXELS_MAX = 4096 * 4096;

const UUID = "[0-9a-f]{8}(?:-[0-9a-f]{4}){3}-[0-9a-f]{12}";
const IMAGE_PATH = new RegExp(`^${UUID}/${UUID}/${UUID}\\.(jpg|png)$`);

export const isImagePath = (path: string): boolean => IMAGE_PATH.test(path);

/** El navegador guarda cada imagen un año: otro número hace que la pida de nuevo. */
const DELIVERY = 2;

export const imageUrl = (path: string): string =>
  `/api/images/${path}?v=${DELIVERY}`;
