import { expect, test } from "vitest";

import {
  createTestClient,
  json,
  USER_ID,
} from "@/core/lib/supabase/test-client";

import { createUsersRepository } from "./users.repository";

const setup = async () => {
  const { db, requests } = await createTestClient({
    signedIn: true,
    answer: () => json([{ id: USER_ID }]),
  });
  return { users: createUsersRepository(db), requests };
};

const paramOf = (request: Request, name: string) =>
  new URL(request.url).searchParams.get(name);

test("las personas tienen un orden fijo aunque compartan la fecha", async () => {
  const { users, requests } = await setup();
  await users.findAll();
  expect(paramOf(requests[0], "order")).toBe("created_at.asc,id.asc");
});

test("guarda solo lo que cambió, y solo en esa persona", async () => {
  const { users, requests } = await setup();
  await users.update(USER_ID, { about: "Hola", avatarPath: undefined });
  expect(paramOf(requests[0], "id")).toBe(`eq.${USER_ID}`);
  expect(await requests[0].json()).toEqual({ about: "Hola" });
});
