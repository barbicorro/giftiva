import { z } from "zod";

import type { Result } from "@/core/result";
import { parseWith, textField } from "@/core/validation";
import { personName } from "@/modules/users";

import type { NewAccount } from "../../domain/auth-gateway.interface";
import { PASSWORD_MIN_LENGTH } from "../../domain/password";

const signUpSchema = z.object({
  name: personName,
  email: z.string().trim().pipe(z.email("Revisá el email.")),
  password: z
    .string()
    .min(
      PASSWORD_MIN_LENGTH,
      `La contraseña necesita al menos ${PASSWORD_MIN_LENGTH} letras o números.`,
    ),
  invitation: z.string().nullable(),
});

export const parseSignUp = (
  invitation: string | null,
  form: FormData,
): Result<NewAccount> =>
  parseWith(signUpSchema, {
    name: textField(form, "name"),
    email: textField(form, "email"),
    password: textField(form, "password"),
    invitation,
  });
