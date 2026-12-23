import type {
  Invitation,
  InvitationsRepository,
} from "../../domain/invitations-repository.interface";
import { parseInvitationCode } from "../schemas/invitation-code.schema";

type Deps = { invitations: InvitationsRepository };

export async function findInvitation(
  { invitations }: Deps,
  code: string,
): Promise<Invitation | null> {
  const parsed = parseInvitationCode(code);
  return parsed.ok ? invitations.find(parsed.data) : null;
}
