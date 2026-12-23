import { describe, expect, test } from "vitest";

import { parseSettings } from "./settings.schema";

function parse(values: Record<string, string>) {
  const form = new FormData();
  for (const [key, value] of Object.entries({
    name: "Ana",
    pattern: "rayas",
    ...values,
  }))
    form.set(key, value);
  return parseSettings(form);
}

const acceptsTop = (length: number) =>
  parse({ color: "azul", size_top: "a".repeat(length) }).ok;

describe("parseSettings", () => {
  test("los talles son opcionales", () => {
    expect(parse({ color: "verde", size_top: " M " })).toEqual({
      ok: true,
      data: {
        name: "Ana",
        color: "verde",
        pattern: "rayas",
        sizes: { top: "M", pants: null, shoes: null },
        birthday: null,
      },
    });
  });

  test("rechaza un color que no está en la lista", () => {
    expect(parse({ color: "fucsia" })).toEqual({
      ok: false,
      error: "Elegí un color de la lista.",
    });
  });

  test("sin elegir patrón queda el que viene con el color", () => {
    expect(parse({ color: "verde", pattern: "" })).toMatchObject({
      ok: true,
      data: { pattern: null },
    });
  });

  test("rechaza un patrón que no está en la lista", () => {
    expect(parse({ color: "verde", pattern: "calaveras" })).toEqual({
      ok: false,
      error: "Elegí un patrón de la lista.",
    });
  });

  test("el cumpleaños es un día y un mes", () => {
    expect(
      parse({ color: "verde", birthday_day: "29", birthday_month: "2" }),
    ).toMatchObject({ ok: true, data: { birthday: { month: 2, day: 29 } } });
  });

  test.each([
    ["4", "", "Completá el día y el mes de tu cumpleaños."],
    ["", "3", "Completá el día y el mes de tu cumpleaños."],
    ["31", "4", "Esa fecha de cumpleaños no existe."],
    ["cuatro", "3", "Esa fecha de cumpleaños no existe."],
  ])("rechaza el día %j del mes %j", (day, month, error) => {
    expect(
      parse({ color: "verde", birthday_day: day, birthday_month: month }),
    ).toEqual({ ok: false, error });
  });

  test("el nombre es obligatorio", () => {
    expect(parse({ name: " ", color: "verde" })).toEqual({
      ok: false,
      error: "Escribí tu nombre.",
    });
  });

  test("respeta el límite de 20 por talle", () => {
    expect(acceptsTop(20)).toBe(true);
    expect(acceptsTop(21)).toBe(false);
  });
});
