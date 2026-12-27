import { expect, test } from "vitest";

import type { Product } from "../../domain/product.entity";
import { readProduct } from "./read-product.query";

const URL = "https://tienda.com/mate-de-calabaza";

const read = (product: Product | null) =>
  readProduct({ products: { read: async () => product } }, URL);

test("usa lo que dice la tienda", async () => {
  const mate = { name: "Mate imperial", price: 45_000, photo: "data:," };
  expect(await read(mate)).toEqual(mate);
});

test("sin la página, queda el nombre del link", async () => {
  expect(await read(null)).toEqual({
    name: "Mate de calabaza",
    price: null,
    photo: null,
  });
});

test("corta un nombre más largo que el tope", async () => {
  const { name } = await read({
    name: "a".repeat(200),
    price: null,
    photo: null,
  });
  expect(name).toHaveLength(120);
});
