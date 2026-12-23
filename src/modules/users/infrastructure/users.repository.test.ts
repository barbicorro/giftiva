import { expect, test } from "vitest";

import { createTestClient, json, USER_ID } from "@/core/supabase/test-client";

import { createUsersRepository } from "./users.repository";

const FRIEND_ID = "00000000-0000-0000-0000-00000000000b";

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

test("dejar de ser amigos nombra solo a la otra persona", async () => {
  const { users, requests } = await setup();
  expect(await users.removeFriend(FRIEND_ID)).toEqual({ ok: true, data: null });
  expect(new URL(requests[0].url).pathname).toMatch(/remove_friend$/);
  expect(await requests[0].json()).toEqual({ friend: FRIEND_ID });
});

test.each([
  [{ month: 2, day: 29 }, "2000-02-29"],
  [null, null],
])("el cumpleaños %j se guarda como %j", async (birthday, stored) => {
  const { users, requests } = await setup();
  await users.update(USER_ID, { birthday });
  expect(await requests[0].json()).toEqual({ birthday: stored });
});
