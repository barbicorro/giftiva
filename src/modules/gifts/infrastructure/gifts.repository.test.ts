import { expect, test } from "vitest";

import { createTestClient, json } from "@/core/supabase/test-client";

import type { GiftInput } from "../domain/gift.entity";
import { createGiftsRepository } from "./gifts.repository";

const OTHER_ID = "00000000-0000-0000-0000-00000000000b";
const GIFT: GiftInput = {
  name: "Libro",
  url: null,
  reason: null,
  price: null,
  categoryId: null,
  visibility: "chosen",
  viewerIds: [OTHER_ID],
  isSurprise: true,
};
const ROW = {
  name: "Libro",
  url: null,
  reason: null,
  price: null,
  category_id: null,
  visibility: "chosen",
  viewer_ids: [OTHER_ID],
  is_surprise: true,
};

const setup = async () => {
  const { db, requests } = await createTestClient({
    signedIn: true,
    answer: () => json([{ id: "7" }]),
  });
  return { gifts: createGiftsRepository(db), requests };
};

test("agregar un regalo lo suma a la lista pedida", async () => {
  const { gifts, requests } = await setup();
  await gifts.create(OTHER_ID, GIFT);
  expect(await requests[0].json()).toEqual({ ...ROW, owner_id: OTHER_ID });
});

test("editar no cambia de quién es ni toca la foto", async () => {
  const { gifts, requests } = await setup();
  await gifts.update("7", GIFT);
  expect(await requests[0].json()).toEqual(ROW);
});

test("editar y borrar tocan solo el regalo pedido", async () => {
  const { gifts, requests } = await setup();
  await gifts.update("7", GIFT);
  await gifts.delete("7");
  const seen = requests.map(({ method, url }) => [
    method,
    new URL(url).searchParams.get("id"),
  ]);
  expect(seen).toEqual([
    ["PATCH", "eq.7"],
    ["DELETE", "eq.7"],
  ]);
});

test("destacar nombra solo al regalo", async () => {
  const { gifts, requests } = await setup();
  expect(await gifts.feature("7", true)).toEqual({ ok: true, data: null });
  expect(new URL(requests[0].url).pathname).toMatch(/feature_gift$/);
  expect(await requests[0].json()).toEqual({ gift: "7", featured: true });
});

test("lo recibido va por la fecha en que se recibió", async () => {
  const { gifts, requests } = await setup();
  const before = { date: "2026-12-22T21:00:00+00:00", id: OTHER_ID };
  await gifts.find({ ...ALL, group: "received", before });
  const params = new URL(requests[0].url).searchParams;
  expect(params.get("received_at")).toBe("not.is.null");
  expect(params.get("order")).toBe("received_at.desc,id.desc");
  expect(params.get("or")).toContain("received_at.lt.");
});

test("marcarlo como recibido nombra solo al regalo", async () => {
  const { gifts, requests } = await setup();
  await gifts.receive("7", "purchase");
  expect(new URL(requests[0].url).pathname).toMatch(/receive_gift$/);
  expect(await requests[0].json()).toEqual({ gift: "7", received: "purchase" });
});

test("avisar y arrepentirse nombran solo al regalo", async () => {
  const { gifts, requests } = await setup();
  await gifts.claim("7");
  await gifts.release("7");
  expect(await requests[0].json()).toEqual({ gift_id: "7" });
  expect(requests[1].method).toBe("DELETE");
  expect(new URL(requests[1].url).searchParams.get("gift_id")).toBe("eq.7");
});

test("lo que regala una persona se busca en todas las listas", async () => {
  const { gifts, requests } = await setup();
  await gifts.findClaimedBy(OTHER_ID);
  const params = new URL(requests[0].url).searchParams;
  expect(params.get("gift_claims.person_id")).toBe(`eq.${OTHER_ID}`);
  expect(params.has("owner_id")).toBe(false);
});

const ALL = {
  ownerId: OTHER_ID,
  group: "ideas" as const,
  search: "",
  categoryIds: [],
  before: null,
  limit: 25,
};

test("sin filtros pide solo una página de esa lista", async () => {
  const { gifts, requests } = await setup();
  await gifts.find(ALL);
  const params = new URL(requests[0].url).searchParams;
  expect(params.get("owner_id")).toBe(`eq.${OTHER_ID}`);
  expect(params.get("is_featured")).toBe("eq.false");
  expect(params.get("received_at")).toBe("is.null");
  expect(params.get("order")).toBe("created_at.desc,id.desc");
  expect(params.get("limit")).toBe("25");
  expect(params.has("search_text")).toBe(false);
  expect(params.has("category_id")).toBe(false);
});

test("filtra en la base, y los comodines se buscan tal cual", async () => {
  const { gifts, requests } = await setup();
  const before = { date: "2026-12-22T21:00:00+00:00", id: OTHER_ID };
  await gifts.find({
    ...ALL,
    search: "100% *",
    categoryIds: [OTHER_ID],
    before,
  });
  const params = new URL(requests[0].url).searchParams;
  expect(params.get("search_text")).toBe(String.raw`like.%100\% _%`);
  expect(params.get("category_id")).toBe(`in.(${OTHER_ID})`);
  expect(params.get("or")).toContain(before.date);
});
