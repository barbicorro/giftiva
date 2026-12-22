import type { Sizes } from "./sizes";

export type User = {
  id: string;
  name: string;
  /** Null hasta que elige uno: mientras tanto la app le asigna un color. */
  color: string | null;
  about: string | null;
  avatarPath: string | null;
  sizes: Sizes;
};

export type ProfileChanges = Partial<
  Pick<User, "name" | "color" | "about" | "avatarPath" | "sizes">
>;
