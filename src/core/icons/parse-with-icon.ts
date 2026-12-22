import type { z } from "zod";

import { parseWith } from "@/core/lib/forms/parse-form";
import { ok, type Result } from "@/core/lib/result";

import type { IconChange } from "./icon";
import { parseIconChange } from "./parse-icon-change";

/** Lee los datos de algo que lleva ícono, junto con el cambio de ese ícono. */
export async function parseWithIcon<T extends object>(
  schema: z.ZodType<T>,
  values: unknown,
  form: FormData,
): Promise<Result<T & { icon: IconChange }>> {
  const fields = parseWith(schema, values);
  if (!fields.ok) return fields;
  const icon = await parseIconChange(form);
  return icon.ok ? ok({ ...fields.data, icon: icon.data }) : icon;
}
