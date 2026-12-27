import { expect, test } from "vitest";

import { describeProduct } from "./describe-product";

const FULL = { name: "Mate", price: 45_000, photo: "data:," };
const DONE = { data: undefined, isFetching: false, isError: false };

test.each([
  [DONE, null],
  [{ ...DONE, isFetching: true }, "Buscando los datos"],
  [{ ...DONE, isError: true }, "No se pudo leer el link"],
  [{ ...DONE, data: FULL }, "Datos completados"],
  [{ ...DONE, data: { ...FULL, price: null } }, "No se encontró el precio"],
  [
    { ...DONE, data: { ...FULL, price: null, photo: null } },
    "No se encontró la foto ni el precio",
  ],
])("%j", (reading, text) => {
  expect(describeProduct(reading)).toBe(text);
});
