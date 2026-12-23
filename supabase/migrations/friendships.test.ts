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

const LAST = "20261224120000_amistades_y_visibilidad.sql";
const PHOTO = `${B}/${B}/00000000-0000-0000-0000-0000000000ff.jpg`;
const ADD_GIFT =
  "insert into gifts (owner_id, name, visibility) values ($1, $2, $3) returning id";
const GIFTS = "select name from gifts where owner_id = $1 order by name";

let db: PGlite;
let friendsAfterMigration: unknown[];

const as = <T>(uid: string, sql: string, params?: unknown[]) =>
  queryAs<T>(db, "authenticated", uid, sql, params);

const namesFor = async (uid: string, owner: string) =>
  (await as<{ name: string }>(uid, GIFTS, [owner])).map(({ name }) => name);

const seenBy = async (uid: string) =>
  (await namesFor(uid, A)).includes("Sorpresa");

const unfriend = (uid: string, friend: string) =>
  as(uid, "select id from remove_friend($1)", [friend]);

const accept = async (uid: string, code: string) =>
  (
    await as<{ inviter: string | null }>(
      uid,
      "select accept_invitation($1) as inviter",
      [code],
    )
  )[0].inviter;

const findPhoto = (uid: string) =>
  as(uid, "select name from storage.objects where name = $1", [PHOTO]);

const removePhoto = (uid: string) =>
  as(uid, "delete from storage.objects where name = $1 returning name", [
    PHOTO,
  ]);

beforeAll(async () => {
  db = await startDb();
  for (const file of MIGRATIONS.slice(0, MIGRATIONS.indexOf(LAST))) {
    await migrate(db, file);
  }
  await seed(db);
  for (const file of MIGRATIONS.slice(MIGRATIONS.indexOf(LAST))) {
    await migrate(db, file);
  }
  friendsAfterMigration = (
    await db.query("select person_a, person_b from public.friendships")
  ).rows;
});

/** Carla entra invitada por Ana, así que no es amiga de B. */
beforeEach(async () => {
  await db.exec("delete from storage.objects");
  await seed(db);
  await invite(db, "carla");
  await db.query(
    `insert into auth.users values ($1, null, '{"name":"Carla","invitation":"carla"}')`,
    [C],
  );
});

describe("amistades", () => {
  test("quienes ya estaban quedan como amigos", () => {
    expect(friendsAfterMigration).toEqual([{ person_a: A, person_b: B }]);
  });

  test("cada persona ve solo a sus amigos", async () => {
    const people = "select id from people order by id";
    expect(await as(A, people)).toEqual([{ id: A }, { id: B }, { id: C }]);
    expect(await as(C, people)).toEqual([{ id: A }, { id: C }]);
  });

  test("no veo regalos ni gustos de quien no es mi amigo", async () => {
    expect(await namesFor(C, B)).toEqual([]);
    expect(await as(C, "select label from likes")).toEqual([{ label: "Leer" }]);
  });

  test("no anoto en la lista de quien no es mi amigo", async () => {
    await expect(as(C, ADD_GIFT, [B, "X", "friends"])).rejects.toThrow(
      /row-level security/,
    );
  });

  test("las novedades no traen lo de quien no es mi amigo", async () => {
    await as(B, ADD_GIFT, [A, "De B para A", "friends"]);
    expect(await namesFor(C, A)).toContain("De B para A");
    expect(
      await as(C, "select title from activity where actor_id = $1", [B]),
    ).toEqual([]);
  });

  test("al dejar de ser amigos, ninguno ve al otro", async () => {
    expect(await unfriend(A, B)).toEqual([{ id: B }]);
    expect(await namesFor(A, B)).toEqual([]);
    expect(await namesFor(B, A)).toEqual([]);
    expect(await unfriend(A, B)).toEqual([]);
  });

  test.each([
    "select * from friendships",
    "insert into friendships values (auth.uid(), auth.uid())",
    "select add_friendship(auth.uid(), auth.uid())",
    "select use_invitation('x')",
  ])("nadie se hace amigo por su cuenta: %s", async (sql) => {
    await expect(as(C, sql)).rejects.toThrow(/permission denied/);
  });

  test.each([
    "select visible_people()",
    "select common_friends(null)",
    "select accept_invitation('x')",
    "select remove_friend(null)",
  ])("sin sesión no se puede: %s", async (sql) => {
    await expect(queryAs(db, "anon", "", sql)).rejects.toThrow(
      /permission denied/,
    );
  });
});

describe("aceptar una invitación con cuenta", () => {
  beforeEach(async () => {
    await unfriend(A, B);
    await invite(db, "otra");
  });

  test("quedan como amigos y el código se gasta", async () => {
    expect(await accept(B, "otra")).toBe(A);
    expect(await namesFor(B, A)).toEqual(["De A"]);
    expect(await accept(C, "otra")).toBeNull();
  });

  test("nadie acepta su propia invitación", async () => {
    expect(await accept(A, "otra")).toBeNull();
    expect(await accept(B, "otra")).toBe(A);
  });

  test("un código vencido o inventado no sirve", async () => {
    await db.exec("update public.invitations set expires_at = now()");
    expect(await accept(B, "otra")).toBeNull();
    expect(await accept(B, "inventado")).toBeNull();
  });
});

describe("quién ve cada regalo", () => {
  test("uno privado lo ve solo el dueño", async () => {
    await as(A, ADD_GIFT, [A, "Secreto", "private"]);
    expect(await namesFor(A, A)).toEqual(["De A", "Secreto"]);
    expect(await namesFor(B, A)).toEqual(["De A"]);
  });

  test("uno privado anotado por un amigo lo ven los dos", async () => {
    await as(B, ADD_GIFT, [A, "Secreto", "private"]);
    expect(await namesFor(A, A)).toContain("Secreto");
    expect(await namesFor(B, A)).toContain("Secreto");
    expect(await namesFor(C, A)).toEqual(["De A"]);
  });

  test("uno privado no aparece en las novedades de los demás", async () => {
    await as(A, ADD_GIFT, [A, "Secreto", "private"]);
    expect(
      await as(B, "select title from activity where title = 'Secreto'"),
    ).toEqual([]);
  });

  test("se puede cambiar, y solo por una opción que existe", async () => {
    const change = "update gifts set visibility = $1 where owner_id = $2";
    await as(A, change, ["private", A]);
    expect(await namesFor(B, A)).toEqual([]);
    await expect(as(A, change, ["public", A])).rejects.toThrow(
      /check constraint/,
    );
  });
});

describe("algunos amigos", () => {
  const ADD_CHOSEN =
    "insert into gifts (owner_id, name, visibility, viewer_ids) values ($1, $2, 'chosen', $3)";

  test("en mi lista lo ven solo los elegidos y yo", async () => {
    await as(A, ADD_CHOSEN, [A, "Elegido", [C]]);
    expect(await namesFor(A, A)).toContain("Elegido");
    expect(await namesFor(C, A)).toContain("Elegido");
    expect(await namesFor(B, A)).toEqual(["De A"]);
  });

  test("elegir a quien no es amigo del dueño no le muestra nada", async () => {
    await as(B, ADD_CHOSEN, [B, "Elegido", [C]]);
    expect(await namesFor(C, B)).toEqual([]);
  });

  test("se puede elegir entre los amigos en común", async () => {
    const common = "select common_friends($1) as id";
    expect(await as(A, common, [A])).toHaveLength(2);
    expect(await as(B, common, [A])).toEqual([]);
    expect(await as(C, common, [B])).toEqual([]);
    await db.query("select public.add_friendship($1, $2)", [B, C]);
    expect(await as(B, common, [A])).toEqual([{ id: C }]);
  });
});

describe("sorpresas", () => {
  const ADD_SURPRISE =
    "insert into gifts (owner_id, name, visibility, viewer_ids, is_surprise) values ($1, 'Sorpresa', $2, $3, true)";

  test.each([
    { visibility: "friends", viewers: [], others: true },
    { visibility: "chosen", viewers: [C], others: true },
    { visibility: "chosen", viewers: [A], others: false },
    { visibility: "private", viewers: [], others: false },
  ])(
    "con $visibility y $viewers el dueño nunca la ve",
    async ({ visibility, viewers, others }) => {
      await as(B, ADD_SURPRISE, [A, visibility, viewers]);
      expect(await seenBy(A)).toBe(false);
      expect(await seenBy(B)).toBe(true);
      expect(await seenBy(C)).toBe(others);
    },
  );

  test("el dueño no la encuentra en las novedades ni la cambia", async () => {
    await as(B, ADD_SURPRISE, [A, "friends", []]);
    const find = "select title from activity where title = 'Sorpresa'";
    expect(await as(A, find)).toEqual([]);
    expect(
      await as(A, "update gifts set is_surprise = false returning name"),
    ).toEqual([{ name: "De A" }]);
    expect(
      await as(A, "delete from gifts where is_surprise returning name"),
    ).toEqual([]);
    expect(await seenBy(A)).toBe(false);
  });

  test("un cambio que no lee nada tampoco la destapa ni la borra", async () => {
    await as(B, ADD_SURPRISE, [A, "friends", []]);
    await as(A, "update gifts set is_surprise = false");
    expect(await seenBy(A)).toBe(false);
    await as(A, "delete from gifts");
    expect(await seenBy(B)).toBe(true);
  });

  test("nadie se da una sorpresa a sí mismo", async () => {
    await expect(as(A, ADD_SURPRISE, [A, "friends", []])).rejects.toThrow(
      /check constraint/,
    );
  });
});

describe("fotos", () => {
  beforeEach(async () => {
    await as(B, "insert into storage.objects values ('images', $1)", [PHOTO]);
    await as(B, "update gifts set photo_path = $1 where owner_id = $2", [
      PHOTO,
      B,
    ]);
  });

  test("la ve un amigo y no quien no lo es", async () => {
    expect(await findPhoto(A)).toEqual([{ name: PHOTO }]);
    expect(await findPhoto(C)).toEqual([]);
  });

  test("la de un regalo privado no la ve ni la borra un amigo", async () => {
    await as(B, "update gifts set visibility = 'private'");
    expect(await findPhoto(B)).toEqual([{ name: PHOTO }]);
    expect(await findPhoto(A)).toEqual([]);
    expect(await removePhoto(A)).toEqual([]);
  });

  test("sin uso, quien no es amigo tampoco la ve ni la borra", async () => {
    await as(B, "update gifts set photo_path = null");
    expect(await findPhoto(C)).toEqual([]);
    expect(await removePhoto(C)).toEqual([]);
    expect(await removePhoto(A)).toEqual([{ name: PHOTO }]);
  });

  test("no subo a la lista de quien no es mi amigo", async () => {
    await expect(
      as(C, "insert into storage.objects values ('images', $1)", [
        PHOTO.replace(`/${B}/`, `/${C}/`),
      ]),
    ).rejects.toThrow(/row-level security/);
  });
});
