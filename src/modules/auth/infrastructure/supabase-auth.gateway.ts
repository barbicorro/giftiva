import type { SupabaseClient } from "@supabase/supabase-js";

import { fail, ok } from "@/core/result";
import { getUserId } from "@/core/supabase/get-user-id";
import { INVALID_INVITATION } from "@/modules/invitations";
import { APP_NAME } from "@/shared/brand";

import type { AuthGateway } from "../domain/auth-gateway.interface";

const WRONG_CREDENTIALS = "Email o contraseña incorrectos.";
const SIGN_IN_FAILED = "No se pudo entrar. Probá de nuevo en un rato.";

const SIGN_UP_FAILED = "No se pudo crear la cuenta. Probá de nuevo en un rato.";
const TOO_MANY =
  "Se crearon muchas cuentas seguidas. Probá de nuevo en una hora.";
const SIGN_UP_CLOSED = `${APP_NAME} no está aceptando cuentas nuevas. Avisale a quien te invitó.`;
const UNCONFIRMED = "Tu cuenta está creada, pero falta confirmar el email.";

const SIGN_UP_ERRORS: Record<string, string> = {
  user_already_exists: "Ya hay una cuenta con ese email.",
  email_exists: "Ya hay una cuenta con ese email.",
  weak_password: "Elegí una contraseña más difícil.",
  email_address_invalid: "Ese email no existe. Revisá que esté bien escrito.",
  over_request_rate_limit: TOO_MANY,
  over_email_send_rate_limit: TOO_MANY,
  // Falta un paso de docs/deployment.md: quien se registra no lo puede arreglar.
  email_address_not_authorized: SIGN_UP_CLOSED,
  email_provider_disabled: SIGN_UP_CLOSED,
  signup_disabled: SIGN_UP_CLOSED,
};

/** La base rechazó la invitación. El código depende de la versión de Supabase. */
const REJECTED_BY_DATABASE = new Set(["P0001", "unexpected_failure"]);

function signUpError(code: string, invited: boolean): string {
  if (invited && REJECTED_BY_DATABASE.has(code)) return INVALID_INVITATION;
  return SIGN_UP_ERRORS[code] ?? SIGN_UP_FAILED;
}

export function createSupabaseAuthGateway(db: SupabaseClient): AuthGateway {
  return {
    currentUserId: () => getUserId(db),

    async signIn(credentials) {
      const { error } = await db.auth.signInWithPassword(credentials);
      if (!error) return ok(null);
      if (error.code === "invalid_credentials") return fail(WRONG_CREDENTIALS);
      console.error("No se pudo entrar:", error.message);
      return fail(SIGN_IN_FAILED);
    },

    async signUp({ email, password, ...data }) {
      const { data: created, error } = await db.auth.signUp({
        email,
        password,
        options: { data },
      });
      if (!error) return created.session ? ok(null) : fail(UNCONFIRMED);
      console.error("No se pudo crear la cuenta:", error.code, error.message);
      return fail(signUpError(error.code ?? "", data.invitation !== null));
    },

    async signOut() {
      await db.auth.signOut({ scope: "local" });
    },
  };
}
