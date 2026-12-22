import { queryOptions } from "@tanstack/react-query";

import { fetchJson } from "@/shared/query/fetch-json";
import { queryKeys } from "@/shared/query/query-keys";

import type { User } from "../../domain/user.entity";

export const usersQueryOptions = () =>
  queryOptions({
    queryKey: queryKeys.users(),
    queryFn: () => fetchJson<User[]>("/api/users"),
  });
