import type { PGlite } from "@electric-sql/pglite";
import { beforeAll, beforeEach, describe, expect, test } from "vitest";

import {
  A,
  B,
  C,
  invite,
  migrate,
  MIGRATIONS,
  queryAs,
  seed,
  startDb,
} from "./test-db";

const PRICE = 5000;
const CLAIM = "insert into gift_claims (gift_id) values ($1) returning gift_id";
const RELEASE = "delete from gift_claims where gift_id = $1 returning gift_id";

let db: PGlite;
let giftId: string;

const as = <T>(uid: string, sql: string, params?: unknown[]) =>
  queryAs<T>(db, "authenticated", uid, sql, params);

const claimSeenBy = (uid: string) =>
  as(
    uid,
    "select is_claimed(gifts) as claimed, claimed_by(gifts) as by from gifts where id = $1",
    [giftId],
  );

const priceInFeed = (uid: string) =>
  as(uid, "select price::int from activity where id = $1", [giftId]);

beforeAll(async () => {
  db = await startDb();
  for (const file of MIGRATIONS) await migrate(db, file);
});

/** Ana es amiga de B y de Carla, y tiene un regalo con precio. */
beforeEach(async () => {
  await seed(db);
  await invite(db, "carla");
  await db.query(
    `insert into auth.users values ($1, null, '{"name":"Carla","invitation":"carla"}')`,
    [C],
  );
  const [gift] = await as<{ id: string }>(
    A,
    "insert into gifts (name, price) values ('Libro', $1) returning id",
    [PRICE],
  );
  giftId = gift.id;
});

describe("lo regalo yo", () => {
  test("los amigos ven quién, y el dueño solo que alguien lo regala", async () => {
    expect(await claimSeenBy(A)).toEqual([{ claimed: false, by: null }]);
    expect(await as(B, CLAIM, [giftId])).toEqual([{ gift_id: giftId }]);
    expect(await claimSeenBy(B)).toEqual([{ claimed: true, by: B }]);
    expect(await claimSeenBy(C)).toEqual([{ claimed: true, by: null }]);
    expect(await as(C, "select * from gift_claims")).toEqual([]);
    await db.query("select add_friendship($1, $2)", [B, C]);
    expect(await claimSeenBy(C)).toEqual([{ claimed: true, by: B }]);
    expect(await claimSeenBy(A)).toEqual([{ claimed: true, by: null }]);
    expect(await as(A, "select * from gift_claims")).toEqual([]);
  });

  test("uno solo regala cada cosa", async () => {
    await as(B, CLAIM, [giftId]);
    await expect(as(C, CLAIM, [giftId])).rejects.toThrow(/duplicate key/);
  });

  test("solo quien avisó se puede arrepentir", async () => {
    await as(B, CLAIM, [giftId]);
    expect(await as(C, RELEASE, [giftId])).toEqual([]);
    expect(await as(A, RELEASE, [giftId])).toEqual([]);
    expect(await as(B, RELEASE, [giftId])).toEqual([{ gift_id: giftId }]);
  });

  test("el dueño no puede avisar en su lista", async () => {
    await expect(as(A, CLAIM, [giftId])).rejects.toThrow(/row-level security/);
  });

  test("no alcanza a un regalo que no veo", async () => {
    await as(A, "update gifts set visibility = 'private' where id = $1", [
      giftId,
    ]);
    await expect(as(B, CLAIM, [giftId])).rejects.toThrow(/row-level security/);
  });

  test("nadie avisa por otra persona", async () => {
    await expect(
      as(B, "insert into gift_claims (gift_id, person_id) values ($1, $2)", [
        giftId,
        C,
      ]),
    ).rejects.toThrow(/permission denied/);
  });

  test("al dejar de ser amigos queda libre", async () => {
    await as(B, CLAIM, [giftId]);
    await as(B, "select id from remove_friend($1)", [A]);
    expect(await claimSeenBy(C)).toEqual([{ claimed: false, by: null }]);
  });

  const HIDE =
    "update gifts set visibility = $2, viewer_ids = $3 where id = $1";

  test.each([
    ["private", []],
    ["chosen", [B]],
    ["chosen", [C]],
  ])("el dueño no descubre quién al ocultarlo: %s %j", async (...hidden) => {
    await as(B, CLAIM, [giftId]);
    await as(A, HIDE, [giftId, ...hidden]);
    expect(await claimSeenBy(A)).toEqual([{ claimed: true, by: null }]);
  });

  test.each([
    ["private", [], false],
    ["chosen", [], false],
    ["chosen", [B], true],
    ["friends", [], true],
  ])(
    "si lo oculta quien lo agregó, con %s para %j sigue: %s",
    async (visibility, ids, kept) => {
      await db.query("select add_friendship($1, $2)", [B, C]);
      const [{ id }] = await as<{ id: string }>(
        C,
        "insert into gifts (owner_id, name) values ($1, 'Taza') returning id",
        [A],
      );
      await as(B, CLAIM, [id]);
      await as(C, HIDE, [id, visibility, ids]);
      expect(
        await as(
          C,
          "select is_claimed(gifts) as claimed from gifts where id = $1",
          [id],
        ),
      ).toEqual([{ claimed: kept }]);
    },
  );

  test("a quien no es amigo no le dice si alguien lo regala", async () => {
    await as(B, CLAIM, [giftId]);
    const D = "00000000-0000-0000-0000-00000000000d";
    await db.query(
      `insert into auth.users values ($1, null, '{"name":"Dani"}')`,
      [D],
    );
    const ask = `select is_claimed(jsonb_populate_record(null::gifts,
      jsonb_build_object('id', $1::text))) as claimed`;
    expect(await as(D, ask, [giftId])).toEqual([{ claimed: false }]);
    expect(await as(C, ask, [giftId])).toEqual([{ claimed: true }]);
  });

  test("quien lo anotó lo sigue regalando aunque lo haga privado", async () => {
    const [{ id }] = await as<{ id: string }>(
      B,
      "insert into gifts (owner_id, name) values ($1, 'Taza') returning id",
      [A],
    );
    await as(B, CLAIM, [id]);
    await as(B, "update gifts set visibility = 'private' where id = $1", [id]);
    expect(await as(B, RELEASE, [id])).toEqual([{ gift_id: id }]);
  });
});

test("novedades dice si ya lo regalan, y quién solo a sus amigos", async () => {
  const find = "select is_claimed, claimed_by from activity where id = $1";
  expect(await as(B, find, [giftId])).toEqual([
    { is_claimed: false, claimed_by: null },
  ]);

  await as(B, CLAIM, [giftId]);
  expect(await as(B, find, [giftId])).toEqual([
    { is_claimed: true, claimed_by: B },
  ]);
  for (const uid of [A, C]) {
    expect(await as(uid, find, [giftId])).toEqual([
      { is_claimed: true, claimed_by: null },
    ]);
  }
});

test("novedades trae el link de la tienda", async () => {
  const url = "https://tienda.com/libro";
  await as(A, "update gifts set url = $1 where id = $2", [url, giftId]);
  expect(
    await as(B, "select url from activity where id = $1", [giftId]),
  ).toEqual([{ url }]);
});

test("novedades distingue el precio oculto del que no existe", async () => {
  const [{ id: withoutPrice }] = await as<{ id: string }>(
    A,
    "insert into gifts (name) values ('Abrazo') returning id",
  );
  await as(B, "insert into gift_claims (gift_id) values ($1)", [giftId]);

  const find = "select price, has_price from activity where id = $1";
  expect(await as(C, find, [giftId])).toEqual([
    { price: null, has_price: true },
  ]);
  expect(await as(C, find, [withoutPrice])).toEqual([
    { price: null, has_price: false },
  ]);
});

test("en novedades, el precio se esconde solo a los demás", async () => {
  await as(B, CLAIM, [giftId]);
  expect(await priceInFeed(C)).toEqual([{ price: null }]);
  expect(await priceInFeed(B)).toEqual([{ price: PRICE }]);
  expect(await priceInFeed(A)).toEqual([{ price: PRICE }]);
});

test("un gusto no se puede agregar con otra fecha", async () => {
  await expect(
    as(B, "insert into likes (label, created_at) values ('X', 'infinity')"),
  ).rejects.toThrow(/permission denied/);
});
