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

const FILE = "00000000-0000-0000-0000-0000000000ff";
const pathOf = (owner: string, uploader: string) =>
  `${owner}/${uploader}/${FILE}.jpg`;

const UPLOAD = "insert into storage.objects values ($1, $2)";
const REMOVE = "delete from storage.objects where name = $1 returning name";

let db: PGlite;

const asA = <T>(sql: string, params?: unknown[]) =>
  queryAs<T>(db, "authenticated", A, sql, params);

const anon = (sql: string, params?: unknown[]) =>
  queryAs(db, "anon", "", sql, params);

const store = (name: string) => db.query(UPLOAD, ["images", name]);

beforeAll(async () => {
  db = await startDb();
  for (const file of MIGRATIONS) await migrate(db, file);
});

beforeEach(async () => {
  await db.exec("delete from storage.objects");
  await seed(db);
});

describe("la carpeta de cada imagen", () => {
  test.each([
    "update public.people set avatar_path = $1 where id = $2",
    "update public.gifts set photo_path = $1 where owner_id = $2",
    "update public.likes set icon = 'image:' || $1 where owner_id = $2",
  ])("no uso la de otra lista: %s", async (use) => {
    await expect(asA(use, [pathOf(B, A), A])).rejects.toThrow(
      /check constraint/,
    );
    await asA(use, [pathOf(A, A), A]);
  });
});

describe("bucket de imágenes", () => {
  test("es privado, con tope de 1 MiB y solo JPG o PNG", async () => {
    const { rows } = await db.query(
      "select id, public, file_size_limit, allowed_mime_types from storage.buckets",
    );
    expect(rows).toEqual([
      {
        id: "images",
        public: false,
        file_size_limit: 1048576,
        allowed_mime_types: ["image/jpeg", "image/png"],
      },
    ]);
  });

  test.each([A, B])("subo a mi nombre en la lista de %s", async (owner) => {
    await asA(UPLOAD, ["images", pathOf(owner, A)]);
    expect(await asA("select name from storage.objects")).toEqual([
      { name: pathOf(owner, A) },
    ]);
  });

  test.each([
    pathOf(A, B),
    pathOf(B, B),
    `${A}/${FILE}.jpg`,
    `${A}/${A}/../${FILE}.jpg`,
    "foto.jpg",
  ])("no puedo subir %s", async (name) => {
    await expect(asA(UPLOAD, ["images", name])).rejects.toThrow(
      /row-level security/,
    );
  });

  test("no puedo subir a otro bucket", async () => {
    await db.exec(
      "insert into storage.buckets (id, name) values ('otro', 'otro') on conflict do nothing",
    );
    await expect(asA(UPLOAD, ["otro", pathOf(A, A)])).rejects.toThrow(
      /row-level security/,
    );
  });

  test.each([pathOf(A, A), pathOf(A, B), pathOf(B, C)])(
    "borro %s si nadie la usa",
    async (name) => {
      await store(name);
      expect(await asA(REMOVE, [name])).toEqual([{ name }]);
    },
  );

  test.each([
    "update public.people set avatar_path = $1 where id = $2",
    "update public.gifts set photo_path = $1 where owner_id = $2",
    "update public.likes set icon = 'image:' || $1 where owner_id = $2",
  ])("no puedo borrar una imagen en uso: %s", async (use) => {
    const name = pathOf(A, A);
    await store(name);
    await db.query(use, [name, A]);
    expect(await asA(REMOVE, [name])).toEqual([]);
  });

  test("sin sesión no se ve, sube ni borra nada", async () => {
    await store(pathOf(A, A));
    expect(await anon("select * from storage.objects")).toEqual([]);
    expect(await anon(REMOVE, [pathOf(A, A)])).toEqual([]);
    await expect(anon(UPLOAD, ["images", pathOf(A, A)])).rejects.toThrow(
      /row-level security/,
    );
  });
});
