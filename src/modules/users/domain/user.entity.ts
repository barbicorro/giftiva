import type { MonthDay } from "@/core/calendar/calendar-date";

import type { Sizes } from "./sizes";

export type User = {
  id: string;
  name: string;
  /** Null hasta que elige uno: mientras tanto la app le asigna un color. */
  color: string | null;
  /** Null hasta que elige uno: mientras tanto usa el que viene con su color. */
  pattern: string | null;
  about: string | null;
  avatarPath: string | null;
  sizes: Sizes;
  birthday: MonthDay | null;
};

export type ProfileChanges = Partial<Omit<User, "id">>;

/** Los mismos topes que tiene la base. */
export const ABOUT_MAX_LENGTH = 1000;
export const PERSON_NAME_MAX_LENGTH = 60;
export const SIZE_MAX_LENGTH = 20;
