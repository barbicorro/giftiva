import type { PGlite } from "@electric-sql/pglite";
import { beforeAll, beforeEach, expect, test } from "vitest";

import { normalizeText } from "@/shared/search/normalize-text";

import { A, B, migrate, MIGRATIONS, queryAs, seed, startDb } from "./test-db";

let db: PGlite;

const as = <T>(uid: string, sql: string, params?: unknown[]) =>
  queryAs<T>(db, "authenticated", uid, sql, params);

const SUMMARY = "select total, category_ids from summarize_gifts($1)";

beforeAll(async () => {
  db = await startDb();
  for (const file of MIGRATIONS) await migrate(db, file);
});

beforeEach(() => seed(db));

test.each([
  "CERÁMICA ñandú",
  "Pingüino À LA CARTE",
  "Cafe\u0301",
  "Škoda",
  "x^2 100% lana_fina",
])("la base y la app normalizan igual: %s", async (text) => {
  const [row] = await as<{ value: string }>(
    A,
    "select normalize_text($1) as value",
    [text],
  );
  expect(row.value).toBe(normalizeText(text));
});

test("se busca en el nombre y en el motivo, y se actualiza al editar", async () => {
  await as(
    A,
    "update gifts set name = 'Té', reason = 'Para MAMÁ' where owner_id = $1",
    [A],
  );
  expect(
    await as(A, "select search_text from gifts where owner_id = $1", [A]),
  ).toEqual([{ search_text: "te para mama" }]);
});

test("el resumen cuenta solo lo que puede ver quien mira", async () => {
  await as(
    A,
    "insert into gifts (name, visibility, category_id) select 'X', 'private', id from categories where name = 'Libros'",
  );
  const [mine] = await as<{ total: number; category_ids: string[] }>(
    A,
    SUMMARY,
    [A],
  );
  expect(mine.total).toBe(2);
  expect(mine.category_ids).toHaveLength(1);
  expect(await as(B, SUMMARY, [A])).toEqual([{ total: 1, category_ids: [] }]);
});

test("sin sesión no hay resumen", async () => {
  await expect(queryAs(db, "anon", "", SUMMARY, [A])).rejects.toThrow(
    /permission denied/,
  );
});

test("el patrón es un nombre simple", async () => {
  const save = "update people set pattern = $1 where id = $2 returning pattern";
  expect(await as(A, save, ["rayas", A])).toEqual([{ pattern: "rayas" }]);
  await expect(as(A, save, ["<svg>", A])).rejects.toThrow(/check constraint/);
});
