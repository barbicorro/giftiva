import { expect, test, vi } from "vitest";

import type { InvitationsRepository } from "../../domain/invitations-repository.interface";
import { findInvitation } from "./find-invitation.query";

const INVITATION = { inviterId: "ana", inviterName: "Ana" };

const fakes = () => {
  const find = vi.fn<InvitationsRepository["find"]>(async () => INVITATION);
  const invitations: InvitationsRepository = {
    find,
    create: vi.fn<InvitationsRepository["create"]>(),
    accept: vi.fn<InvitationsRepository["accept"]>(),
  };
  return { invitations, find };
};

test("busca un código con la forma correcta", async () => {
  const deps = fakes();
  expect(await findInvitation(deps, "a".repeat(64))).toEqual(INVITATION);
});

test.each(["", "abc", "A".repeat(64), "a".repeat(65)])(
  "no molesta a la base por %j",
  async (code) => {
    const deps = fakes();
    expect(await findInvitation(deps, code)).toBeNull();
    expect(deps.find).not.toHaveBeenCalled();
  },
);
