import { describe, expect, test } from "vitest";

import { parseAbout, parseGift, parseLike, parseSettings } from "./validation";

function form(values: Record<string, string>): FormData {
  const data = new FormData();
  for (const [key, value] of Object.entries(values)) data.set(key, value);
  return data;
}

const gift = (values: Record<string, string>) => parseGift(form(values));

describe("parseGift", () => {
  test("acepta un regalo que solo tiene nombre", () => {
    expect(gift({ name: " Lámpara ", url: "", reason: " " })).toEqual({
      ok: true,
      data: { name: "Lámpara", url: null, reason: null },
    });
  });

  test("pide un nombre", () => {
    expect(gift({ name: "  " })).toEqual({
      ok: false,
      error: "Escribí un nombre.",
    });
  });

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

  test.each(["javascript:alert(1)", "hola mundo", "ftp://tienda.com/x", "hola"])(
    "rechaza el link %s",
    (url) => {
      expect(gift({ name: "Libro", url })).toEqual({
        ok: false,
        error: "El link no es válido.",
      });
    },
  );

  test("respeta los límites de largo", () => {
    const url = (length: number) =>
      "https://t.com/".padEnd(length, "a");
    expect(gift({ name: "a".repeat(120) }).ok).toBe(true);
    expect(gift({ name: "a".repeat(121) }).ok).toBe(false);
    expect(gift({ name: "a", reason: "a".repeat(500) }).ok).toBe(true);
    expect(gift({ name: "a", reason: "a".repeat(501) }).ok).toBe(false);
    expect(gift({ name: "a", url: url(2000) }).ok).toBe(true);
    expect(gift({ name: "a", url: url(2001) }).ok).toBe(false);
  });

  test("cada salto de línea del motivo cuenta como una letra", () => {
    // El navegador manda los saltos como dos caracteres.
    const reason = "a".repeat(249) + "\r\n" + "a".repeat(250);
    expect(gift({ name: "Libro", reason })).toMatchObject({
      ok: true,
      data: { reason: reason.replace("\r\n", "\n") },
    });
  });
});

describe("parseLike", () => {
  test("limpia los espacios", () => {
    expect(parseLike(form({ label: " Marvel " }))).toEqual({
      ok: true,
      data: { label: "Marvel" },
    });
  });

  test("pide un gusto", () => {
    expect(parseLike(form({ label: " " }))).toEqual({
      ok: false,
      error: "Escribí un gusto.",
    });
  });

  test("respeta el límite de 60", () => {
    expect(parseLike(form({ label: "a".repeat(60) })).ok).toBe(true);
    expect(parseLike(form({ label: "a".repeat(61) })).ok).toBe(false);
  });
});

describe("parseAbout", () => {
  test("vacío borra el párrafo", () => {
    expect(parseAbout(form({ about: "  " }))).toEqual({
      ok: true,
      data: { about: null },
    });
  });

  test("respeta el límite de 1000", () => {
    expect(parseAbout(form({ about: "a".repeat(1000) })).ok).toBe(true);
    expect(parseAbout(form({ about: "a".repeat(1001) })).ok).toBe(false);
  });
});

describe("parseSettings", () => {
  test("los talles son opcionales", () => {
    expect(parseSettings(form({ color: "verde", size_top: " M " }))).toEqual({
      ok: true,
      data: {
        color: "verde",
        size_top: "M",
        size_pants: null,
        size_shoes: null,
        size_ring: null,
      },
    });
  });

  test("rechaza un color que no está en la lista", () => {
    expect(parseSettings(form({ color: "fucsia" }))).toEqual({
      ok: false,
      error: "Elegí un color de la lista.",
    });
  });

  test("respeta el límite de 20 por talle", () => {
    const top = (length: number) =>
      parseSettings(form({ color: "azul", size_top: "a".repeat(length) })).ok;
    expect(top(20)).toBe(true);
    expect(top(21)).toBe(false);
  });
});
