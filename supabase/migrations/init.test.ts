import { readFileSync } from "node:fs";
import { join } from "node:path";

import { PGlite } from "@electric-sql/pglite";
import { beforeAll, beforeEach, describe, expect, test } from "vitest";

const A = "00000000-0000-0000-0000-00000000000a";
const B = "00000000-0000-0000-0000-00000000000b";
const C = "00000000-0000-0000-0000-00000000000c";

// Lo mínimo de Supabase que la migración necesita. Los permisos por defecto
// imitan los de Supabase, que le da todo a los dos roles.
const SUPABASE_SHIM = `
  create role anon;
  create role authenticated;
  create schema auth;
  grant usage on schema auth, public to anon, authenticated;
  alter default privileges in schema public
    grant all on tables to anon, authenticated;
  create table auth.users (
    id uuid primary key,
    email text,
    raw_user_meta_data jsonb
  );
  create function auth.uid() returns uuid language sql stable as $$
    select nullif(current_setting('test.uid', true), '')::uuid
  $$;
`;

let db: PGlite;
let peopleAfterMigration: unknown[];
let oldGift: unknown;

const migrate = (file: string) =>
  db.exec(readFileSync(join(__dirname, file), "utf8"));

async function as<T>(
  role: "anon" | "authenticated",
  uid: string,
  sql: string,
  params: unknown[] = [],
): Promise<T[]> {
  return db.transaction(async (tx) => {
    await tx.query("select set_config('test.uid', $1, true)", [uid]);
    await tx.exec(`set local role ${role}`);
    return (await tx.query<T>(sql, params)).rows;
  });
}

const asA = <T>(sql: string, params?: unknown[]) =>
  as<T>("authenticated", A, sql, params);

beforeAll(async () => {
  db = new PGlite();
  await db.exec(SUPABASE_SHIM);
  await db.query("insert into auth.users values ($1, 'c@example.com', null)", [
    C,
  ]);
  await migrate("20261222120000_init.sql");
  await db.exec(
    "insert into public.gifts (owner_id, name) select id, 'Viejo' from public.people",
  );
  await migrate("20261222170000_perfil_y_anotados.sql");
  oldGift = (await db.query("select owner_id, added_by from gifts")).rows[0];
  peopleAfterMigration = (await db.query("select name from people")).rows;
});

beforeEach(async () => {
  await db.exec("delete from auth.users");
  await db.query(
    `insert into auth.users values
      ($1, 'a@example.com', '{"name":"Ana"}'),
      ($2, 'b@example.com', null)`,
    [A, B],
  );
  await db.query(
    "insert into public.gifts (owner_id, added_by, name) values ($1, $1, 'De A'), ($2, $2, 'De B')",
    [A, B],
  );
  await db.query(
    "insert into public.likes (owner_id, label) values ($1, 'Leer'), ($2, 'Marvel')",
    [A, B],
  );
});

describe("personas", () => {
  test("una cuenta creada antes de la migración también tiene persona", () => {
    expect(peopleAfterMigration).toEqual([{ name: "Sin nombre" }]);
  });

  test("cada cuenta nueva crea su persona, sin mostrar el email", async () => {
    expect(await asA("select name from people order by id")).toEqual([
      { name: "Ana" },
      { name: "Sin nombre" },
    ]);
  });

  test("nadie cambia nombres desde la app", async () => {
    await expect(asA("update people set name = 'X'")).rejects.toThrow(
      /permission denied/,
    );
  });

  test("nadie crea ni borra personas desde la app", async () => {
    await expect(
      asA("insert into people (id) values ($1)", [C]),
    ).rejects.toThrow(/permission denied/);
    await expect(asA("delete from people where id = $1", [A])).rejects.toThrow(
      /permission denied/,
    );
  });
});

describe("permisos", () => {
  test("todos ven los regalos y gustos de todos", async () => {
    expect(await asA("select name from gifts order by name")).toEqual([
      { name: "De A" },
      { name: "De B" },
    ]);
    expect(await asA("select label from likes order by label")).toEqual([
      { label: "Leer" },
      { label: "Marvel" },
    ]);
  });

  test("lo que agrego queda a mi nombre", async () => {
    expect(
      await asA("insert into gifts (name) values ('Nuevo') returning owner_id"),
    ).toEqual([{ owner_id: A }]);
    expect(
      await asA("insert into likes (label) values ('Cine') returning owner_id"),
    ).toEqual([{ owner_id: A }]);
  });

  test("edito y borro lo mío", async () => {
    expect(
      await asA("update gifts set name = 'Z' where owner_id = $1 returning name", [A]),
    ).toEqual([{ name: "Z" }]);
    expect(
      await asA("delete from gifts where owner_id = $1 returning name", [A]),
    ).toHaveLength(1);
    expect(
      await asA("delete from likes where owner_id = $1 returning label", [A]),
    ).toHaveLength(1);
  });

  test("no puedo agregar a nombre de otra persona", async () => {
    await expect(
      asA(
        "insert into gifts (owner_id, added_by, name) values ($1, $1, 'X')",
        [B],
      ),
    ).rejects.toThrow(/row-level security/);
    await expect(
      asA("insert into likes (owner_id, label) values ($1, 'X')", [B]),
    ).rejects.toThrow(/row-level security/);
  });

  test("no puedo editar ni borrar lo de otra persona", async () => {
    expect(
      await asA("update gifts set name = 'X' where owner_id = $1 returning id", [B]),
    ).toEqual([]);
    expect(
      await asA("delete from gifts where owner_id = $1 returning id", [B]),
    ).toEqual([]);
    expect(
      await asA("delete from likes where owner_id = $1 returning id", [B]),
    ).toEqual([]);
  });

  test("anoto un regalo en la lista de otra persona, con mi nombre", async () => {
    expect(
      await asA(
        "insert into gifts (owner_id, name) values ($1, 'X') returning owner_id, added_by",
        [B],
      ),
    ).toEqual([{ owner_id: B, added_by: A }]);
  });

  test("lo anotado lo cambian quien lo anotó y el dueño de la lista", async () => {
    await asA("insert into gifts (owner_id, name) values ($1, 'X')", [B]);
    expect(
      await asA("update gifts set name = 'Y' where name = 'X' returning name"),
    ).toEqual([{ name: "Y" }]);
    expect(
      await as(
        "authenticated",
        B,
        "update gifts set name = 'Z' where name = 'Y' returning name",
      ),
    ).toEqual([{ name: "Z" }]);
    expect(
      await asA("delete from gifts where name = 'Z' returning name"),
    ).toHaveLength(1);
  });

  test("si quien anotó borra su cuenta, el regalo queda para el dueño", async () => {
    await db.query("insert into auth.users values ($1, null, null)", [C]);
    await db.query(
      "insert into gifts (owner_id, added_by, name) values ($1, $2, 'X')",
      [B, C],
    );
    await db.query("delete from auth.users where id = $1", [C]);

    const edit =
      "update gifts set name = 'Y' where name = 'X' returning added_by";
    expect(await asA(edit)).toEqual([]);
    expect(await as("authenticated", B, edit)).toEqual([{ added_by: null }]);
  });

  test("no puedo cambiar quién anotó un regalo", async () => {
    await expect(
      asA("update gifts set added_by = $1 where owner_id = $2", [B, A]),
    ).rejects.toThrow(/permission denied/);
  });

  test("los regalos de antes quedan a nombre de su dueño", () => {
    expect(oldGift).toEqual({ owner_id: C, added_by: C });
  });

  test("cambio mi perfil y no el de otra persona", async () => {
    const save =
      "update people set color = 'verde', about = 'Hola', size_top = 'M' where id = $1 returning color";
    expect(await asA(save, [A])).toEqual([{ color: "verde" }]);
    expect(await asA(save, [B])).toEqual([]);
  });

  test("no puedo pasarle un regalo mío a otra persona", async () => {
    await expect(
      asA("update gifts set owner_id = $1 where owner_id = $2", [B, A]),
    ).rejects.toThrow(/permission denied/);
  });

  test.each(["people", "gifts", "likes"])(
    "sin sesión no se puede leer %s",
    async (table) => {
      await expect(as("anon", "", `select * from ${table}`)).rejects.toThrow(
        /permission denied/,
      );
    },
  );

  test.each([
    "insert into gifts (name) values ('X')",
    "update gifts set name = 'X'",
    "delete from gifts",
    "insert into likes (label) values ('X')",
    "delete from likes",
    "update people set about = 'X'",
  ])("sin sesión no se puede cambiar nada: %s", async (sql) => {
    await expect(as("anon", "", sql)).rejects.toThrow(/permission denied/);
  });

  test("sin sesión se puede llamar a ping", async () => {
    expect(await as("anon", "", "select public.ping() as value")).toEqual([
      { value: 1 },
    ]);
  });
});

describe("datos válidos", () => {
  test("la base rechaza links peligrosos", async () => {
    await expect(
      asA("insert into gifts (name, url) values ('X', 'javascript:alert(1)')"),
    ).rejects.toThrow(/check constraint/);
  });

  test("la base respeta los límites de largo", async () => {
    await expect(
      asA("insert into gifts (name) values ($1)", ["a".repeat(121)]),
    ).rejects.toThrow(/check constraint/);
    await expect(
      asA("insert into likes (label) values ($1)", ["a".repeat(61)]),
    ).rejects.toThrow(/check constraint/);
  });

  test("la base respeta los límites del perfil", async () => {
    await expect(
      asA("update people set about = $1 where id = $2", ["a".repeat(1001), A]),
    ).rejects.toThrow(/check constraint/);
    await expect(
      asA("update people set size_ring = $1 where id = $2", ["a".repeat(21), A]),
    ).rejects.toThrow(/check constraint/);
  });
});
