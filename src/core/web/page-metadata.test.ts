import { expect, test } from "vitest";

import { decodePage, plainText, readMetadata } from "./page-metadata";

test("lee los dos tipos de datos", () => {
  const { meta, jsonLd } = readMetadata(`
    <meta property="og:title" content="Mate &amp; bombilla">
    <meta property="og:title" content="Otro">
    <meta name="author" content="Ana">
    <script type="application/ld+json">{"name":"Mate"}</script>
    <script type="application/ld+json">{ roto</script>
    <script>var no = "cuenta"</script>`);
  expect(Object.fromEntries(meta)).toEqual({
    "og:title": "Mate & bombilla",
    author: "Ana",
  });
  expect(jsonLd).toEqual([{ name: "Mate" }, null]);
});

test("deja de leer una página anidada a propósito", () => {
  const html = `<meta name="a" content="1">${"<div>".repeat(1_000_000)}`;
  const start = performance.now();
  expect(readMetadata(html).meta.get("a")).toBe("1");
  expect(performance.now() - start).toBeLessThan(1000);
});

test.each([
  ["text/html; charset=ISO-8859-1", ""],
  ["text/html", '<meta charset="iso-8859-1">'],
])("respeta las letras de la página: %s %s", (contentType, head) => {
  const bytes = Buffer.from(`${head}Lámpara`, "latin1");
  expect(decodePage(bytes, contentType)).toBe(`${head}Lámpara`);
});

test("si no conoce las letras, usa UTF-8", () => {
  const bytes = Buffer.from("Lámpara");
  expect(decodePage(bytes, "text/html; charset=x-raro")).toBe("Lámpara");
});

test.each([
  ["Mate &amp; bombilla", "Mate & bombilla"],
  ["<b>Mate</b> imperial", "Mate imperial"],
  ["<br>", ""],
])("el texto de %s", (html, text) => {
  expect(plainText(html)).toBe(text);
});
