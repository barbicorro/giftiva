import type { Result } from "@/core/lib/result";

export type Invitation = { inviterName: string };

export interface InvitationsRepository {
  /** Devuelve el código. La base guarda solo su huella. */
  create(): Promise<Result<string>>;
  /** Null si no existe, venció o ya se usó. */
  find(code: string): Promise<Invitation | null>;
}
