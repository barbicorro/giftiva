"use server";

import { redirect } from "next/navigation";

import { createServerSupabase } from "@/core/supabase/server";
import { invitationPath } from "@/modules/invitations";

import { parseSignIn } from "../../application/schemas/sign-in.schema";
import { parseSignUp } from "../../application/schemas/sign-up.schema";
import { createAuthModule } from "../../auth.module";
import { HOME_PATH, LOGIN_PATH } from "../../auth.routes";

export async function signInAction(
  invitation: string | null,
  _previous: string | null,
  form: FormData,
): Promise<string | null> {
  const credentials = parseSignIn(form);
  if (!credentials.ok) return credentials.error;

  const auth = createAuthModule(await createServerSupabase());
  const result = await auth.signIn(credentials.data);
  if (!result.ok) return result.error;
  return redirect(invitation ? invitationPath(invitation) : HOME_PATH);
}

export async function signUpAction(
  invitation: string | null,
  _previous: string | null,
  form: FormData,
): Promise<string | null> {
  const account = parseSignUp(invitation, form);
  if (!account.ok) return account.error;

  const auth = createAuthModule(await createServerSupabase());
  const result = await auth.signUp(account.data);
  if (!result.ok) return result.error;
  return redirect(HOME_PATH);
}

export async function signOutAction(): Promise<void> {
  await createAuthModule(await createServerSupabase()).signOut();
  redirect(LOGIN_PATH);
}
