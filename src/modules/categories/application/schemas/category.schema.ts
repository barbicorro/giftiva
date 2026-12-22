import { z } from "zod";

import { parseWithIcon } from "@/core/icons/parse-with-icon";
import { requiredText, textField } from "@/core/lib/forms/parse-form";

export const CATEGORY_MAX_LENGTH = 40;

const categorySchema = z.object({
  name: requiredText(
    CATEGORY_MAX_LENGTH,
    "Escribí un nombre.",
    `El nombre puede tener hasta ${CATEGORY_MAX_LENGTH} letras.`,
  ),
});

export const parseCategory = (form: FormData) =>
  parseWithIcon(categorySchema, { name: textField(form, "name") }, form);
