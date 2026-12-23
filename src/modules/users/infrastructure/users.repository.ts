import type { SupabaseClient } from "@supabase/supabase-js";

import { readRows, writeRow } from "@/core/supabase/rows";

import type { UsersRepository } from "../domain/users-repository.interface";
import { toUser, toUserRow, USER_COLUMNS, type UserRow } from "./users.model";

const TABLE = "people";

export function createUsersRepository(db: SupabaseClient): UsersRepository {
  const table = () => db.from(TABLE);

  return {
    async findAll() {
      const rows = await readRows<UserRow>(
        table()
          .select(USER_COLUMNS)
          .order("created_at")
          // Las cuentas anteriores a la app comparten fecha. Sin desempate, el
          // orden y los colores por defecto podrían cambiar entre visitas.
          .order("id"),
      );
      return rows.map(toUser);
    },

    findCommonFriendIds: (personId) =>
      readRows<string>(db.rpc("common_friends", { person: personId })),

    async findAvatarPath(id) {
      const [row] = await readRows<Pick<UserRow, "avatar_path">>(
        table().select("avatar_path").eq("id", id),
      );
      return row?.avatar_path ?? null;
    },

    update: (id, changes) =>
      writeRow(db, () =>
        table().update(toUserRow(changes)).eq("id", id).select("id"),
      ),

    removeFriend: (friendId) =>
      writeRow(db, () => db.rpc("remove_friend", { friend: friendId })),
  };
}
