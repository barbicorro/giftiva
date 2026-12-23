import { z } from "zod";

import type { Result } from "@/core/result";
import { optionalText, parseWith, textField } from "@/core/validation";

import { ABOUT_MAX_LENGTH } from "../../domain/user.entity";

const aboutSchema = z.object({
  about: optionalText(
    ABOUT_MAX_LENGTH,
    `El texto puede tener hasta ${ABOUT_MAX_LENGTH} letras.`,
  ),
});

export const parseAbout = (form: FormData): Result<{ about: string | null }> =>
  parseWith(aboutSchema, { about: textField(form, "about") });
