import { expect, test } from "vitest";

import { nameFromLink } from "./name-from-link";

test.each([
  [
    "https://www.mercadolibre.com.ar/camara-instantanea-fujifilm/up/MLAU4482782730",
    "Camara instantanea fujifilm",
  ],
  [
    "https://articulo.mercadolibre.com.ar/MLA-1398475123-mate-de-calabaza-_JM",
    "Mate de calabaza",
  ],
  [
    "https://www.fravega.com/p/auriculares-bluetooth-ad-f9-negro-596383/",
    "Auriculares bluetooth ad f9 negro",
  ],
  ["https://tienda.com/libros/l%C3%A1mpara_de_pie.html?x=1", "Lámpara de pie"],
  ["https://tienda.com/100%-lana-merino", "100% lana merino"],
])("%s", (url, name) => {
  expect(nameFromLink(url)).toBe(name);
});

test.each([
  "https://tienda.com/",
  "https://tienda.com/productos/12345",
  "https://mercadolibre.com/sec/2aBcD9x",
  "https://tienda.com/2024-10",
])("%s no trae un nombre", (url) => {
  expect(nameFromLink(url)).toBeNull();
});
