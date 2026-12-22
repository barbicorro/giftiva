import { z } from "zod";

import type { IconChange } from "@/core/icons/icon";
import { parseIconChange } from "@/core/icons/parse-icon-change";
import {
  parseWith,
  requiredText,
  textField,
} from "@/core/lib/forms/parse-form";
import { ok, type Result } from "@/core/lib/result";

export const LIKE_MAX_LENGTH = 60;

const likeSchema = z.object({
  label: requiredText(
    LIKE_MAX_LENGTH,
    "Escribí un gusto.",
    `El gusto puede tener hasta ${LIKE_MAX_LENGTH} letras.`,
  ),
});

type LikeFormData = z.infer<typeof likeSchema> & { icon: IconChange };

export async function parseLike(form: FormData): Promise<Result<LikeFormData>> {
  const like = parseWith(likeSchema, { label: textField(form, "label") });
  if (!like.ok) return like;
  const icon = await parseIconChange(form);
  return icon.ok ? ok({ ...like.data, icon: icon.data }) : icon;
}
