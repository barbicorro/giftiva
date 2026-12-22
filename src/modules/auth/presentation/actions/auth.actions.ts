"use server";

import { redirect } from "next/navigation";

import { createServerSupabase } from "@/core/lib/supabase/server";
import { ROUTES } from "@/shared/lib/routes";

import { parseSignUp } from "../../application/schemas/sign-up.schema";
import { parseSignIn } from "../../application/schemas/sign-in.schema";
import { createAuthModule } from "../../auth.module";

export async function signInAction(
  _previous: string | null,
  form: FormData,
): Promise<string | null> {
  const credentials = parseSignIn(form);
  if (!credentials.ok) return credentials.error;

  const auth = createAuthModule(await createServerSupabase());
  const result = await auth.signIn(credentials.data);
  if (!result.ok) return result.error;
  return redirect(ROUTES.home);
}

export async function signUpAction(
  invitation: string,
  _previous: string | null,
  form: FormData,
): Promise<string | null> {
  const account = parseSignUp(invitation, form);
  if (!account.ok) return account.error;

  const auth = createAuthModule(await createServerSupabase());
  const result = await auth.signUp(account.data);
  if (!result.ok) return result.error;
  return redirect(ROUTES.home);
}

export async function signOutAction(): Promise<void> {
  await createAuthModule(await createServerSupabase()).signOut();
  redirect(ROUTES.login);
}
