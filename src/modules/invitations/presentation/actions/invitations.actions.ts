"use server";

import type { Result } from "@/core/lib/result";
import { withSession } from "@/core/lib/supabase/with-session";

import { createInvitationsModule } from "../../invitations.module";

export async function createInvitationAction(): Promise<Result<string>> {
  return withSession(({ db }) =>
    createInvitationsModule(db).createInvitation(),
  );
}
