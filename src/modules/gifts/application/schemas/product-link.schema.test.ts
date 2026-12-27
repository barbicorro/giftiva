import { expect, test } from "vitest";

import { parseProductLink } from "./product-link.schema";

const parse = (url: string) => parseProductLink(new URLSearchParams({ url }));

test("acepta el link de una tienda", () => {
  expect(parse("https://tienda.com/mate?id=1")).toEqual({
    ok: true,
    data: "https://tienda.com/mate?id=1",
  });
});

test.each(["", "hola", "file:///etc/passwd"])("rechaza %j", (url) => {
  expect(parse(url)).toEqual({ ok: false, error: "El link no es válido" });
});
