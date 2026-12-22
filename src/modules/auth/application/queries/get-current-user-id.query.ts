import type { AuthGateway } from "../../domain/auth-gateway.interface";

type Deps = { auth: AuthGateway };

export const getCurrentUserId = ({ auth }: Deps): Promise<string | null> =>
  auth.currentUserId();
