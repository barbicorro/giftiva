import { expect, test, vi } from "vitest";

import { fail, ok } from "@/core/result";

import type { InvitationsRepository } from "../../domain/invitations-repository.interface";
import { INVALID_INVITATION } from "../schemas/invitation-code.schema";
import { acceptInvitation } from "./accept-invitation.command";

const CODE = "a".repeat(64);

const setup = (
  answer: Awaited<ReturnType<InvitationsRepository["accept"]>>,
) => {
  const accept = vi.fn<InvitationsRepository["accept"]>(async () => answer);
  const invitations: InvitationsRepository = {
    accept,
    create: vi.fn<InvitationsRepository["create"]>(),
    find: vi.fn<InvitationsRepository["find"]>(),
  };
  return {
    accept,
    run: (code: string) => acceptInvitation({ invitations }, code),
  };
};

test("devuelve quién invitó", async () => {
  expect(await setup(ok("ana")).run(CODE)).toEqual(ok("ana"));
});

test("avisa si la invitación ya no sirve", async () => {
  expect(await setup(ok(null)).run(CODE)).toEqual(fail(INVALID_INVITATION));
});

test("si la base falla, muestra ese error", async () => {
  expect(await setup(fail("Falló")).run(CODE)).toEqual(fail("Falló"));
});

test("un código mal escrito no llega a la base", async () => {
  const { accept, run } = setup(ok("ana"));
  expect(await run("../login")).toEqual(fail(INVALID_INVITATION));
  expect(accept).not.toHaveBeenCalled();
});
