import { z } from "zod";

import type { Result } from "@/core/result";
import {
  optionalText,
  parseWith,
  requiredText,
  textField,
} from "@/core/validation";

import { type GiftInput, VISIBILITIES } from "../../domain/gift.entity";

export const GIFT_NAME_MAX_LENGTH = 120;
const URL_MAX = 2000;
export const GIFT_REASON_MAX_LENGTH = 500;
const BAD_LINK = "El link no es válido.";
const LONG_LINK = "El link es muy largo.";
/** Como se escribe acá: el punto separa los miles y la coma, los centavos. */
const PRICE = /^(\d{1,3}(\.\d{3})+|\d+)(,\d{1,2})?$/;
const PRICE_MAX = 9_999_999_999;
const BAD_PRICE = "Escribí el precio así: 45.000 o 1.250,50.";
const BAD_CATEGORY = "Elegí una categoría de la lista.";
const BAD_VISIBILITY = "Elegí quién lo ve.";
const NO_VIEWERS = "Elegí al menos una persona.";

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

const link = z
  .string()
  .trim()
  .transform((value, context) => {
    if (!value) return null;
    const url = normaliseUrl(value);
    if (url && url.length <= URL_MAX) return url;
    context.addIssue({ code: "custom", message: url ? LONG_LINK : BAD_LINK });
    return z.NEVER;
  });

const price = z
  .string()
  .transform((value) => value.replaceAll(/[$\s]/g, ""))
  .transform((value, context) => {
    if (!value) return null;
    const amount = PRICE.test(value)
      ? Number(value.replaceAll(".", "").replace(",", "."))
      : 0;
    if (amount > 0 && amount <= PRICE_MAX) return amount;
    context.addIssue({ code: "custom", message: BAD_PRICE });
    return z.NEVER;
  });

const category = z.union([
  z.literal("").transform(() => null),
  z.guid(BAD_CATEGORY),
]);

const giftSchema = z
  .object({
    name: requiredText(
      GIFT_NAME_MAX_LENGTH,
      "Escribí un nombre.",
      `El nombre puede tener hasta ${GIFT_NAME_MAX_LENGTH} letras.`,
    ),
    url: link,
    reason: optionalText(
      GIFT_REASON_MAX_LENGTH,
      `El motivo puede tener hasta ${GIFT_REASON_MAX_LENGTH} letras.`,
    ),
    price,
    category_id: category,
    visibility: z.enum(VISIBILITIES, BAD_VISIBILITY),
    viewer_ids: z.array(z.guid(NO_VIEWERS)),
    is_surprise: z.boolean(),
  })
  .refine(
    ({ visibility, viewer_ids }) =>
      visibility !== "chosen" || viewer_ids.length > 0,
    NO_VIEWERS,
  )
  .transform(({ category_id, viewer_ids, is_surprise, ...gift }) => ({
    ...gift,
    categoryId: category_id,
    viewerIds: gift.visibility === "chosen" ? viewer_ids : [],
    isSurprise: is_surprise,
  }));

export function parseGift(form: FormData): Result<GiftInput> {
  return parseWith<GiftInput>(giftSchema, {
    name: textField(form, "name"),
    url: textField(form, "url"),
    reason: textField(form, "reason"),
    price: textField(form, "price"),
    category_id: textField(form, "category_id"),
    visibility: textField(form, "visibility"),
    viewer_ids: form.getAll("viewer_ids"),
    is_surprise: form.has("is_surprise"),
  });
}
