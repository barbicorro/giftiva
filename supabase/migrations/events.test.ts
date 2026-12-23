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

const NAMES = "select name from events order by name";
const ADD =
  "insert into events (name, date, guest_ids) values ($1, '2026-12-25', $2) returning id";

let db: PGlite;

const as = <T>(uid: string, sql: string, params?: unknown[]) =>
  queryAs<T>(db, "authenticated", uid, sql, params);

const add = async (guests: string[]) =>
  (await as<{ id: string }>(A, ADD, ["Navidad", guests]))[0].id;

const sees = async (uid: string) => (await as(uid, NAMES)).length > 0;

const leave = (uid: string, id: string) =>
  as(uid, "select id from leave_event($1)", [id]);

const guests = async (id: string) =>
  (
    await db.query<{ guest_ids: string[] }>(
      "select guest_ids from public.events where id = $1",
      [id],
    )
  ).rows[0].guest_ids;

beforeAll(async () => {
  db = await startDb();
  for (const file of MIGRATIONS) await migrate(db, file);
});

/** Ana es amiga de B y de Carla, que no se conocen entre sí. */
beforeEach(async () => {
  await seed(db);
  await invite(db, "carla");
  await db.query(
    `insert into auth.users values ($1, null, '{"name":"Carla","invitation":"carla"}')`,
    [C],
  );
});

describe("quién ve un evento", () => {
  test("quien lo creó y quienes participan", async () => {
    await add([B]);
    expect(await sees(A)).toBe(true);
    expect(await sees(B)).toBe(true);
    expect(await sees(C)).toBe(false);
  });

  test("quien no es amigo de quien lo creó no lo ve aunque participe", async () => {
    await as(B, ADD, ["Asado", [C]]);
    expect(await sees(C)).toBe(false);
  });

  test("al dejar de ser amigos deja de verlo", async () => {
    await add([B]);
    await as(B, "select id from remove_friend($1)", [A]);
    expect(await sees(B)).toBe(false);
    expect(await sees(A)).toBe(true);
  });

  test("sin sesión no se puede leer", async () => {
    await expect(queryAs(db, "anon", "", NAMES)).rejects.toThrow(
      /permission denied/,
    );
  });
});

describe("quién cambia un evento", () => {
  const RENAME = "update events set name = 'X' where id = $1 returning id";
  const REMOVE = "delete from events where id = $1 returning id";

  test.each([
    ["editar", RENAME],
    ["borrar", REMOVE],
  ])("%s solo puede quien lo creó", async (_name, sql) => {
    const id = await add([B]);
    expect(await as(B, sql, [id])).toEqual([]);
    expect(await as(A, sql, [id])).toEqual([{ id }]);
  });

  test("no se crea a nombre de otra persona", async () => {
    await expect(
      as(
        A,
        "insert into events (owner_id, name, date) values ($1, 'X', now())",
        [B],
      ),
    ).rejects.toThrow(/permission denied/);
  });

  test("no se le pasa a otra persona", async () => {
    const id = await add([]);
    await expect(
      as(A, "update events set owner_id = $1 where id = $2", [B, id]),
    ).rejects.toThrow(/permission denied/);
  });
});

describe("salirse de un evento", () => {
  test("saca solo a quien se va", async () => {
    const id = await add([B, C]);
    expect(await leave(B, id)).toEqual([{ id }]);
    expect(await sees(B)).toBe(false);
    expect(await sees(C)).toBe(true);
    expect(await sees(A)).toBe(true);
  });

  test("quien no participa no cambia nada", async () => {
    const id = await add([B]);
    expect(await leave(C, id)).toEqual([]);
    expect(await leave(A, id)).toEqual([]);
    expect(await sees(B)).toBe(true);
  });

  test("sin sesión no se puede", async () => {
    await expect(
      queryAs(db, "anon", "", "select leave_event(null)"),
    ).rejects.toThrow(/permission denied/);
  });
});

describe("los participantes son amigos de quien lo creó", () => {
  test("quien deja de ser amigo sale, y el resto queda", async () => {
    const id = await add([B, C]);
    await as(B, "select id from remove_friend($1)", [A]);
    expect(await guests(id)).toEqual([C]);
  });

  test("quien borra su cuenta sale", async () => {
    const id = await add([B, C]);
    await db.query("delete from auth.users where id = $1", [B]);
    expect(await guests(id)).toEqual([C]);
  });

  test("que dos participantes dejen de ser amigos no cambia nada", async () => {
    await db.query("select public.add_friendship($1, $2)", [B, C]);
    const id = await add([B, C]);
    await as(B, "select id from remove_friend($1)", [C]);
    expect(await guests(id)).toEqual([B, C]);
  });
});

describe("la foto de un evento", () => {
  const FILE = "00000000-0000-0000-0000-0000000000ff.jpg";
  const PHOTO = `${A}/${A}/${FILE}`;
  const ADD_WITH_PHOTO =
    "insert into events (name, date, guest_ids, photo_path) values ('Navidad', '2026-12-25', $1, $2)";
  const FIND = "select name from storage.objects where name = $1";
  const REMOVE = "delete from storage.objects where name = $1 returning name";

  beforeEach(async () => {
    await db.exec("delete from storage.objects");
    await db.query("insert into storage.objects values ('images', $1)", [
      PHOTO,
    ]);
    await as(A, ADD_WITH_PHOTO, [[B], PHOTO]);
  });

  test("la ven solo quienes ven el evento", async () => {
    expect(await as(A, FIND, [PHOTO])).toEqual([{ name: PHOTO }]);
    expect(await as(B, FIND, [PHOTO])).toEqual([{ name: PHOTO }]);
    expect(await as(C, FIND, [PHOTO])).toEqual([]);
  });

  test("nadie la borra mientras el evento la usa", async () => {
    expect(await as(A, REMOVE, [PHOTO])).toEqual([]);
    expect(await as(B, REMOVE, [PHOTO])).toEqual([]);
    await as(A, "update events set photo_path = null");
    expect(await as(A, REMOVE, [PHOTO])).toEqual([{ name: PHOTO }]);
  });

  test.each([`${B}/${A}/${FILE}`, "foto.jpg"])("no puede ser %s", (path) =>
    expect(as(A, ADD_WITH_PHOTO, [[], path])).rejects.toThrow(
      /check constraint/,
    ),
  );
});

test.each([
  ["un nombre vacío", " ", "2026-12-25"],
  ["un nombre muy largo", "a".repeat(61), "2026-12-25"],
  ["una fecha de otro siglo", "Navidad", "0002-12-25"],
])("rechaza %s", async (_name, name, date) => {
  await expect(
    as(A, "insert into events (name, date) values ($1, $2)", [name, date]),
  ).rejects.toThrow(/check constraint/);
});

test("al borrar la cuenta se van sus eventos", async () => {
  await add([B]);
  await db.query("delete from auth.users where id = $1", [A]);
  expect((await db.query("select id from public.events")).rows).toEqual([]);
});

test("rechaza una descripción muy larga", async () => {
  await expect(
    as(
      A,
      "insert into events (name, date, description) values ('X', now(), $1)",
      ["a".repeat(201)],
    ),
  ).rejects.toThrow(/check constraint/);
});

describe("cumpleaños", () => {
  const SAVE = "update people set birthday = $1 where id = $2 returning id";
  const READ = "select birthday::text from people where id = $1";

  test("lo ven los amigos y nadie más", async () => {
    await as(B, SAVE, ["2000-02-29", B]);
    expect(await as(A, READ, [B])).toEqual([{ birthday: "2000-02-29" }]);
    expect(await as(C, READ, [B])).toEqual([]);
  });

  test("cada persona cambia solo el suyo", async () => {
    expect(await as(A, SAVE, ["2000-03-04", B])).toEqual([]);
  });

  test("no guarda el año", async () => {
    await expect(as(A, SAVE, ["1995-03-04", A])).rejects.toThrow(
      /check constraint/,
    );
  });
});
