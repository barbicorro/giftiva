import type { AuthGateway } from "../../domain/auth-gateway.interface";

type Deps = { auth: AuthGateway };

export const signOut = ({ auth }: Deps): Promise<void> => auth.signOut();
