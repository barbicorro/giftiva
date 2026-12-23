"use server";

import { redirect } from "next/navigation";

import type { Result } from "@/core/result";
import { withSession } from "@/core/supabase/with-session";
import { personPath } from "@/modules/users";

import { createInvitationsModule } from "../../invitations.module";

export async function createInvitationAction(): Promise<Result<string>> {
  return withSession(
    ({ db }) => createInvitationsModule(db).createInvitation(),
    { refreshes: false },
  );
}

export async function acceptInvitationAction(
  code: string,
): Promise<string | null> {
  const inviter = await withSession(({ db }) =>
    createInvitationsModule(db).acceptInvitation(code),
  );
  return inviter.ok ? redirect(personPath(inviter.data)) : inviter.error;
}
