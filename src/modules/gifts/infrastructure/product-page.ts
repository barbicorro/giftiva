import { type CheerioAPI, load } from "cheerio";
import { z } from "zod";

export type ProductPage = {
  name: string | null;
  price: number | null;
  photoUrl: string | null;
};

const PESOS = "ARS";

const text = z.string().trim().min(1);
const amount = z.coerce.number().positive();
const typeOf = (type: string) =>
  z.looseObject({
    "@type": z.unknown().refine((value) => listOf(value).includes(type)),
  });
const image = z.union([
  text,
  z.object({ url: text }).transform(({ url }) => url),
]);
const inPesos = { priceCurrency: z.literal(PESOS) };
/** Con varios talles o colores, la tienda da el precio más bajo. */
const offer = z.union([
  z.object({ ...inPesos, price: amount }).transform(({ price }) => price),
  z
    .object({ ...inPesos, lowPrice: amount })
    .transform(({ lowPrice }) => lowPrice),
]);

const listOf = (value: unknown): unknown[] =>
  Array.isArray(value) ? value : [value];

/** El primero que sirve: cada tienda completa partes distintas. */
function firstOf<T>(schema: z.ZodType<T>, values: unknown[]): T | null {
  for (const value of values) {
    const parsed = schema.safeParse(value);
    if (parsed.success) return parsed.data;
  }
  return null;
}

function parseJson(json: string): unknown {
  try {
    return JSON.parse(json);
  } catch {
    return null;
  }
}

/** Los productos en JSON-LD, los datos que las tiendas publican para Google. */
function productsIn($: CheerioAPI) {
  const graph = z.object({ "@graph": z.array(z.unknown()) });
  const product = typeOf("Product");

  return $('script[type="application/ld+json"]')
    .toArray()
    .flatMap((script) => listOf(parseJson($(script).text())))
    .flatMap((node) => firstOf(graph, [node])?.["@graph"] ?? [node])
    .flatMap((node) => firstOf(product, [node]) ?? []);
}

/** Lo de Open Graph, los datos que arman la vista previa de un link. */
const metaIn = ($: CheerioAPI) => (property: string) =>
  $(`meta[property="${property}"], meta[name="${property}"]`)
    .first()
    .attr("content");

/** Algunas tiendas escriben "&amp;" también dentro del JSON. */
const plainText = (html: string) => load(html, null, false).text();

/** Null si la página no dice que es un producto: sus datos serían los de la tienda. */
export function parseProductPage($: CheerioAPI): ProductPage | null {
  const products = productsIn($);
  const meta = metaIn($);
  const isProduct =
    products.length > 0 || (meta("og:type") ?? "").includes("product");
  if (!isProduct) return null;

  const name = firstOf(
    text,
    products.map((product) => product.name),
  );
  const offers = products.flatMap((product) => listOf(product.offers));
  const metaOffers = ["product", "og"].map((prefix) => ({
    priceCurrency: meta(`${prefix}:price:currency`),
    price: meta(`${prefix}:price:amount`),
  }));
  const images = products.flatMap((product) => listOf(product.image));

  return {
    name: name ? plainText(name) : firstOf(text, [meta("og:title")]),
    price: firstOf(offer, [...offers, ...metaOffers]),
    photoUrl: firstOf(image, [meta("og:image"), ...images]),
  };
}
