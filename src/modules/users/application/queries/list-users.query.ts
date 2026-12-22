import type { User } from "../../domain/user.entity";
import type { UsersRepository } from "../../domain/users-repository.interface";

type Deps = { users: UsersRepository };

export const listUsers = ({ users }: Deps): Promise<User[]> => users.findAll();
