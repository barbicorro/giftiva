"use client";

import { useSuspenseQuery } from "@tanstack/react-query";

import { themeOf } from "@/shared/theme/theme";

import type { User } from "../../domain/user.entity";
import type { ThemedUser } from "../themed-user";
import { usersQueryOptions } from "./users.query-options";

const withTheme = (user: User, position: number): ThemedUser => ({
  ...user,
  theme: themeOf(user, position),
});

const withThemes = (users: User[]) => users.map(withTheme);

export const usePeople = (): ThemedUser[] =>
  useSuspenseQuery({ ...usersQueryOptions(), select: withThemes }).data;
