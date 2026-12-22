import type { Result } from "@/core/lib/result";

import type {
  AuthGateway,
  NewAccount,
} from "../../domain/auth-gateway.interface";

type Deps = { auth: AuthGateway };

export const signUp = (
  { auth }: Deps,
  account: NewAccount,
): Promise<Result<null>> => auth.signUp(account);
