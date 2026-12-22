import { z } from "zod";

import type { SizeField } from "./sizes";
import { THEMES } from "./theme";

export type Result<T> = { ok: true; data: T } | { ok: false; error: string };

export type GiftInput = {
  name: string;
  url: string | null;
  reason: string | null;
};

export type SettingsInput = { color: string } & Record<SizeField, string | null>;

const BAD_LINK = "El link no es válido.";

/** Completa `https://` si falta y rechaza todo lo que no sea un link web. */
function normaliseUrl(value: string): string | null {
  const hasWebScheme = /^https?:\/\//i.test(value);
  // "javascript:" o "mailto:" son otro tipo de link. "tienda.com:8080" no.
  if (!hasWebScheme && /^[a-z][a-z0-9+.-]*:(?!\d)/i.test(value)) return null;

  try {
    const url = new URL(hasWebScheme ? value : `https://${value}`);
    return url.hostname.includes(".") ? url.href : null;
  } catch {
    return null;
  }
}

const optionalText = (max: number, message: string) =>
  z
    .string()
    .trim()
    // El navegador manda cada salto de línea como dos caracteres.
    .transform((value) => value.replaceAll("\r\n", "\n"))
    .refine((value) => value.length <= max, message)
    .transform((value) => value || null);

const giftSchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, "Escribí un nombre.")
    .max(120, "El nombre puede tener hasta 120 letras."),
  url: z
    .string()
    .trim()
    .transform((value, context) => {
      if (!value) return null;
      const url = normaliseUrl(value);
      if (!url) {
        context.addIssue({ code: "custom", message: BAD_LINK });
        return z.NEVER;
      }
      if (url.length > 2000) {
        context.addIssue({ code: "custom", message: "El link es muy largo." });
        return z.NEVER;
      }
      return url;
    }),
  reason: optionalText(500, "El motivo puede tener hasta 500 letras."),
});

const likeSchema = z.object({
  label: z
    .string()
    .trim()
    .min(1, "Escribí un gusto.")
    .max(60, "El gusto puede tener hasta 60 letras."),
});

const aboutSchema = z.object({
  about: optionalText(1000, "El texto puede tener hasta 1000 letras."),
});

const size = optionalText(20, "Cada talle puede tener hasta 20 letras.");

const settingsSchema = z.object({
  color: z
    .string()
    .refine(
      (value) => THEMES.some((theme) => theme.id === value),
      "Elegí un color de la lista.",
    ),
  size_top: size,
  size_pants: size,
  size_shoes: size,
  size_ring: size,
});

function parse<T>(schema: z.ZodType<T>, values: unknown): Result<T> {
  const parsed = schema.safeParse(values);
  return parsed.success
    ? { ok: true, data: parsed.data }
    : { ok: false, error: parsed.error.issues[0].message };
}

const text = (form: FormData, field: string) => String(form.get(field) ?? "");

export function parseGift(form: FormData): Result<GiftInput> {
  return parse(giftSchema, {
    name: text(form, "name"),
    url: text(form, "url"),
    reason: text(form, "reason"),
  });
}

export function parseLike(form: FormData): Result<{ label: string }> {
  return parse(likeSchema, { label: text(form, "label") });
}

export function parseAbout(form: FormData): Result<{ about: string | null }> {
  return parse(aboutSchema, { about: text(form, "about") });
}

export function parseSettings(form: FormData): Result<SettingsInput> {
  return parse(settingsSchema, {
    color: text(form, "color"),
    size_top: text(form, "size_top"),
    size_pants: text(form, "size_pants"),
    size_shoes: text(form, "size_shoes"),
    size_ring: text(form, "size_ring"),
  });
}
