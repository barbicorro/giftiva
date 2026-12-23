import { describe, expect, test } from "vitest";

import { parseEvent } from "./event.schema";

const guest = (position: number) =>
  `00000000-0000-0000-0000-${String(position).padStart(12, "0")}`;

const guests = (count: number) =>
  Array.from({ length: count }, (_, position) => guest(position));

function parse(values: Record<string, string>, guestIds: string[] = []) {
  const form = new FormData();
  for (const [key, value] of Object.entries({
    name: "Navidad",
    date: "2026-12-25",
    ...values,
  }))
    form.set(key, value);
  for (const id of guestIds) form.append("guest_ids", id);
  return parseEvent(form);
}

describe("parseEvent", () => {
  test("recorta el nombre y no repite participantes", () => {
    expect(
      parse(
        { name: " Navidad ", description: " En lo de Ana ", is_yearly: "on" },
        [guest(1), guest(1)],
      ),
    ).toEqual({
      ok: true,
      data: {
        name: "Navidad",
        description: "En lo de Ana",
        date: "2026-12-25",
        isYearly: true,
        guestIds: [guest(1)],
      },
    });
  });

  test("puede no tener descripción ni participantes, ni repetirse", () => {
    expect(parse({})).toMatchObject({
      ok: true,
      data: { description: null, isYearly: false, guestIds: [] },
    });
  });

  test.each([
    ["name", " ", "Escribí un nombre."],
    ["name", "a".repeat(61), "El nombre puede tener hasta 60 letras."],
    [
      "description",
      "a".repeat(201),
      "La descripción puede tener hasta 200 letras.",
    ],
    ["date", "", "Elegí una fecha válida."],
    ["date", "2026-02-30", "Elegí una fecha válida."],
    ["date", "0002-12-25", "Elegí una fecha válida."],
    ["date", "2101-01-01", "Elegí una fecha válida."],
  ])("rechaza %s con %j", (field, value, error) => {
    expect(parse({ [field]: value })).toEqual({ ok: false, error });
  });

  test("rechaza un participante inventado", () => {
    expect(parse({}, ["beto"]).ok).toBe(false);
  });

  test("respeta el límite de participantes", () => {
    expect(parse({}, guests(100)).ok).toBe(true);
    expect(parse({}, guests(101)).ok).toBe(false);
  });
});
