import type { Sizes } from "../domain/sizes";
import type { ProfileChanges, User } from "../domain/user.entity";

export type UserRow = {
  id: string;
  name: string;
  color: string | null;
  about: string | null;
  avatar_path: string | null;
  size_top: string | null;
  size_pants: string | null;
  size_shoes: string | null;
};

export const USER_COLUMNS =
  "id, name, color, about, avatar_path, size_top, size_pants, size_shoes";

export const toUser = (row: UserRow): User => ({
  id: row.id,
  name: row.name,
  color: row.color,
  about: row.about,
  avatarPath: row.avatar_path,
  sizes: {
    top: row.size_top,
    pants: row.size_pants,
    shoes: row.size_shoes,
  },
});

const toSizeColumns = (sizes: Sizes) => ({
  size_top: sizes.top,
  size_pants: sizes.pants,
  size_shoes: sizes.shoes,
});

export function toUserRow(changes: ProfileChanges): Partial<UserRow> {
  const { name, color, about, avatarPath, sizes } = changes;

  return {
    ...(name !== undefined && { name }),
    ...(color !== undefined && { color }),
    ...(about !== undefined && { about }),
    ...(avatarPath !== undefined && { avatar_path: avatarPath }),
    ...(sizes !== undefined && toSizeColumns(sizes)),
  };
}
