import type { SupabaseClient } from "@supabase/supabase-js";

import { createImageStore } from "@/core/images/supabase-image-store";

import {
  saveAbout,
  type SaveAboutInput,
} from "./application/commands/save-about.command";
import {
  saveSettings,
  type SaveSettingsInput,
} from "./application/commands/save-settings.command";
import { listUsers } from "./application/queries/list-users.query";
import { createUsersRepository } from "./infrastructure/users.repository";

export function createUsersModule(db: SupabaseClient) {
  const users = createUsersRepository(db);
  const images = createImageStore(db);

  return {
    listUsers: () => listUsers({ users }),
    saveAbout: (input: SaveAboutInput) => saveAbout({ users }, input),
    saveSettings: (input: SaveSettingsInput) =>
      saveSettings({ users, images }, input),
  };
}
