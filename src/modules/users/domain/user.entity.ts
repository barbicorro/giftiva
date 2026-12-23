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
};

export type ProfileChanges = Partial<
  Pick<User, "name" | "color" | "pattern" | "about" | "avatarPath" | "sizes">
>;
