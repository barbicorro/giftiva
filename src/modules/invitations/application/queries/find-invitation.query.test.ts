import { expect, test, vi } from "vitest";

import { ok } from "@/core/lib/result";

import type { InvitationsRepository } from "../../domain/invitations-repository.interface";
import { findInvitation } from "./find-invitation.query";

const fakes = () => {
  const find = vi.fn<InvitationsRepository["find"]>(async () => ({
    inviterName: "Ana",
  }));
  return { invitations: { find, create: async () => ok("code") }, find };
};

test("busca un código con la forma correcta", async () => {
  const deps = fakes();
  expect(await findInvitation(deps, "a".repeat(64))).toEqual({
    inviterName: "Ana",
  });
});

test.each(["", "abc", "A".repeat(64), "a".repeat(65)])(
  "no molesta a la base por %j",
  async (code) => {
    const deps = fakes();
    expect(await findInvitation(deps, code)).toBeNull();
    expect(deps.find).not.toHaveBeenCalled();
  },
);
