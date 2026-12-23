import type { PGlite } from "@electric-sql/pglite";
import { beforeAll, beforeEach, describe, expect, test } from "vitest";

import {
  A,
  B,
  C,
  migrate,
  MIGRATIONS,
  queryAs,
  seed,
  startDb,
} from "./test-db";

let db: PGlite;

const asA = <T>(sql: string, params?: unknown[]) =>
  queryAs<T>(db, "authenticated", A, sql, params);
const anon = <T>(sql: string, params?: unknown[]) =>
  queryAs<T>(db, "anon", "", sql, params);

async function createCode(): Promise<string> {
  const [row] = await asA<{ code: string }>(
    "select create_invitation() as code",
  );
  return row.code;
}

const signUp = (id: string, meta: Record<string, string> | null) =>
  db.query("insert into auth.users values ($1, 'x@example.com', $2)", [
    id,
    meta,
  ]);

const FIND = "select * from find_invitation($1)";

beforeAll(async () => {
  db = await startDb();
  for (const file of MIGRATIONS) await migrate(db, file);
});

beforeEach(() => seed(db));

const asC = (sql: string) => queryAs(db, "authenticated", C, sql);

describe("invitaciones", () => {
  test("con un código válido se crea la cuenta", async () => {
    const invitation = await createCode();
    await signUp(C, { name: "Carla", invitation });
    expect(await asA("select name from people where id = $1", [C])).toEqual([
      { name: "Carla" },
    ]);
  });

  test.each<Record<string, string> | null>([null, { name: "Carla" }])(
    "sin código, con %j, la cuenta no ve nada de nadie",
    async (meta) => {
      await signUp(C, meta);
      expect(await asC("select id from people")).toEqual([{ id: C }]);
      expect(await asC("select id from gifts")).toEqual([]);
      expect(await asC("select id from likes")).toEqual([]);
      expect(
        await asC("select id from activity where id <> auth.uid()"),
      ).toEqual([]);
    },
  );

  test.each(["", "x"])("rechaza el código %j", async (invitation) => {
    await expect(signUp(C, { invitation })).rejects.toThrow(
      /invalid_invitation/,
    );
    expect((await db.query("select from auth.users")).rows).toHaveLength(2);
  });

  test("cada código sirve una sola vez", async () => {
    const invitation = await createCode();
    await signUp(C, { invitation });
    await expect(
      signUp("00000000-0000-0000-0000-00000000000d", { invitation }),
    ).rejects.toThrow(/invalid_invitation/);
    expect(await anon(FIND, [invitation])).toEqual([]);
  });

  test("un código vencido no sirve", async () => {
    const invitation = await createCode();
    await db.exec("update public.invitations set expires_at = now()");
    await expect(signUp(C, { invitation })).rejects.toThrow(
      /invalid_invitation/,
    );
    expect(await anon(FIND, [invitation])).toEqual([]);
  });

  test("si la cuenta falla, el código sigue sirviendo", async () => {
    const invitation = await createCode();
    await expect(signUp(B, { invitation })).rejects.toThrow(/duplicate key/);
    expect(await anon(FIND, [invitation])).toEqual([
      { inviter_id: A, inviter_name: "Ana" },
    ]);
  });

  test("sin sesión no se puede invitar", async () => {
    await expect(anon("select create_invitation()")).rejects.toThrow(
      /permission denied/,
    );
  });

  test.each(["anon", "authenticated"] as const)(
    "%s no lee la tabla",
    async (role) => {
      await expect(
        queryAs(db, role, A, "select * from invitations"),
      ).rejects.toThrow(/permission denied/);
    },
  );
});

describe("novedades", () => {
  test("junta regalos, gustos y personas con quién lo hizo", async () => {
    await db.query(
      "insert into public.gifts (owner_id, added_by, name) values ($1, $2, 'De B para A')",
      [A, B],
    );
    expect(
      await asA(
        "select kind, title, owner_id from activity where actor_id = $1 order by kind, title",
        [B],
      ),
    ).toEqual([
      { kind: "gift", title: "De B", owner_id: B },
      { kind: "gift", title: "De B para A", owner_id: A },
      { kind: "like", title: "Marvel", owner_id: B },
      { kind: "person", title: "Sin nombre", owner_id: B },
    ]);
  });

  test("sin sesión no se ven", async () => {
    await expect(anon("select * from activity")).rejects.toThrow(
      /permission denied/,
    );
  });
});
