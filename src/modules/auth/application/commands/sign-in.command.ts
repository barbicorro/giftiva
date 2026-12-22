import type { Result } from "@/core/result";

import type {
  AuthGateway,
  Credentials,
} from "../../domain/auth-gateway.interface";

type Deps = { auth: AuthGateway };

export const signIn = (
  { auth }: Deps,
  credentials: Credentials,
): Promise<Result<null>> => auth.signIn(credentials);
