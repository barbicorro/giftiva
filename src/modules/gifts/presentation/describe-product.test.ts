import { expect, test } from "vitest";

import { describeProduct } from "./describe-product";

const MATE = { name: "Mate", price: 45_000, photo: "data:," };
const IDLE = { data: undefined, isFetching: false, isError: false };
const EMPTY = { name: true, photo: true, price: true };
const FULL = { name: false, photo: false, price: false };

const found = (data: Partial<Record<keyof typeof MATE, null>> = {}) => ({
  ...IDLE,
  data: { ...MATE, ...data },
});

test("cuenta en qué anda la lectura", () => {
  expect(describeProduct(IDLE, EMPTY)).toBeNull();
  expect(describeProduct({ ...IDLE, isFetching: true }, EMPTY)).toBe(
    "Buscando los datos",
  );
  expect(describeProduct({ ...IDLE, isError: true }, EMPTY)).toBe(
    "No se pudo leer el link, completá los datos a mano",
  );
});

test("dice qué no se encontró", () => {
  expect(describeProduct(found(), EMPTY)).toBe("Datos completados");
  expect(describeProduct(found({ price: null }), EMPTY)).toBe(
    "No se encontró el precio",
  );
  expect(describeProduct(found({ price: null, photo: null }), EMPTY)).toBe(
    "No se encontró la foto ni el precio",
  );
});

test("solo cuenta lo que faltaba completar", () => {
  expect(describeProduct(found(), FULL)).toBeNull();
  expect(
    describeProduct(found({ price: null }), { ...FULL, photo: true }),
  ).toBe("Datos completados");
});
