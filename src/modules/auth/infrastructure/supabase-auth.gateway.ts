import type { SupabaseClient } from "@supabase/supabase-js";

import { fail, ok } from "@/core/lib/result";
import { getUserId } from "@/core/lib/supabase/query";

import type { AuthGateway } from "../domain/auth-gateway.interface";

const WRONG_CREDENTIALS = "Email o contraseña incorrectos.";
const SIGN_IN_FAILED = "No se pudo entrar. Probá de nuevo en un rato.";

const SIGN_UP_FAILED = "No se pudo crear la cuenta. Probá de nuevo en un rato.";
const UNCONFIRMED = "Tu cuenta está creada, pero falta confirmar el email.";

const INVALID_INVITATION = "Esta invitación ya no sirve. Pedí un link nuevo.";

const SIGN_UP_ERRORS: Record<string, string> = {
  user_already_exists: "Ya hay una cuenta con ese email.",
  email_exists: "Ya hay una cuenta con ese email.",
  weak_password: "Elegí una contraseña más difícil.",
  // La base rechazó la invitación. El código depende de la versión de Supabase.
  P0001: INVALID_INVITATION,
  unexpected_failure: INVALID_INVITATION,
};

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
      console.error("No se pudo crear la cuenta:", error.message);
      return fail(SIGN_UP_ERRORS[error.code ?? ""] ?? SIGN_UP_FAILED);
    },

    async signOut() {
      await db.auth.signOut({ scope: "local" });
    },
  };
}
