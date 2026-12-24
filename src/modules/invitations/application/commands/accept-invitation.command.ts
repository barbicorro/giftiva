import { fail, ok, type Result } from "@/core/result";

import { INVALID_INVITATION } from "../../domain/invalid-invitation";
import type { InvitationsRepository } from "../../domain/invitations-repository.interface";
import { parseInvitationCode } from "../schemas/invitation-code.schema";

type Deps = { invitations: InvitationsRepository };

/** Devuelve el id de quien invitó. */
export async function acceptInvitation(
  { invitations }: Deps,
  code: string,
): Promise<Result<string>> {
  const parsed = parseInvitationCode(code);
  if (!parsed.ok) return parsed;
  const accepted = await invitations.accept(parsed.data);
  if (!accepted.ok) return accepted;
  return accepted.data ? ok(accepted.data) : fail(INVALID_INVITATION);
}
