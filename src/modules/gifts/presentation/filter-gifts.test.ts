import { expect, test } from "vitest";

import type { Gift } from "../domain/gift.entity";
import { filterGifts } from "./filter-gifts";

const gift = (name: string, values: Partial<Gift> = {}): Gift => ({
  id: name,
  name,
  url: null,
  reason: null,
  price: null,
  photoPath: null,
  categoryId: null,
  addedBy: null,
  ...values,
});

const GIFTS = [
  gift("Taza de cerámica", { categoryId: "cocina" }),
  gift("Auriculares", { categoryId: "musica", reason: "Para el subte" }),
  gift("Sorpresa"),
];

const find = (search: string, categoryIds: string[] = []) =>
  filterGifts(GIFTS, { search, categoryIds }).map(({ name }) => name);

test("sin criterios muestra todo", () => {
  expect(find("  ")).toHaveLength(GIFTS.length);
});

test("busca sin tildes ni mayúsculas, también en el motivo", () => {
  expect(find("CERAMICA")).toEqual(["Taza de cerámica"]);
  expect(find("subte")).toEqual(["Auriculares"]);
});

test("combina el texto con las categorías", () => {
  expect(find("", ["cocina", "musica"])).toHaveLength(2);
  expect(find("taza", ["musica"])).toEqual([]);
});
