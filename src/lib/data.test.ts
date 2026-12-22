import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import { describe, expect, test } from "vitest";

import {
  addLike,
  deleteGift,
  deleteLike,
  getPeople,
  saveGift,
  saveProfile,
} from "./data";

const EXPIRED = "Tu sesión venció. Volvé a entrar.";
const MISSING = "Ese elemento ya no existe o no es tuyo.";
const FAILED = "No se pudo guardar. Probá de nuevo.";

const GIFT = { name: "Libro", url: null, reason: null };
const USER_ID = "00000000-0000-0000-0000-00000000000a";
const OTHER_ID = "00000000-0000-0000-0000-00000000000b";

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { "content-type": "application/json" },
  });

function fakeToken(): string {
  const encode = (value: object) =>
    Buffer.from(JSON.stringify(value)).toString("base64url");
  const exp = Math.floor(Date.now() / 1000) + 3600;
  return `${encode({ alg: "HS256", typ: "JWT" })}.${encode({ sub: USER_ID, exp })}.c2ln`;
}

/** El cliente real de Supabase, con la red simulada. */
async function client(options: {
  signedIn: boolean;
  answer: () => Response;
}): Promise<{ db: SupabaseClient; requests: Request[] }> {
  const requests: Request[] = [];
  const db = createClient("https://test.supabase.co", "public-key", {
    auth: { persistSession: false, autoRefreshToken: false },
    global: {
      fetch: async (input, init) => {
        const request = new Request(input, init);
        if (request.url.includes("/auth/v1/user")) return json({ id: USER_ID });
        requests.push(request);
        return options.answer();
      },
    },
  });
  if (options.signedIn) {
    await db.auth.setSession({
      access_token: fakeToken(),
      refresh_token: "refresh",
    });
  }
  return { db, requests };
}

const writes: [string, (db: SupabaseClient) => Promise<unknown>][] = [
  ["agregar regalo", (db) => saveGift(db, null, OTHER_ID, GIFT)],
  ["editar regalo", (db) => saveGift(db, "1", USER_ID, GIFT)],
  ["borrar regalo", (db) => deleteGift(db, "1")],
  ["agregar gusto", (db) => addLike(db, "Leer")],
  ["borrar gusto", (db) => deleteLike(db, "1")],
  ["guardar perfil", (db) => saveProfile(db, { about: "Hola" })],
];

describe.each(writes)("%s", (_name, write) => {
  test("avisa cuando la base no cambió nada", async () => {
    const { db } = await client({ signedIn: true, answer: () => json([]) });
    expect(await write(db)).toEqual({ ok: false, error: MISSING });
  });

  test("sin sesión avisa y no llama a la base", async () => {
    const { db, requests } = await client({
      signedIn: false,
      answer: () => json([{ id: "1" }]),
    });
    expect(await write(db)).toEqual({ ok: false, error: EXPIRED });
    expect(requests).toHaveLength(0);
  });
});

test("guardar funciona cuando la base devuelve la fila", async () => {
  const { db } = await client({
    signedIn: true,
    answer: () => json([{ id: "1" }]),
  });
  expect(await addLike(db, "Leer")).toEqual({ ok: true, data: null });
});

test("guardar avisa cuando la base falla, sin mostrar el detalle", async () => {
  const { db } = await client({
    signedIn: true,
    answer: () => json({ code: "XX000", message: "boom" }, 400),
  });
  expect(await addLike(db, "Leer")).toEqual({ ok: false, error: FAILED });
});

test("guardar avisa que la sesión venció cuando la base la rechaza", async () => {
  const { db } = await client({
    signedIn: true,
    answer: () => json({ code: "PGRST301", message: "JWT expired" }, 401),
  });
  expect(await addLike(db, "Leer")).toEqual({ ok: false, error: EXPIRED });
});

test("las personas tienen un orden fijo aunque compartan la fecha", async () => {
  const { db, requests } = await client({
    signedIn: true,
    answer: () => json([]),
  });
  await getPeople(db);
  expect(new URL(requests[0].url).searchParams.get("order")).toBe(
    "created_at.asc,id.asc",
  );
});

test("editar y borrar tocan solo el elemento pedido", async () => {
  const { db, requests } = await client({
    signedIn: true,
    answer: () => json([{ id: "7" }]),
  });
  await saveGift(db, "7", USER_ID, GIFT);
  await deleteGift(db, "7");
  await deleteLike(db, "7");
  expect(
    requests.map((r) => [r.method, new URL(r.url).searchParams.get("id")]),
  ).toEqual([
    ["PATCH", "eq.7"],
    ["DELETE", "eq.7"],
    ["DELETE", "eq.7"],
  ]);
});

test("un error al leer no se confunde con una lista vacía", async () => {
  const { db } = await client({
    signedIn: true,
    answer: () => json({ code: "XX000", message: "boom" }, 400),
  });
  await expect(getPeople(db)).rejects.toThrow("boom");
});

test("anotar un regalo lo suma a la lista pedida", async () => {
  const { db, requests } = await client({
    signedIn: true,
    answer: () => json([{ id: "1" }]),
  });
  await saveGift(db, null, OTHER_ID, GIFT);
  expect(await requests[0].json()).toEqual({ ...GIFT, owner_id: OTHER_ID });
});

test("editar un regalo no cambia de quién es", async () => {
  const { db, requests } = await client({
    signedIn: true,
    answer: () => json([{ id: "1" }]),
  });
  await saveGift(db, "1", OTHER_ID, GIFT);
  expect(await requests[0].json()).toEqual(GIFT);
});

test("el perfil se guarda solo en la persona de la sesión", async () => {
  const { db, requests } = await client({
    signedIn: true,
    answer: () => json([{ id: USER_ID }]),
  });
  await saveProfile(db, { about: "Hola" });
  expect(new URL(requests[0].url).searchParams.get("id")).toBe(
    `eq.${USER_ID}`,
  );
});
