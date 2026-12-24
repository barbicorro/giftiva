import type { Db } from "@/core/supabase/client";

import { acceptInvitation } from "./application/commands/accept-invitation.command";
import { createInvitation } from "./application/commands/create-invitation.command";
import { findInvitation } from "./application/queries/find-invitation.query";
import { createInvitationsRepository } from "./infrastructure/invitations.repository";

export { parseInvitationCode } from "./application/schemas/invitation-code.schema";

export function createInvitationsModule(db: Db) {
  const invitations = createInvitationsRepository(db);

  return {
    createInvitation: () => createInvitation({ invitations }),
    findInvitation: (code: string) => findInvitation({ invitations }, code),
    acceptInvitation: (code: string) => acceptInvitation({ invitations }, code),
  };
}
