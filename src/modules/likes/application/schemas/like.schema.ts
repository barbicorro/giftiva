import { z } from "zod";

import { ok, type Result } from "@/core/result";
import { parseWith, requiredText, textField } from "@/core/validation";

import type { IconChange } from "../../domain/icon-change";
import { LIKE_MAX_LENGTH } from "../../domain/like.entity";
import { parseIconChange } from "./icon-change.schema";

const likeSchema = z.object({
  label: requiredText(
    LIKE_MAX_LENGTH,
    "Escribí qué te gusta.",
    `Puede tener hasta ${LIKE_MAX_LENGTH} letras.`,
  ),
});

type LikeFormData = z.infer<typeof likeSchema> & { icon: IconChange };

export async function parseLike(form: FormData): Promise<Result<LikeFormData>> {
  const like = parseWith(likeSchema, { label: textField(form, "label") });
  if (!like.ok) return like;
  const icon = await parseIconChange(form);
  return icon.ok ? ok({ ...like.data, icon: icon.data }) : icon;
}
