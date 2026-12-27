import type { Dispatcher } from "undici";

import { jpegDataUrl } from "@/core/images/data-url";
import { toPhoto } from "@/core/images/to-photo";
import { download } from "@/core/web/download";
import { decodePage, readMetadata } from "@/core/web/page-metadata";
import { APP_NAME } from "@/shared/brand";

import type { ProductReader } from "../domain/product-reader.interface";
import { toProductPage } from "./product-page.model";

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

/** Lee un producto de la página de cualquier tienda. */
export function createWebProductReader(dispatcher?: Dispatcher): ProductReader {
  async function readPhoto(url: string): Promise<string | null> {
    const file = await download(url, PHOTO, dispatcher);
    const photo = file && (await toPhoto(file.bytes));
    return photo && jpegDataUrl(photo);
  }

  return {
    async read(url) {
      const page = await download(url, PAGE, dispatcher);
      if (!page) return null;
      const html = decodePage(page.bytes, page.contentType);
      const product = toProductPage(readMetadata(html));
      if (!product) return null;

      const { name, price, photoUrl } = product;
      const address = photoUrl && URL.parse(photoUrl, page.url)?.href;
      return { name, price, photo: address ? await readPhoto(address) : null };
    },
  };
}
