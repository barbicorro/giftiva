import type { Result } from "@/core/result";

import type { UsersRepository } from "../../domain/users-repository.interface";

type Deps = { users: UsersRepository };

export const removeFriend = (
  { users }: Deps,
  friendId: string,
): Promise<Result<null>> => users.removeFriend(friendId);
