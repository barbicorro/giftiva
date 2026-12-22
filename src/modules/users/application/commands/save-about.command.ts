import type { Result } from "@/core/lib/result";

import type { UsersRepository } from "../../domain/users-repository.interface";

type Deps = { users: UsersRepository };

export type SaveAboutInput = { userId: string; about: string | null };

export const saveAbout = (
  { users }: Deps,
  { userId, about }: SaveAboutInput,
): Promise<Result<null>> => users.update(userId, { about });
