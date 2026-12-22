"use server";

import type { Result } from "@/core/result";
import { withSession } from "@/core/supabase/with-session";

import { createInvitationsModule } from "../../invitations.module";

export async function createInvitationAction(): Promise<Result<string>> {
  return withSession(({ db }) =>
    createInvitationsModule(db).createInvitation(),
  );
}
