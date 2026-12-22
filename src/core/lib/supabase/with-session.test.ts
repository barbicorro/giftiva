import { expect, test, vi } from "vitest";

import { fail, ok } from "@/core/lib/result";

import { EXPIRED } from "./query";
import { createServerSupabase } from "./server";
import { createTestClient, json, USER_ID } from "./test-client";
import { withSession } from "./with-session";

type Run = Parameters<typeof withSession>[0];

vi.mock("./server", () => ({
  createServerSupabase: vi.fn<typeof createServerSupabase>(),
}));

async function signIn(signedIn: boolean) {
  const { db } = await createTestClient({ signedIn, answer: () => json([]) });
  vi.mocked(createServerSupabase).mockResolvedValue(db);
}

test("con la sesión vencida avisa y no ejecuta nada", async () => {
  await signIn(false);
  const run = vi.fn<Run>(async () => ok(null));
  expect(await withSession(run)).toEqual(fail(EXPIRED));
  expect(run).not.toHaveBeenCalled();
});

test("con sesión pasa quién es la persona", async () => {
  await signIn(true);
  const run = vi.fn<Run>(async () => ok(null));
  expect(await withSession(run)).toEqual(ok(null));
  expect(run).toHaveBeenCalledWith(
    expect.objectContaining({ userId: USER_ID }),
  );
});
