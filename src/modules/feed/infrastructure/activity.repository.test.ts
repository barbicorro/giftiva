import { expect, test } from "vitest";

import { createTestClient, json, USER_ID } from "@/core/supabase/test-client";

import type { ActivityRow } from "./activity.model";
import { createActivityRepository } from "./activity.repository";

const FRIEND_ID = "00000000-0000-0000-0000-00000000000b";
const ROW: ActivityRow = {
  id: "7",
  kind: "gift",
  actor_id: FRIEND_ID,
  owner_id: FRIEND_ID,
  title: "Libro",
  url: null,
  reason: null,
  price: null,
  has_price: true,
  photo_path: null,
  category_id: null,
  is_surprise: false,
  is_claimed: true,
  claimed_by: USER_ID,
  received_as: null,
  icon: null,
  created_at: "2026-12-24T12:00:00Z",
};

const setup = async () => {
  const { db, requests } = await createTestClient({
    signedIn: true,
    answer: () => json([ROW]),
  });
  return { activity: createActivityRepository(db), requests };
};

test("deja afuera lo que hizo quien mira", async () => {
  const { activity, requests } = await setup();
  await activity.find({ viewerId: USER_ID, before: null, limit: 20 });
  const params = new URL(requests[0].url).searchParams;
  expect(params.get("actor_id")).toBe(`neq.${USER_ID}`);
  expect(params.get("limit")).toBe("20");
});

test("dice quién lo regala, y que el precio existe aunque no se vea", async () => {
  const { activity } = await setup();
  const [gift] = await activity.find({
    viewerId: USER_ID,
    before: null,
    limit: 20,
  });
  expect(gift).toMatchObject({
    name: "Libro",
    price: null,
    hasPrice: true,
    isClaimed: true,
    claimedBy: USER_ID,
  });
});
