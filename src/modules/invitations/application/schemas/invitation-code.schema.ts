import { z } from "zod";

import type { Result } from "@/core/result";
import { parseWith } from "@/core/validation";

import { INVALID_INVITATION } from "../../domain/invalid-invitation";

const invitationCode = z
  .string(INVALID_INVITATION)
  .regex(/^[0-9a-f]{64}$/, INVALID_INVITATION);

export const parseInvitationCode = (code: unknown): Result<string> =>
  parseWith(invitationCode, code);
