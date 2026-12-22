import { queryOptions } from "@tanstack/react-query";

import { fetchJson } from "@/core/lib/api/fetch-json";
import { queryKeys } from "@/core/lib/api/query-keys";

import type { User } from "../../domain/user.entity";

export const usersQueryOptions = () =>
  queryOptions({
    queryKey: queryKeys.users(),
    queryFn: () => fetchJson<User[]>("/api/users"),
  });
