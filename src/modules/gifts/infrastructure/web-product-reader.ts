import { loadBuffer } from "cheerio";

import { jpegDataUrl } from "@/core/images/data-url";
import { toPhoto } from "@/core/images/to-photo";
import { download } from "@/core/web/download";
import { APP_NAME } from "@/shared/brand";

import type { ProductReader } from "../domain/product-reader.interface";
import { parseProductPage } from "./product-page";

const MEGABYTE = 1024 * 1024;
/** Dice quién pide la página, sin hacerse pasar por un navegador. */
const USER_AGENT = `Mozilla/5.0 (compatible; ${APP_NAME}/1.0)`;
const PAGE = {
  maxBytes: 5 * MEGABYTE,
  timeoutMs: 6000,
  headers: { "user-agent": USER_AGENT, accept: "text/html" },
};
const PHOTO = {
  maxBytes: 10 * MEGABYTE,
  timeoutMs: 4000,
  headers: { "user-agent": USER_AGENT, accept: "image/*" },
};

const charsetOf = (type: string) => /charset="?([\w-]+)/i.exec(type)?.[1];

async function readPhoto(url: string): Promise<string | null> {
  const file = await download(url, PHOTO);
  const photo = file && (await toPhoto(file.bytes));
  return photo && jpegDataUrl(photo);
}

/** Lee un producto de la página de cualquier tienda. */
export const createWebProductReader = (): ProductReader => ({
  async read(url) {
    const page = await download(url, PAGE);
    if (!page) return null;

    const html = loadBuffer(Buffer.from(page.bytes), {
      encoding: { transportLayerEncodingLabel: charsetOf(page.type) },
    });
    const product = parseProductPage(html);
    if (!product) return null;

    const { photoUrl, ...rest } = product;
    const photo = photoUrl && URL.parse(photoUrl, page.url);
    return { ...rest, photo: photo ? await readPhoto(photo.href) : null };
  },
});
