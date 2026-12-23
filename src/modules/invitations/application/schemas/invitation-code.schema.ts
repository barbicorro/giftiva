import { z } from "zod";

import type { Result } from "@/core/result";
import { parseWith } from "@/core/validation";

export const INVALID_INVITATION =
  "Esta invitación ya no sirve. Pedí un link nuevo.";

const invitationCode = z
  .string(INVALID_INVITATION)
  .regex(/^[0-9a-f]{64}$/, INVALID_INVITATION);

export const parseInvitationCode = (code: unknown): Result<string> =>
  parseWith(invitationCode, code);
