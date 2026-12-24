import { createClient } from "@supabase/supabase-js";

import type { Db } from "./client";

export const USER_ID = "00000000-0000-0000-0000-00000000000a";

export const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { "content-type": "application/json" },
  });

const encode = (value: object) =>
  Buffer.from(JSON.stringify(value)).toString("base64url");

function fakeToken(): string {
  const exp = Math.floor(Date.now() / 1000) + 3600;
  return `${encode({ alg: "HS256", typ: "JWT" })}.${encode({ sub: USER_ID, exp })}.c2ln`;
}

/** El cliente real de Supabase, con la red simulada. */
export async function createTestClient(options: {
  signedIn: boolean;
  answer: () => Response;
}): Promise<{ db: Db; requests: Request[] }> {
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
