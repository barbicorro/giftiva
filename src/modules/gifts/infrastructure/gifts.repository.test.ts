import { expect, test } from "vitest";

import { createTestClient, json } from "@/core/lib/supabase/test-client";

import { createGiftsRepository } from "./gifts.repository";

const OTHER_ID = "00000000-0000-0000-0000-00000000000b";
const GIFT = {
  name: "Libro",
  url: null,
  reason: null,
  price: null,
  categoryId: null,
};
const ROW = {
  name: "Libro",
  url: null,
  reason: null,
  price: null,
  category_id: null,
};

const setup = async () => {
  const { db, requests } = await createTestClient({
    signedIn: true,
    answer: () => json([{ id: "7" }]),
  });
  return { gifts: createGiftsRepository(db), requests };
};

test("anotar un regalo lo suma a la lista pedida", async () => {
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
