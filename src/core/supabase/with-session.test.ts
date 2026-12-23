import { revalidatePath } from "next/cache";
import { beforeEach, expect, test, vi } from "vitest";

import { fail, ok } from "@/core/result";

import { EXPIRED } from "./rows";
import { createServerSupabase } from "./server";
import { createTestClient, json, USER_ID } from "./test-client";
import { withSession } from "./with-session";

type Run = Parameters<typeof withSession>[0];

vi.mock("./server", () => ({
  createServerSupabase: vi.fn<typeof createServerSupabase>(),
}));

vi.mock("next/cache", () => ({
  revalidatePath: vi.fn<typeof revalidatePath>(),
}));

beforeEach(() => vi.clearAllMocks());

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
  expect(revalidatePath).toHaveBeenCalledWith("/", "layout");
});

test("si no se guardó, las páginas ya pedidas siguen valiendo", async () => {
  await signIn(true);
  await withSession(async () => fail("No se pudo guardar."));
  expect(revalidatePath).not.toHaveBeenCalled();
});

test("una acción puede pedir que no se refresque nada", async () => {
  await signIn(true);
  await withSession(async () => ok(null), { refreshes: false });
  expect(revalidatePath).not.toHaveBeenCalled();
});
