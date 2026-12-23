"use server";

import { parseImageChange } from "@/core/images/parse-image-change";
import type { Result } from "@/core/result";
import { withSession } from "@/core/supabase/with-session";
import { parseId } from "@/core/validation";

import { parseAbout } from "../../application/schemas/about.schema";
import { parseSettings } from "../../application/schemas/settings.schema";
import { createUsersModule } from "../../users.module";

export async function saveAboutAction(form: FormData): Promise<Result<null>> {
  const about = parseAbout(form);
  if (!about.ok) return about;

  return withSession(({ db, userId }) =>
    createUsersModule(db).saveAbout({ ...about.data, userId }),
  );
}

export async function saveSettingsAction(
  form: FormData,
): Promise<Result<null>> {
  const settings = parseSettings(form);
  if (!settings.ok) return settings;
  const avatar = await parseImageChange(form, "avatar");
  if (!avatar.ok) return avatar;

  return withSession(({ db, userId }) =>
    createUsersModule(db).saveSettings({
      ...settings.data,
      userId,
      avatar: avatar.data,
    }),
  );
}

export async function removeFriendAction(id: string): Promise<Result<null>> {
  const friend = parseId(id);
  if (!friend.ok) return friend;

  return withSession(
    ({ db }) => createUsersModule(db).removeFriend(friend.data),
    { refreshes: false },
  );
}
