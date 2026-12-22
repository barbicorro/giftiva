import type { SupabaseClient } from "@supabase/supabase-js";

import { signIn } from "./application/commands/sign-in.command";
import { signOut } from "./application/commands/sign-out.command";
import { signUp } from "./application/commands/sign-up.command";
import { getCurrentUserId } from "./application/queries/get-current-user-id.query";
import type { Credentials, NewAccount } from "./domain/auth-gateway.interface";
import { createSupabaseAuthGateway } from "./infrastructure/supabase-auth.gateway";

export function createAuthModule(db: SupabaseClient) {
  const auth = createSupabaseAuthGateway(db);

  return {
    getCurrentUserId: () => getCurrentUserId({ auth }),
    signIn: (credentials: Credentials) => signIn({ auth }, credentials),
    signUp: (account: NewAccount) => signUp({ auth }, account),
    signOut: () => signOut({ auth }),
  };
}
