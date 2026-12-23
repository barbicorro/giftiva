import {
  getRedirectUrl,
  unstable_doesMiddlewareMatch,
} from "next/experimental/testing/server";
import { NextRequest } from "next/server";
import { afterEach, beforeEach, expect, test, vi } from "vitest";

import proxy, { config } from "./proxy";

const SITE = "https://giftiva.test";
const COOKIE = "sb-test-auth-token";

const now = () => Math.floor(Date.now() / 1000);

const encode = (value: object) =>
  Buffer.from(JSON.stringify(value)).toString("base64url");

/** Una sesión como la guarda Supabase, vencida o vigente. */
function session(expiresAt: number) {
  const header = encode({ alg: "HS256", typ: "JWT" });
  return {
    access_token: `${header}.${encode({ sub: "a", exp: expiresAt })}.c2ln`,
    refresh_token: "refresh",
    token_type: "bearer",
    expires_in: 3600,
    expires_at: expiresAt,
    user: { id: "a" },
  };
}

function request(
  path: string,
  { expiresAt, action = false }: { expiresAt?: number; action?: boolean } = {},
): NextRequest {
  const headers = new Headers();
  if (action) headers.set("next-action", "1");
  if (expiresAt) {
    const value = Buffer.from(JSON.stringify(session(expiresAt)));
    headers.set("cookie", `${COOKIE}=base64-${value.toString("base64url")}`);
  }
  return new NextRequest(SITE + path, {
    method: action ? "POST" : "GET",
    headers,
  });
}

/** Simula la red de Supabase. `renews` dice si acepta renovar la sesión. */
function stubAuth({ renews }: { renews: boolean }) {
  vi.stubGlobal("fetch", async (input: RequestInfo | URL) => {
    if (!new Request(input).url.includes("/token"))
      return Response.json({ id: "a" });
    return renews
      ? Response.json(session(now() + 3600))
      : Response.json(
          { code: "refresh_token_not_found", message: "no" },
          { status: 400 },
        );
  });
}

beforeEach(() => {
  vi.stubEnv("NEXT_PUBLIC_SUPABASE_URL", "https://test.supabase.co");
  vi.stubEnv("NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY", "public-key");
  stubAuth({ renews: true });
});

afterEach(() => {
  vi.unstubAllGlobals();
  vi.unstubAllEnvs();
});

test("sin sesión, cualquier pantalla manda a login", async () => {
  const response = await proxy(request("/configuracion?persona=b"));
  expect(getRedirectUrl(response)).toBe(`${SITE}/login`);
});

test("sin sesión se puede ver login", async () => {
  expect(getRedirectUrl(await proxy(request("/login")))).toBeNull();
});

test("sin sesión, la API contesta 401 y no redirige", async () => {
  const response = await proxy(request("/api/gifts"));
  expect(response.status).toBe(401);
  expect(getRedirectUrl(response)).toBeNull();
});

test("con sesión se puede ver la lista", async () => {
  const response = await proxy(request("/", { expiresAt: now() + 3600 }));
  expect(getRedirectUrl(response)).toBeNull();
});

test("con sesión, login manda a la lista sin perder la sesión renovada", async () => {
  const response = await proxy(request("/login", { expiresAt: now() - 60 }));
  expect(getRedirectUrl(response)).toBe(`${SITE}/`);
  expect(response.cookies.get(COOKIE)?.value).toBeTruthy();
  expect(response.headers.get("cache-control")).toContain("no-store");
});

test("el código del navegador no puede leer la sesión", async () => {
  const response = await proxy(request("/", { expiresAt: now() - 60 }));
  expect(response.cookies.get(COOKIE)).toMatchObject({ httpOnly: true });
});

test("guardar con la sesión vencida no redirige ni borra las cookies", async () => {
  stubAuth({ renews: false });
  // Supabase avisa en la consola que no pudo renovar. Acá es lo esperado.
  const logged = vi.spyOn(console, "error").mockImplementation(() => {});
  const response = await proxy(
    request("/", { expiresAt: now() - 60, action: true }),
  );
  expect(getRedirectUrl(response)).toBeNull();
  expect(response.cookies.getAll()).toEqual([]);
  logged.mockRestore();
});

test.each([
  ["/", true],
  ["/configuracion", true],
  ["/login", true],
  ["/api/gifts", true],
  ["/api/images/x", true],
  ["/api/keep-awake", false],
  ["/manifest.webmanifest", false],
  ["/sw.js", false],
  ["/offline.html", false],
  ["/icon/192", false],
  ["/apple-icon", false],
])("la revisión de sesión en %s: %s", (url, expected) => {
  expect(unstable_doesMiddlewareMatch({ config, url })).toBe(expected);
});

test("una invitación se abre sin sesión", async () => {
  const response = await proxy(request("/invitacion/abc"));
  expect(getRedirectUrl(response)).toBeNull();
  expect(response.status).toBe(200);
});
