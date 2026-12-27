import { describe, expect, test } from "vitest";

import { readMetadata } from "@/core/web/page-metadata";

import { toProductPage } from "./product-page.model";

const parse = (html: string) => toProductPage(readMetadata(html));

const json = (data: unknown) =>
  `<script type="application/ld+json">${JSON.stringify(data)}</script>`;

const metas = (values: Record<string, string>) =>
  Object.entries(values)
    .map(([key, value]) => `<meta property="${key}" content="${value}">`)
    .join("");

const MATE = {
  "@type": "Product",
  name: "Mate &amp; bombilla",
  image: ["https://tienda.com/mate.jpg"],
  offers: { "@type": "Offer", price: "45000.00", priceCurrency: "ARS" },
};
const READ = {
  name: "Mate & bombilla",
  price: 45_000,
  photoUrl: "https://tienda.com/mate.jpg",
};

describe("los datos para Google", () => {
  test.each([
    ["solo", MATE],
    ["en una lista", [{ "@type": "Organization", name: "Tienda" }, MATE]],
    ["en un grafo", { "@graph": [{ "@type": "WebPage" }, MATE] }],
    ["con varios tipos", { ...MATE, "@type": ["Product", "Thing"] }],
    ["con la foto como objeto", { ...MATE, image: { url: READ.photoUrl } }],
    [
      "con varios precios",
      {
        ...MATE,
        offers: { lowPrice: 45_000, highPrice: 60_000, priceCurrency: "ARS" },
      },
    ],
  ])("un producto %s", (_case, data) => {
    expect(parse(json(data))).toEqual(READ);
  });

  test("junta lo que está repartido en dos bloques", () => {
    const { offers, ...rest } = MATE;
    const page = json(rest) + json({ "@type": "Product", offers });
    expect(parse(page)).toEqual(READ);
  });

  test("ignora un bloque roto y las fotos vacías", () => {
    const broken = '<script type="application/ld+json">{ roto</script>';
    expect(
      parse(broken + json({ ...MATE, image: [null, "", ...MATE.image] })),
    ).toEqual(READ);
  });

  test("no mezcla el producto con los que recomienda", () => {
    const { offers: _offers, ...main } = MATE;
    const other = { ...MATE, name: "Termo", image: "https://tienda.com/t.jpg" };
    expect(parse(json(main) + json(other))).toEqual({ ...READ, price: null });
  });

  test("un nombre vacío no tapa al de la vista previa", () => {
    const page = json({ ...MATE, name: "<br>" });
    const title = metas({ "og:title": "Mate & bombilla" });
    expect(parse(page + title)?.name).toBe("Mate & bombilla");
  });

  test.each([
    [57_999, 57_999],
    ["57999.50", 57_999.5],
    ["57.999", null],
    ["57.999,00", null],
    ["", null],
    [0, null],
    [true, null],
  ])("lee el precio %j", (price, read) => {
    const offers = { price, priceCurrency: "ARS" };
    expect(parse(json({ ...MATE, offers }))?.price).toBe(read);
  });

  test("no toma un precio en otra moneda", () => {
    const offers = { price: "45", priceCurrency: "USD" };
    expect(parse(json({ ...MATE, offers }))?.price).toBeNull();
  });
});

test("alcanza con los datos de la vista previa", () => {
  const page = metas({
    "og:type": "product",
    "og:title": "Mate &amp; bombilla",
    "og:image": READ.photoUrl,
    "og:price:amount": "45000.0",
    "og:price:currency": "ARS",
  });
  expect(parse(page)).toEqual(READ);
});

test("una página que no es de un producto no cuenta", () => {
  const page = metas({
    "og:type": "website",
    "og:title": "Tienda, todo para el hogar",
    "og:image": "https://tienda.com/logo.png",
  });
  expect(parse(page)).toBeNull();
  expect(parse("")).toBeNull();
});
