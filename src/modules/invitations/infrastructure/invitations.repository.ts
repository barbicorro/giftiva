import type { SupabaseClient } from "@supabase/supabase-js";

import { fail, ok } from "@/core/lib/result";
import { readRows } from "@/core/lib/supabase/query";

import type { InvitationsRepository } from "../domain/invitations-repository.interface";

const FAILED = "No se pudo crear el link. Probá de nuevo.";

export function createInvitationsRepository(
  db: SupabaseClient,
): InvitationsRepository {
  return {
    async create() {
      const { data, error } = await db.rpc("create_invitation");
      if (!error && typeof data === "string") return ok(data);
      console.error("No se pudo crear la invitación:", error?.message);
      return fail(FAILED);
    },

    async find(code) {
      const [row] = await readRows<{ inviter_name: string }>(
        db.rpc("find_invitation", { code }),
      );
      return row ? { inviterName: row.inviter_name } : null;
    },
  };
}
