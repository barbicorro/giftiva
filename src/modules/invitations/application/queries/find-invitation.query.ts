import type {
  Invitation,
  InvitationsRepository,
} from "../../domain/invitations-repository.interface";

type Deps = { invitations: InvitationsRepository };

const CODE = /^[0-9a-f]{64}$/;

export async function findInvitation(
  { invitations }: Deps,
  code: string,
): Promise<Invitation | null> {
  return CODE.test(code) ? invitations.find(code) : null;
}
