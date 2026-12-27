const PREFIX = "data:image/jpeg;base64,";

/** Una foto como texto, para que viaje en un JSON o en un campo de un formulario. */
export const jpegDataUrl = (bytes: Uint8Array): string =>
  PREFIX + Buffer.from(bytes).toString("base64");

/** Null si no es un texto de `jpegDataUrl`. */
export const jpegBytes = (url: string): Uint8Array<ArrayBuffer> | null =>
  url.startsWith(PREFIX)
    ? new Uint8Array(Buffer.from(url.slice(PREFIX.length), "base64"))
    : null;
