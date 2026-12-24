import type { PGlite } from "@electric-sql/pglite";
import { beforeAll, beforeEach, expect, test } from "vitest";

import { A, B, migrate, MIGRATIONS, queryAs, seed, startDb } from "./test-db";

const FIND = "select received_as, is_featured from gifts where id = $1";
const CLAIM = "insert into gift_claims (gift_id) values ($1) returning gift_id";

let db: PGlite;

const as = <T>(uid: string, sql: string, params?: unknown[]) =>
  queryAs<T>(db, "authenticated", uid, sql, params);

const add = async (uid: string, owner: string, isSurprise = false) =>
  (
    await as<{ id: string }>(
      uid,
      "insert into gifts (owner_id, name, is_surprise) values ($1, 'Regalo', $2) returning id",
      [owner, isSurprise],
    )
  )[0].id;

const receive = (uid: string, id: string, received: string | null) =>
  as(uid, "select id from receive_gift($1, $2)", [id, received]);

beforeAll(async () => {
  db = await startDb();
  for (const file of MIGRATIONS) await migrate(db, file);
});

beforeEach(() => seed(db));

test("el dueño lo marca, deja de estar destacado y puede volver atrás", async () => {
  const id = await add(B, A);
  await as(A, "select id from feature_gift($1, true)", [id]);
  expect(await receive(A, id, "gift")).toEqual([{ id }]);
  expect(await as(B, FIND, [id])).toEqual([
    { received_as: "gift", is_featured: false },
  ]);
  await receive(A, id, null);
  expect(await as(B, FIND, [id])).toEqual([
    { received_as: null, is_featured: false },
  ]);
});

test("nadie más lo marca, ni quien lo agregó", async () => {
  const id = await add(B, A);
  expect(await receive(B, id, "gift")).toEqual([]);
  await expect(
    as(B, "update gifts set received_as = 'gift' where id = $1", [id]),
  ).rejects.toThrow(/permission denied/);
});

test("una sorpresa no se marca", async () => {
  expect(await receive(A, await add(B, A, true), "gift")).toEqual([]);
});

test("solo hay dos formas de recibirlo", async () => {
  await expect(receive(A, await add(A, A), "otra")).rejects.toThrow(
    /check constraint/,
  );
});

test("lo recibido no se destaca ni se avisa que se regala", async () => {
  const id = await add(A, A);
  await receive(A, id, "purchase");
  await expect(
    as(A, "select id from feature_gift($1, true)", [id]),
  ).rejects.toThrow(/check constraint/);
  await expect(as(B, CLAIM, [id])).rejects.toThrow(/row-level security/);
});

test("quien avisó que lo regalaba se puede arrepentir", async () => {
  const id = await add(A, A);
  await as(B, CLAIM, [id]);
  await receive(A, id, "purchase");
  expect(
    await as(
      B,
      "delete from gift_claims where gift_id = $1 returning gift_id",
      [id],
    ),
  ).toEqual([{ gift_id: id }]);
});

test("el resumen separa las ideas de lo recibido", async () => {
  await receive(A, await add(A, A), "gift");
  expect(
    await as(B, "select total, received_total from summarize_gifts($1)", [A]),
  ).toEqual([{ total: 1, received_total: 1 }]);
});

test("novedades dice si ya lo tiene", async () => {
  const id = await add(A, A);
  await receive(A, id, "gift");
  expect(
    await as(B, "select received_as from activity where id = $1", [id]),
  ).toEqual([{ received_as: "gift" }]);
});

test("sin sesión no se puede", async () => {
  await expect(
    queryAs(db, "anon", "", "select receive_gift(null, null)"),
  ).rejects.toThrow(/permission denied/);
});
