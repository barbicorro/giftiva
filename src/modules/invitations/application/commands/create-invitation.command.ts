import type { Result } from "@/core/lib/result";

import type { InvitationsRepository } from "../../domain/invitations-repository.interface";

type Deps = { invitations: InvitationsRepository };

export const createInvitation = ({
  invitations,
}: Deps): Promise<Result<string>> => invitations.create();
