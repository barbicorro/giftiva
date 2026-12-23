import type { SupabaseClient } from "@supabase/supabase-js";

import { fail, ok } from "@/core/result";
import { readRows } from "@/core/supabase/rows";

import type { InvitationsRepository } from "../domain/invitations-repository.interface";

const CREATE_FAILED = "No se pudo crear el link. Probá de nuevo.";
const ACCEPT_FAILED = "No se pudo aceptar la invitación. Probá de nuevo.";

type InvitationRow = { inviter_id: string; inviter_name: string };

export function createInvitationsRepository(
  db: SupabaseClient,
): InvitationsRepository {
  return {
    async create() {
      const { data, error } = await db.rpc("create_invitation");
      if (!error && typeof data === "string") return ok(data);
      console.error("No se pudo crear la invitación:", error?.message);
      return fail(CREATE_FAILED);
    },

    async find(code) {
      const [row] = await readRows<InvitationRow>(
        db.rpc("find_invitation", { code }),
      );
      return row
        ? { inviterId: row.inviter_id, inviterName: row.inviter_name }
        : null;
    },

    async accept(code) {
      const { data, error } = await db.rpc("accept_invitation", { code });
      if (!error) return ok(typeof data === "string" ? data : null);
      console.error("No se pudo aceptar la invitación:", error.message);
      return fail(ACCEPT_FAILED);
    },
  };
}
