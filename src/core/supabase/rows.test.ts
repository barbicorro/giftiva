import type { SupabaseClient } from "@supabase/supabase-js";
import { afterEach, describe, expect, test, vi } from "vitest";

import { getUserId } from "./get-user-id";
import { EXPIRED, FAILED, MISSING, readRows, writeRow } from "./rows";
import { createTestClient, json, USER_ID } from "./test-client";

const add = (db: SupabaseClient) =>
  writeRow(db, () => db.from("things").insert({ label: "x" }).select("id"));
const edit = (db: SupabaseClient) =>
  writeRow(db, () =>
    db.from("things").update({ label: "x" }).eq("id", "1").select("id"),
  );
const remove = (db: SupabaseClient) =>
  writeRow(db, () => db.from("things").delete().eq("id", "1").select("id"));

const read = (db: SupabaseClient) => readRows(db.from("things").select("id"));

const signedIn = (answer: () => Response) =>
  createTestClient({ signedIn: true, answer });

const dbError = (status: number) => () =>
  json({ code: "XX000", message: "boom" }, status);

afterEach(() => vi.restoreAllMocks());

describe.each([
  ["agregar", add],
  ["editar", edit],
  ["borrar", remove],
])("writeRow al %s", (_name, write) => {
  test("funciona cuando la base devuelve la fila", async () => {
    const { db } = await signedIn(() => json([{ id: "1" }]));
    expect(await write(db)).toEqual({ ok: true, data: null });
  });

  test("avisa cuando la base no cambió nada", async () => {
    const { db } = await signedIn(() => json([]));
    expect(await write(db)).toEqual({ ok: false, error: MISSING });
  });

  test("sin sesión avisa y no llama a la base", async () => {
    const { db, requests } = await createTestClient({
      signedIn: false,
      answer: () => json([{ id: "1" }]),
    });
    expect(await write(db)).toEqual({ ok: false, error: EXPIRED });
    expect(requests).toHaveLength(0);
  });
});

test("avisa que la sesión venció cuando la base la rechaza", async () => {
  const { db } = await signedIn(dbError(401));
  expect(await add(db)).toEqual({ ok: false, error: EXPIRED });
});

test("si alguien llegó antes, lo dice con las palabras de quien llama", async () => {
  const { db } = await signedIn(dbError(409));
  const write = () => db.from("things").insert({ label: "x" }).select("id");
  expect(await writeRow(db, write, "Ya está.")).toEqual({
    ok: false,
    error: "Ya está.",
  });
});

test("un fallo de la base se registra pero no se muestra", async () => {
  const logged = vi.spyOn(console, "error").mockImplementation(() => {});
  const { db } = await signedIn(dbError(400));
  expect(await add(db)).toEqual({ ok: false, error: FAILED });
  expect(logged).toHaveBeenCalledWith(expect.any(String), "boom");
});

test("readRows devuelve las filas", async () => {
  const { db } = await signedIn(() => json([{ id: "1" }]));
  expect(await read(db)).toEqual([{ id: "1" }]);
});

test("un error al leer no se confunde con una lista vacía", async () => {
  const { db } = await signedIn(dbError(400));
  await expect(read(db)).rejects.toThrow("boom");
});

test("getUserId sale de la sesión", async () => {
  const open = await signedIn(() => json([]));
  const closed = await createTestClient({
    signedIn: false,
    answer: () => json([]),
  });
  expect(await getUserId(open.db)).toBe(USER_ID);
  expect(await getUserId(closed.db)).toBeNull();
});
