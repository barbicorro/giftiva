import { z } from "zod";

import type { Result } from "@/core/result";
import { parseWith, textField } from "@/core/validation";

import type { Credentials } from "../../domain/auth-gateway.interface";

const signInSchema = z.object({
  email: z.string().trim(),
  password: z.string(),
});

export const parseSignIn = (form: FormData): Result<Credentials> =>
  parseWith(signInSchema, {
    email: textField(form, "email"),
    password: textField(form, "password"),
  });
