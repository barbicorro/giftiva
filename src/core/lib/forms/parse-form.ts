import { z } from "zod";

import { fail, ok, type Result } from "@/core/lib/result";

export function parseWith<T>(schema: z.ZodType<T>, values: unknown): Result<T> {
  const parsed = schema.safeParse(values);
  return parsed.success
    ? ok(parsed.data)
    : fail(parsed.error.issues[0].message);
}

export function textField(form: FormData, field: string): string {
  const value = form.get(field);
  return typeof value === "string" ? value : "";
}

export const requiredText = (max: number, missing: string, tooLong: string) =>
  z.string().trim().min(1, missing).max(max, tooLong);

export const optionalText = (max: number, tooLong: string) =>
  z
    .string()
    .trim()
    // El navegador manda cada salto de línea como dos caracteres.
    .transform((value) => value.replaceAll("\r\n", "\n"))
    .refine((value) => value.length <= max, tooLong)
    .transform((value) => value || null);

const INVALID_ID = "Ese elemento no es válido.";

export const parseId = (id: unknown): Result<string> =>
  parseWith(z.guid(INVALID_ID), id);

/** Null es algo nuevo, que todavía no tiene id. */
export const parseOptionalId = (id: unknown): Result<string | null> =>
  id === null ? ok(null) : parseId(id);
