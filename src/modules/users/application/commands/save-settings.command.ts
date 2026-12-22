import type { ImageChange } from "@/core/images/image";
import type { ImageStore } from "@/core/images/image-store.interface";
import { saveWithImage } from "@/core/images/save-with-image";
import type { Result } from "@/core/lib/result";

import type { UsersRepository } from "../../domain/users-repository.interface";
import type { SettingsInput } from "../schemas/settings.schema";

type Deps = { users: UsersRepository; images: ImageStore };

export type SaveSettingsInput = SettingsInput & {
  userId: string;
  avatar: ImageChange;
};

export function saveSettings(
  { users, images }: Deps,
  { userId, avatar, name, color, sizes }: SaveSettingsInput,
): Promise<Result<null>> {
  return saveWithImage(
    images,
    {
      ownerId: userId,
      change: avatar,
      findCurrent: () => users.findAvatarPath(userId),
    },
    (avatarPath) => users.update(userId, { name, color, sizes, avatarPath }),
  );
}
