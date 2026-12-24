import { createClient } from "@supabase/supabase-js";
import { beforeEach, expect, test, vi } from "vitest";

import { createSupabaseAuthGateway } from "./supabase-auth.gateway";

beforeEach(() => {
  vi.spyOn(console, "error").mockImplementation(() => undefined);
});

async function errorFor(code: string, invitation: string | null = "codigo") {
  const fetch = async () =>
    Response.json({ error_code: code, msg: "" }, { status: 422 });
  const db = createClient("http://supabase.test", "clave", {
    global: { fetch },
    auth: { persistSession: false },
  });
  const result = await createSupabaseAuthGateway(db).signUp({
    name: "Ana",
    email: "ana@ejemplo.com",
    password: "secreta123",
    invitation,
  });
  return result.ok ? null : result.error;
}

test.each([
  ["user_already_exists", /Ya hay una cuenta/],
  ["over_email_send_rate_limit", /en una hora/],
  ["email_address_not_authorized", /no está aceptando cuentas/],
  ["signup_disabled", /no está aceptando cuentas/],
  ["unexpected_failure", /invitación ya no es válida/],
  ["algo_nuevo", /No se pudo crear la cuenta/],
])("con %s dice qué pasó", async (code, message) => {
  expect(await errorFor(code)).toMatch(message);
});

test("sin invitación, un fallo de la base no habla de invitaciones", async () => {
  expect(await errorFor("unexpected_failure", null)).toMatch(
    /No se pudo crear la cuenta/,
  );
});
