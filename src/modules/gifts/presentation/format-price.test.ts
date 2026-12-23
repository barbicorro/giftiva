import { expect, test } from "vitest";

import { parseGift } from "../application/schemas/gift.schema";
import { formatPrice, priceToText } from "./format-price";

test.each([
  [45_000, "$ 45.000"],
  [1250.5, "$ 1.250,50"],
  [900, "$ 900"],
])("%d se ve como %s", (price, text) => {
  expect(formatPrice(price).replace(/\s/g, " ")).toBe(text);
});

test.each([45_000, 1250.5, 0.25, 9_999_999, null])(
  "abrir y guardar no cambia el precio %j",
  (price) => {
    const form = new FormData();
    form.set("name", "Libro");
    form.set("visibility", "friends");
    form.set("price", priceToText(price));
    expect(parseGift(form)).toMatchObject({ ok: true, data: { price } });
  },
);
