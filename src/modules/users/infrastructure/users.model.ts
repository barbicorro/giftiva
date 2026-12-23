import {
  type CalendarDate,
  dateInYear,
  LEAP_YEAR,
  type MonthDay,
  monthDayOf,
} from "@/core/calendar/calendar-date";

import type { Sizes } from "../domain/sizes";
import type { ProfileChanges, User } from "../domain/user.entity";

export type UserRow = {
  id: string;
  name: string;
  color: string | null;
  pattern: string | null;
  about: string | null;
  avatar_path: string | null;
  size_top: string | null;
  size_pants: string | null;
  size_shoes: string | null;
  birthday: CalendarDate | null;
};

export const USER_COLUMNS =
  "id, name, color, pattern, about, avatar_path, size_top, size_pants, size_shoes, birthday";

export const toUser = (row: UserRow): User => ({
  id: row.id,
  name: row.name,
  color: row.color,
  pattern: row.pattern,
  about: row.about,
  avatarPath: row.avatar_path,
  sizes: {
    top: row.size_top,
    pants: row.size_pants,
    shoes: row.size_shoes,
  },
  birthday: row.birthday ? monthDayOf(row.birthday) : null,
});

const toSizeColumns = (sizes: Sizes) => ({
  size_top: sizes.top,
  size_pants: sizes.pants,
  size_shoes: sizes.shoes,
});

/** La base guarda una fecha entera, y ese año es el único que acepta. */
const toBirthdayColumn = (birthday: MonthDay | null) => ({
  birthday: birthday && dateInYear(birthday, LEAP_YEAR),
});

export function toUserRow(changes: ProfileChanges): Partial<UserRow> {
  const { name, color, pattern, about, avatarPath, sizes, birthday } = changes;

  return {
    ...(name !== undefined && { name }),
    ...(color !== undefined && { color }),
    ...(pattern !== undefined && { pattern }),
    ...(about !== undefined && { about }),
    ...(avatarPath !== undefined && { avatar_path: avatarPath }),
    ...(sizes !== undefined && toSizeColumns(sizes)),
    ...(birthday !== undefined && toBirthdayColumn(birthday)),
  };
}
