import type { Result } from "@/core/result";

import type { ProfileChanges, User } from "./user.entity";

export interface UsersRepository {
  findAll(): Promise<User[]>;
  findAvatarPath(id: string): Promise<string | null>;
  update(id: string, changes: ProfileChanges): Promise<Result<null>>;
}
