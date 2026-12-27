import { type Dispatcher, fetch, type Response } from "undici";

import { publicWeb } from "./public-web";

export type Download = {
  bytes: Uint8Array<ArrayBuffer>;
  /** El `content-type`, vacío si no lo dice. */
  type: string;
  /** Donde terminó, después de las redirecciones. */
  url: string;
};

export type DownloadOptions = {
  maxBytes: number;
  timeoutMs: number;
  headers: Record<string, string>;
};

const TOO_BIG = "Es más grande que el tope";

/** Corta al pasar el tope, porque el tamaño que declara puede ser falso. */
async function readBytes(
  { body }: Response,
  maxBytes: number,
): Promise<Uint8Array<ArrayBuffer>> {
  const chunks: Uint8Array[] = [];
  let size = 0;
  for await (const chunk of body ?? []) {
    size += chunk.byteLength;
    if (size > maxBytes) throw new Error(TOO_BIG);
    chunks.push(chunk);
  }
  return Buffer.concat(chunks);
}

/** Lo que hay en un link público, o null si no se puede leer. */
export async function download(
  url: string,
  { maxBytes, timeoutMs, headers }: DownloadOptions,
  dispatcher: Dispatcher = publicWeb,
): Promise<Download | null> {
  try {
    const response = await fetch(url, {
      dispatcher,
      headers,
      signal: AbortSignal.timeout(timeoutMs),
    });
    if (!response.ok) {
      await response.body?.cancel();
      return null;
    }
    return {
      bytes: await readBytes(response, maxBytes),
      type: response.headers.get("content-type") ?? "",
      url: response.url,
    };
  } catch {
    // La página es de otro: que falle es normal, y quien llama sigue sin ella.
    return null;
  }
}
