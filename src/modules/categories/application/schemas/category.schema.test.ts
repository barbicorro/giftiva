import { describe, expect, test } from "vitest";

import { parseCategory } from "./category.schema";

function form(values: Record<string, string>): FormData {
  const data = new FormData();
  for (const [key, value] of Object.entries(values)) data.set(key, value);
  return data;
}

describe("parseCategory", () => {
  test("recorta los espacios y conserva el ícono", async () => {
    expect(await parseCategory(form({ name: "  Libros " }))).toEqual({
      ok: true,
      data: { name: "Libros", icon: { kind: "keep" } },
    });
  });

  test.each([
    ["  ", "Escribí un nombre."],
    ["a".repeat(40 + 1), "El nombre puede tener hasta 40 letras."],
  ])("rechaza %j", async (value, error) => {
    expect(await parseCategory(form({ name: value }))).toEqual({
      ok: false,
      error,
    });
  });

  test("acepta el largo máximo", async () => {
    const result = await parseCategory(form({ name: "a".repeat(40) }));
    expect(result.ok).toBe(true);
  });

  test("rechaza un ícono inventado", async () => {
    const result = await parseCategory(
      form({ name: "Libros", icon_change: "preset:<x>" }),
    );
    expect(result).toEqual({ ok: false, error: "Elegí un ícono de la lista." });
  });
});
