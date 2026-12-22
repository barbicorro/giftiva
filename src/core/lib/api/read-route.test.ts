import { beforeEach, expect, test, vi } from "vitest";

import { getUserId } from "@/core/lib/supabase/query";
import { createServerSupabase } from "@/core/lib/supabase/server";

import { ownerRoute } from "./read-route";

vi.mock("@/core/lib/supabase/server", () => ({
  createServerSupabase: vi.fn<() => Promise<object>>(async () => ({})),
}));

vi.mock("@/core/lib/supabase/query", () => ({
  getUserId: vi.fn<() => Promise<string | null>>(async () => "viewer"),
}));

const ID = "00000000-0000-0000-0000-00000000000a";
const read = vi.fn<(session: unknown, ownerId: string) => Promise<string[]>>(
  async (_session, ownerId) => [ownerId],
);
const get = (query: string) =>
  ownerRoute(read)(new Request(`https://giftiva.test/api/gifts${query}`));

beforeEach(() => vi.clearAllMocks());

test.each(["", "?ownerId=", "?ownerId=1", "?ownerId=%27%20or%201%3D1"])(
  "con un id inválido (%j) contesta 400 sin tocar la base",
  async (query) => {
    expect((await get(query)).status).toBe(400);
    expect(createServerSupabase).not.toHaveBeenCalled();
    expect(read).not.toHaveBeenCalled();
  },
);

test("con un id válido devuelve la lista, sin caché", async () => {
  const response = await get(`?ownerId=${ID}`);
  expect(await response.json()).toEqual([ID]);
  expect(response.headers.get("cache-control")).toBe("private, no-store");
});

test("sin sesión contesta 401 sin leer", async () => {
  vi.mocked(getUserId).mockResolvedValueOnce(null);
  expect((await get(`?ownerId=${ID}`)).status).toBe(401);
  expect(read).not.toHaveBeenCalled();
});
