import { z } from "zod";

import { parseWith, textField } from "@/core/lib/forms/parse-form";
import type { Result } from "@/core/lib/result";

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
