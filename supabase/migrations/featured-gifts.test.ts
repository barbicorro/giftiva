import type { PGlite } from "@electric-sql/pglite";
import { beforeAll, beforeEach, expect, test } from "vitest";

import { A, B, migrate, MIGRATIONS, queryAs, seed, startDb } from "./test-db";

const FEATURED_MAX = 6;
const ADD =
  "insert into gifts (owner_id, name, is_surprise) values ($1, $2, $3) returning id";

let db: PGlite;

const as = <T>(uid: string, sql: string, params?: unknown[]) =>
  queryAs<T>(db, "authenticated", uid, sql, params);

const add = async (uid: string, owner: string, isSurprise = false) =>
  (await as<{ id: string }>(uid, ADD, [owner, "Regalo", isSurprise]))[0].id;

const feature = (uid: string, id: string, featured = true) =>
  as(uid, "select id from feature_gift($1, $2)", [id, featured]);

beforeAll(async () => {
  db = await startDb();
  for (const file of MIGRATIONS) await migrate(db, file);
});

beforeEach(() => seed(db));

test("el dueño destaca lo suyo y lo que le anotaron", async () => {
  for (const id of [await add(A, A), await add(B, A)]) {
    expect(await feature(A, id)).toEqual([{ id }]);
  }
});

test("quien lo anotó en una lista ajena no lo destaca", async () => {
  const id = await add(B, A);
  expect(await feature(B, id)).toEqual([]);
  await expect(
    as(B, "update gifts set is_featured = true where id = $1", [id]),
  ).rejects.toThrow(/permission denied/);
});

test.each([
  ["is_featured", true],
  ["created_at", "2100-01-01"],
  ["id", "00000000-0000-0000-0000-0000000000ff"],
])("al anotar no se elige %s", async (column, value) => {
  await expect(
    as(
      B,
      `insert into gifts (owner_id, name, ${column}) values ($1, 'Regalo', $2)`,
      [A, value],
    ),
  ).rejects.toThrow(/permission denied/);
});

test("lo que pasa a ser sorpresa deja de estar destacado", async () => {
  const id = await add(B, A);
  await feature(A, id);
  const surprise = "update gifts set is_surprise = $2 where id = $1";
  await as(B, surprise, [id, true]);
  await as(B, surprise, [id, false]);
  expect(
    await as(A, "select is_featured from gifts where id = $1", [id]),
  ).toEqual([{ is_featured: false }]);
});

test("una sorpresa no se destaca", async () => {
  expect(await feature(A, await add(B, A, true))).toEqual([]);
});

test("hay un máximo, y sacar uno hace lugar", async () => {
  const ids: string[] = [];
  for (let count = 0; count < FEATURED_MAX; count++) {
    ids.push(await add(A, A));
  }
  for (const id of ids) await feature(A, id);

  const extra = await add(A, A);
  expect(await feature(A, extra)).toEqual([]);
  expect(await feature(A, ids[0])).toEqual([{ id: ids[0] }]);
  await feature(A, ids[0], false);
  expect(await feature(A, extra)).toEqual([{ id: extra }]);
});

test("sin sesión no se puede", async () => {
  await expect(
    queryAs(db, "anon", "", "select feature_gift(null, true)"),
  ).rejects.toThrow(/permission denied/);
});
