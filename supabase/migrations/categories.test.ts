import type { PGlite } from "@electric-sql/pglite";
import { beforeAll, beforeEach, describe, expect, test } from "vitest";

import { A, B, migrate, MIGRATIONS, queryAs, seed, startDb } from "./test-db";

const PATH = `${A}/${A}/${B}.jpg`;

let db: PGlite;
let books: string;

const asA = <T>(sql: string, params?: unknown[]) =>
  queryAs<T>(db, "authenticated", A, sql, params);

const asB = (sql: string) => queryAs(db, "authenticated", B, sql);

async function addCategory(name: string): Promise<string> {
  const { rows } = await db.query<{ id: string }>(
    "insert into public.categories (name, created_by) values ($1, $2) returning id",
    [name, A],
  );
  return rows[0].id;
}

beforeAll(async () => {
  db = await startDb();
  for (const file of MIGRATIONS) await migrate(db, file);
});

beforeEach(async () => {
  await seed(db);
  await db.exec("delete from public.categories");
  books = await addCategory("Libros");
});

describe("categorías", () => {
  test("todos las ven, y cada persona cambia y borra solo las suyas", async () => {
    const mine = [{ name: "Música" }];

    expect(
      await asB(
        "insert into categories (name) values ('Música') returning name",
      ),
    ).toEqual(mine);
    expect(await asB("select name from categories")).toHaveLength(2);
    expect(
      await asB("update categories set icon = 'preset:book' returning name"),
    ).toEqual(mine);
    expect(await asB("delete from categories returning name")).toEqual(mine);
    expect(await asB("select name from categories")).toHaveLength(1);
  });

  test("nadie crea ni pasa una categoría a nombre de otra persona", async () => {
    for (const sql of [
      "insert into categories (name, created_by) values ('X', $1)",
      "update categories set created_by = $1",
    ]) {
      await expect(asA(sql, [B])).rejects.toThrow(/permission denied/);
    }
  });

  test("una categoría sin autor no la cambia nadie", async () => {
    await db.exec("update public.categories set created_by = null");
    expect(await asA("delete from categories returning name")).toEqual([]);
  });

  test.each(["Libros", "libros", " LIBROS "])(
    "no se puede repetir el nombre como %j",
    async (name) => {
      await expect(
        asA("insert into categories (name) values ($1)", [name]),
      ).rejects.toThrow(/categories_name_idx/);
    },
  );

  test("la misma categoría sirve en cualquier lista", async () => {
    const add =
      "insert into gifts (owner_id, name, category_id) values ($1, 'X', $2) returning category_id";
    expect(await asA(add, [A, books])).toEqual([{ category_id: books }]);
    expect(await asA(add, [B, books])).toEqual([{ category_id: books }]);
  });

  test("al borrar una categoría sus regalos quedan sin categoría", async () => {
    await asA("update gifts set category_id = $1 where owner_id = $2", [
      books,
      A,
    ]);
    await asA("delete from categories where id = $1", [books]);
    expect(
      await asA("select owner_id, category_id from gifts where name = 'De A'"),
    ).toEqual([{ owner_id: A, category_id: null }]);
  });

  test("borrar una cuenta no borra las categorías", async () => {
    await asA("update gifts set category_id = $1 where owner_id = $2", [
      books,
      A,
    ]);
    await db.query("delete from auth.users where id = $1", [A]);
    expect(await db.query("select name from public.gifts")).toMatchObject({
      rows: [{ name: "De B" }],
    });
    expect(await asA("select name from categories")).toEqual([
      { name: "Libros" },
    ]);
  });

  test("no puedo cambiar el dueño de un gusto", async () => {
    await expect(
      asA("update likes set owner_id = $1 where owner_id = $2", [B, A]),
    ).rejects.toThrow(/permission denied/);
  });

  test("edito mis gustos y no los de otra persona", async () => {
    const edit =
      "update likes set label = 'Z', icon = 'preset:book' where owner_id = $1 returning label";
    expect(await asA(edit, [A])).toEqual([{ label: "Z" }]);
    expect(await asA(edit, [B])).toEqual([]);
  });

  test.each([
    "select * from categories",
    "insert into categories (name) values ('X')",
    "delete from categories",
  ])("sin sesión no hay acceso: %s", async (sql) => {
    await expect(queryAs(db, "anon", "", sql)).rejects.toThrow(
      /permission denied/,
    );
  });
});

describe("precio", () => {
  const edit =
    "update gifts set price = $1 where owner_id = auth.uid() returning price::float";

  test.each([45_000, 1250.5, null])("acepta %j", async (price) => {
    expect(await asA(edit, [price])).toEqual([{ price }]);
  });

  test.each([0, -1])("rechaza %j", async (price) => {
    await expect(asA(edit, [price])).rejects.toThrow(/check constraint/);
  });
});

const ICON_UPDATES = [
  "update categories set icon = $1",
  "update likes set icon = $1",
];
const PATH_UPDATES = [
  "update people set avatar_path = $1",
  "update gifts set photo_path = $1",
];
const BAD_PATHS = [
  "",
  "foto.jpg",
  `../${PATH}`,
  `${A}/../${B}.jpg`,
  `${A}/${B}.jpg`,
  PATH.replace(".jpg", ".gif"),
  `${PATH}\n`,
];

describe("íconos y fotos", () => {
  test.each([
    "book",
    "preset:",
    "preset:Con Espacios",
    `preset:${"a".repeat(41)}`,
    "image:",
    ...BAD_PATHS.map((path) => `image:${path}`),
  ])("rechaza el ícono %j", async (icon) => {
    for (const sql of ICON_UPDATES) {
      await expect(asA(sql, [icon])).rejects.toThrow(/check constraint/);
    }
  });

  test.each(BAD_PATHS)("rechaza el lugar de imagen %j", async (path) => {
    for (const sql of PATH_UPDATES) {
      await expect(asA(sql, [path])).rejects.toThrow(/check constraint/);
    }
  });

  test.each(["preset:gift-card", `image:${PATH}`, null])(
    "acepta el ícono %j",
    async (icon) => {
      for (const sql of ICON_UPDATES) {
        await expect(asA(sql, [icon])).resolves.toEqual([]);
      }
    },
  );

  test.each([PATH, PATH.replace(".jpg", ".png"), null])(
    "acepta el lugar de imagen %j",
    async (path) => {
      for (const sql of PATH_UPDATES) {
        await expect(asA(sql, [path])).resolves.toEqual([]);
      }
    },
  );
});
