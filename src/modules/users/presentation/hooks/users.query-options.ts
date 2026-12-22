import { queryOptions } from "@tanstack/react-query";

import { fetchJson } from "@/core/tanstack-query/fetch-json";

import type { User } from "../../domain/user.entity";

export const usersQueryOptions = () =>
  queryOptions({
    queryKey: ["users"],
    queryFn: () => fetchJson<User[]>("/api/users"),
  });
