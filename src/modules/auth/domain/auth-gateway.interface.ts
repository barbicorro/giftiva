import type { Result } from "@/core/lib/result";

export type Credentials = { email: string; password: string };

export type NewAccount = Credentials & { name: string; invitation: string };

export interface AuthGateway {
  currentUserId(): Promise<string | null>;
  signIn(credentials: Credentials): Promise<Result<null>>;
  /** Crea la cuenta y deja la sesión abierta. */
  signUp(account: NewAccount): Promise<Result<null>>;
  signOut(): Promise<void>;
}
