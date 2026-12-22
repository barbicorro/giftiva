import { z } from "zod";

import {
  optionalText,
  parseWith,
  textField,
} from "@/core/lib/forms/parse-form";
import type { Result } from "@/core/lib/result";

export const ABOUT_MAX_LENGTH = 1000;

const aboutSchema = z.object({
  about: optionalText(
    ABOUT_MAX_LENGTH,
    `El texto puede tener hasta ${ABOUT_MAX_LENGTH} letras.`,
  ),
});

export const parseAbout = (form: FormData): Result<{ about: string | null }> =>
  parseWith(aboutSchema, { about: textField(form, "about") });
