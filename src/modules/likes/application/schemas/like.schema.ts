import { z } from "zod";

import { parseWithIcon } from "@/core/icons/parse-with-icon";
import { requiredText, textField } from "@/core/lib/forms/parse-form";

export const LIKE_MAX_LENGTH = 60;

const likeSchema = z.object({
  label: requiredText(
    LIKE_MAX_LENGTH,
    "Escribí un gusto.",
    `El gusto puede tener hasta ${LIKE_MAX_LENGTH} letras.`,
  ),
});

export const parseLike = (form: FormData) =>
  parseWithIcon(likeSchema, { label: textField(form, "label") }, form);
