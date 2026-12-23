import type { Result } from "@/core/result";

import type { ProfileChanges, User } from "./user.entity";

export interface UsersRepository {
  /** Quien mira y sus amigos. */
  findAll(): Promise<User[]>;
  /** Los ids de quienes son amigos de esa persona y de quien mira. */
  findCommonFriendIds(personId: string): Promise<string[]>;
  findAvatarPath(id: string): Promise<string | null>;
  update(id: string, changes: ProfileChanges): Promise<Result<null>>;
  removeFriend(friendId: string): Promise<Result<null>>;
}
