import { z } from "zod";

import { type PageMetadata, plainText } from "@/core/web/page-metadata";

import type { Product } from "../domain/product.entity";

/** Un producto como lo cuenta la página, que da la dirección de la foto. */
type ProductPage = Omit<Product, "photo"> & { photoUrl: string | null };

const listOf = (value: unknown): unknown[] =>
  Array.isArray(value) ? value : [value];

const text = z.string().transform(plainText).pipe(z.string().min(1));
/** "45000" o "45000.50". Con "45.000" no se sabe si son miles o decimales. */
const amount = z.coerce
  .string()
  .regex(/^\s*\d+(\.\d{1,2})?\s*$/)
  .transform(Number)
  .pipe(z.number().positive());
const pesos = { priceCurrency: z.literal("ARS") };
/** Con varios talles o colores, la tienda da el precio más bajo. */
const offerPrice = z.union([
  z.object({ ...pesos, price: amount }).transform(({ price }) => price),
  z
    .object({ ...pesos, lowPrice: amount })
    .transform(({ lowPrice }) => lowPrice),
]);
const photoUrl = z.union([
  z.string().min(1),
  z.object({ url: z.string().min(1) }).transform(({ url }) => url),
]);
const graph = z.object({ "@graph": z.array(z.unknown()) });
const productNode = z.looseObject({
  "@type": z.unknown().refine((type) => listOf(type).includes("Product")),
});

/** El primero que sirve: cada tienda completa partes distintas. */
function firstOf<T>(schema: z.ZodType<T>, values: unknown[]): T | null {
  for (const value of values) {
    const parsed = schema.safeParse(value);
    if (parsed.success) return parsed.data;
  }
  return null;
}

/** Los bloques del producto de la página, sin los que recomienda abajo. */
function productNodes(jsonLd: unknown[]) {
  const nodes = jsonLd
    .flatMap(listOf)
    .flatMap((node) => graph.safeParse(node).data?.["@graph"] ?? [node])
    .flatMap((node) => productNode.safeParse(node).data ?? []);
  const main = nodes.find(({ name }) => name);
  return nodes.filter(({ name }) => !name || name === main?.name);
}

/** Null si la página no dice que es un producto: sus datos serían los de la tienda. */
export function toProductPage({
  meta,
  jsonLd,
}: PageMetadata): ProductPage | null {
  const nodes = productNodes(jsonLd);
  const isProduct = meta.get("og:type")?.includes("product");
  if (nodes.length === 0 && !isProduct) return null;

  const metaOffers = ["product", "og"].map((prefix) => ({
    priceCurrency: meta.get(`${prefix}:price:currency`),
    price: meta.get(`${prefix}:price:amount`),
  }));

  return {
    name: firstOf(text, [
      ...nodes.map(({ name }) => name),
      meta.get("og:title"),
    ]),
    price: firstOf(offerPrice, [
      ...nodes.flatMap(({ offers }) => listOf(offers)),
      ...metaOffers,
    ]),
    photoUrl: firstOf(photoUrl, [
      meta.get("og:image"),
      ...nodes.flatMap(({ image }) => listOf(image)),
    ]),
  };
}
