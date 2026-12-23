import type { SupabaseClient } from "@supabase/supabase-js";

import { createImageStore } from "@/core/images/supabase-image-store";

import { removeFriend } from "./application/commands/remove-friend.command";
import {
  saveAbout,
  type SaveAboutInput,
} from "./application/commands/save-about.command";
import {
  saveSettings,
  type SaveSettingsInput,
} from "./application/commands/save-settings.command";
import { listCommonFriendIds } from "./application/queries/list-common-friend-ids.query";
import { listUsers } from "./application/queries/list-users.query";
import { createUsersRepository } from "./infrastructure/users.repository";

export function createUsersModule(db: SupabaseClient) {
  const users = createUsersRepository(db);
  const images = createImageStore(db);

  return {
    listUsers: () => listUsers({ users }),
    listCommonFriendIds: (personId: string) =>
      listCommonFriendIds({ users }, personId),
    removeFriend: (friendId: string) => removeFriend({ users }, friendId),
    saveAbout: (input: SaveAboutInput) => saveAbout({ users }, input),
    saveSettings: (input: SaveSettingsInput) =>
      saveSettings({ users, images }, input),
  };
}
