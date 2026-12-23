import type { UsersRepository } from "../../domain/users-repository.interface";

type Deps = { users: UsersRepository };

export const listCommonFriendIds = (
  { users }: Deps,
  personId: string,
): Promise<string[]> => users.findCommonFriendIds(personId);
