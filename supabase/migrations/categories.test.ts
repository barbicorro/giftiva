import type { PGlite } from "@electric-sql/pglite";
import { beforeAll, beforeEach, describe, expect, test } from "vitest";

import { A, B, migrate, MIGRATIONS, queryAs, seed, startDb } from "./test-db";

const PATH = `${A}/${A}/${B}.jpg`;

let db: PGlite;
let books: string;

const asA = <T>(sql: string, params?: unknown[]) =>
  queryAs<T>(db, "authenticated", A, sql, params);

beforeAll(async () => {
  db = await startDb();
  for (const file of MIGRATIONS) await migrate(db, file);
});

beforeEach(async () => {
  await seed(db);
  const { rows } = await db.query<{ id: string }>(
    "select id from public.categories where name = 'Libros'",
  );
  books = rows[0].id;
});

describe("categorías", () => {
  test("vienen cargadas y todos las ven", async () => {
    const names = await asA<{ name: string }>("select name from categories");
    expect(names).toContainEqual({ name: "Videojuegos" });
    expect(names).toHaveLength(20);
  });

  test.each([
    "insert into categories (name, icon) values ('X', 'preset:book')",
    "update categories set name = 'X'",
    "delete from categories",
  ])("nadie las cambia desde la app: %s", async (sql) => {
    await expect(asA(sql)).rejects.toThrow(/permission denied/);
  });

  test("la misma categoría sirve en cualquier lista", async () => {
    const add =
      "insert into gifts (owner_id, name, category_id) values ($1, 'X', $2) returning category_id";
    expect(await asA(add, [A, books])).toEqual([{ category_id: books }]);
    expect(await asA(add, [B, books])).toEqual([{ category_id: books }]);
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

const ICON_UPDATE = "update likes set icon = $1";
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
    await expect(asA(ICON_UPDATE, [icon])).rejects.toThrow(/check constraint/);
  });

  test.each(BAD_PATHS)("rechaza el lugar de imagen %j", async (path) => {
    for (const sql of PATH_UPDATES) {
      await expect(asA(sql, [path])).rejects.toThrow(/check constraint/);
    }
  });

  test.each(["preset:gift-card", `image:${PATH}`, null])(
    "acepta el ícono %j",
    async (icon) => {
      await expect(asA(ICON_UPDATE, [icon])).resolves.toEqual([]);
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
