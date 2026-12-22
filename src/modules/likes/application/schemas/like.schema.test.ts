import { describe, expect, test } from "vitest";

import { parseLike } from "./like.schema";

function form(values: Record<string, string>): FormData {
  const data = new FormData();
  for (const [key, value] of Object.entries(values)) data.set(key, value);
  return data;
}

describe("parseLike", () => {
  test("recorta los espacios y conserva el ícono", async () => {
    expect(await parseLike(form({ label: "  Libros " }))).toEqual({
      ok: true,
      data: { label: "Libros", icon: { kind: "keep" } },
    });
  });

  test.each([
    ["  ", "Escribí un gusto."],
    ["a".repeat(60 + 1), "El gusto puede tener hasta 60 letras."],
  ])("rechaza %j", async (value, error) => {
    expect(await parseLike(form({ label: value }))).toEqual({
      ok: false,
      error,
    });
  });

  test("acepta el largo máximo", async () => {
    const result = await parseLike(form({ label: "a".repeat(60) }));
    expect(result.ok).toBe(true);
  });

  test("rechaza un ícono inventado", async () => {
    const result = await parseLike(
      form({ label: "Libros", icon_change: "preset:<x>" }),
    );
    expect(result).toEqual({ ok: false, error: "Elegí un ícono de la lista." });
  });
});
