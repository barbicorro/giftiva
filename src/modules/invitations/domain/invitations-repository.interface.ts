import type { Result } from "@/core/result";

export type Invitation = { inviterId: string; inviterName: string };

export interface InvitationsRepository {
  /** Devuelve el código. La base guarda solo su huella. */
  create(): Promise<Result<string>>;
  /** Null si no existe, venció o ya se usó. */
  find(code: string): Promise<Invitation | null>;
  /** Devuelve quién invitó, o null si la invitación no sirve. */
  accept(code: string): Promise<Result<string | null>>;
}
