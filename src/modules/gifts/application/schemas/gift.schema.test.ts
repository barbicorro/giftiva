import { describe, expect, test } from "vitest";

import { parseGift } from "./gift.schema";

function form(values: Record<string, string>): FormData {
  const data = new FormData();
  for (const [key, value] of Object.entries(values)) data.set(key, value);
  return data;
}

const gift = (values: Record<string, string>) =>
  parseGift(form({ visibility: "friends", ...values }));

const ANA = "00000000-0000-0000-0000-00000000000a";
const BETO = "00000000-0000-0000-0000-00000000000b";

const longUrl = (length: number) => "https://t.com/".padEnd(length, "a");

describe("parseGift", () => {
  test("acepta un regalo que solo tiene nombre", () => {
    expect(gift({ name: " Lámpara ", url: "", reason: " " })).toEqual({
      ok: true,
      data: {
        name: "Lámpara",
        url: null,
        reason: null,
        price: null,
        categoryId: null,
        visibility: "friends",
        viewerIds: [],
        isSurprise: false,
      },
    });
  });

  test("acepta un regalo privado", () => {
    expect(gift({ name: "Libro", visibility: "private" })).toMatchObject({
      ok: true,
      data: { visibility: "private" },
    });
  });

  test("guarda a quiénes eligió, y los olvida si ya no hace falta", () => {
    const data = form({ name: "Libro", visibility: "chosen" });
    data.append("viewer_ids", ANA);
    data.append("viewer_ids", BETO);
    expect(parseGift(data)).toMatchObject({
      ok: true,
      data: { visibility: "chosen", viewerIds: [ANA, BETO] },
    });
    data.set("visibility", "friends");
    expect(parseGift(data)).toMatchObject({
      ok: true,
      data: { viewerIds: [] },
    });
  });

  test.each<Record<string, string>>([{}, { viewer_ids: "x" }])(
    "pide al menos una persona válida: %j",
    (viewers) => {
      expect(gift({ name: "Libro", visibility: "chosen", ...viewers })).toEqual(
        {
          ok: false,
          error: "Elegí al menos una persona.",
        },
      );
    },
  );

  test("lee si es una sorpresa", () => {
    expect(gift({ name: "Libro", is_surprise: "on" })).toMatchObject({
      ok: true,
      data: { isSurprise: true },
    });
  });

  test.each(["", "public"])("rechaza la visibilidad %j", (visibility) => {
    expect(gift({ name: "Libro", visibility })).toEqual({
      ok: false,
      error: "Elegí quién lo ve.",
    });
  });

  test("pide un nombre", () => {
    expect(gift({ name: "  " })).toEqual({
      ok: false,
      error: "Escribí un nombre.",
    });
  });

  test.each([
    ["45000", 45_000],
    ["$ 45.000", 45_000],
    ["1.250,5", 1250.5],
    ["1.250.000,99", 1_250_000.99],
  ])("lee el precio %s", (price, amount) => {
    expect(gift({ name: "Libro", price })).toMatchObject({
      ok: true,
      data: { price: amount },
    });
  });

  test.each(["0", "-5", "45.5", "1,250", "gratis", "99999999999"])(
    "rechaza el precio %s",
    (price) => {
      expect(gift({ name: "Libro", price })).toEqual({
        ok: false,
        error: "Escribí el precio así: 45.000 o 1.250,50.",
      });
    },
  );

  test("completa https cuando falta", () => {
    expect(gift({ name: "Libro", url: "www.tienda.com/x" })).toMatchObject({
      ok: true,
      data: { url: "https://www.tienda.com/x" },
    });
  });

  test("completa https cuando el link trae puerto", () => {
    expect(gift({ name: "Libro", url: "tienda.com:8080/x" })).toMatchObject({
      ok: true,
      data: { url: "https://tienda.com:8080/x" },
    });
  });

  test("acepta http", () => {
    expect(gift({ name: "Libro", url: "http://tienda.com/" })).toMatchObject({
      ok: true,
      data: { url: "http://tienda.com/" },
    });
  });

  test.each([
    "javascript:alert(1)",
    "hola mundo",
    "ftp://tienda.com/x",
    "hola",
  ])("rechaza el link %s", (url) => {
    expect(gift({ name: "Libro", url })).toEqual({
      ok: false,
      error: "El link no es válido.",
    });
  });

  test("respeta los límites de largo", () => {
    expect(gift({ name: "a".repeat(120) }).ok).toBe(true);
    expect(gift({ name: "a".repeat(121) }).ok).toBe(false);
    expect(gift({ name: "a", reason: "a".repeat(500) }).ok).toBe(true);
    expect(gift({ name: "a", reason: "a".repeat(501) }).ok).toBe(false);
    expect(gift({ name: "a", url: longUrl(2000) }).ok).toBe(true);
    expect(gift({ name: "a", url: longUrl(2001) }).ok).toBe(false);
  });

  test("cada salto de línea del motivo cuenta como una letra", () => {
    // El navegador manda los saltos como dos caracteres.
    const reason = "a".repeat(249) + "\r\n" + "a".repeat(250);
    expect(gift({ name: "Libro", reason })).toMatchObject({
      ok: true,
      data: { reason: reason.replace("\r\n", "\n") },
    });
  });

  test("acepta una categoría", () => {
    const id = "3f2b8c1a-9d4e-4f6a-8b2c-1e5d7a9c0b3f";
    expect(gift({ name: "Libro", category_id: id })).toMatchObject({
      ok: true,
      data: { categoryId: id },
    });
  });

  test("rechaza una categoría que no es un id", () => {
    expect(gift({ name: "Libro", category_id: "libros" })).toEqual({
      ok: false,
      error: "Elegí una categoría de la lista.",
    });
  });
});
