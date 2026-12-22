import { createClient } from "@supabase/supabase-js";
import { expect, test } from "vitest";

import { keepAwake } from "./keep-awake";

const client = (status: number, body: unknown, seen: string[] = []) =>
  createClient("https://test.supabase.co", "public-key", {
    auth: { persistSession: false },
    global: {
      fetch: async (input) => {
        seen.push(new Request(input).url);
        return new Response(JSON.stringify(body), { status });
      },
    },
  });

test("llama a ping en la base", async () => {
  const seen: string[] = [];
  await keepAwake(client(200, 1, seen));
  expect(seen).toEqual(["https://test.supabase.co/rest/v1/rpc/ping"]);
});

test("falla cuando la base no responde bien", async () => {
  await expect(
    keepAwake(client(400, { code: "XX000", message: "boom" })),
  ).rejects.toThrow("boom");
});
