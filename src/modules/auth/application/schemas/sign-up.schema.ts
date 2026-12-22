import { z } from "zod";

import { parseWith, textField } from "@/core/lib/forms/parse-form";
import { personName } from "@/core/lib/forms/person-name";
import type { Result } from "@/core/lib/result";

import type { NewAccount } from "../../domain/auth-gateway.interface";

export const PASSWORD_MIN_LENGTH = 8;

const signUpSchema = z.object({
  name: personName,
  email: z.string().trim().pipe(z.email("Revisá el email.")),
  password: z
    .string()
    .min(
      PASSWORD_MIN_LENGTH,
      `La contraseña necesita al menos ${PASSWORD_MIN_LENGTH} letras o números.`,
    ),
  invitation: z.string(),
});

export const parseSignUp = (
  invitation: string,
  form: FormData,
): Result<NewAccount> =>
  parseWith(signUpSchema, {
    name: textField(form, "name"),
    email: textField(form, "email"),
    password: textField(form, "password"),
    invitation,
  });
