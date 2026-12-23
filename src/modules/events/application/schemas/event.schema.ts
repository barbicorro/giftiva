import { z } from "zod";

import type { Result } from "@/core/result";
import {
  optionalText,
  parseWith,
  requiredText,
  textField,
} from "@/core/validation";

import type { EventInput } from "../../domain/event.entity";

export const EVENT_NAME_MAX_LENGTH = 60;
export const EVENT_DESCRIPTION_MAX_LENGTH = 200;
export const EVENT_DATE_MIN = "2000-01-01";
export const EVENT_DATE_MAX = "2100-12-31";
const GUESTS_MAX = 100;
const BAD_DATE = "Elegí una fecha válida.";
const BAD_GUEST = "Elegí a los participantes de la lista.";

const eventSchema = z
  .object({
    name: requiredText(
      EVENT_NAME_MAX_LENGTH,
      "Escribí un nombre.",
      `El nombre puede tener hasta ${EVENT_NAME_MAX_LENGTH} letras.`,
    ),
    description: optionalText(
      EVENT_DESCRIPTION_MAX_LENGTH,
      `La descripción puede tener hasta ${EVENT_DESCRIPTION_MAX_LENGTH} letras.`,
    ),
    date: z.iso
      .date(BAD_DATE)
      .refine(
        (date) => date >= EVENT_DATE_MIN && date <= EVENT_DATE_MAX,
        BAD_DATE,
      ),
    is_yearly: z.boolean(),
    guest_ids: z
      .array(z.guid(BAD_GUEST))
      .transform((ids) => [...new Set(ids)])
      .refine(
        (ids) => ids.length <= GUESTS_MAX,
        `Pueden participar hasta ${GUESTS_MAX} personas.`,
      ),
  })
  .transform(({ is_yearly, guest_ids, ...event }) => ({
    ...event,
    isYearly: is_yearly,
    guestIds: guest_ids,
  }));

export const parseEvent = (form: FormData): Result<EventInput> =>
  parseWith<EventInput>(eventSchema, {
    name: textField(form, "name"),
    description: textField(form, "description"),
    date: textField(form, "date"),
    is_yearly: form.has("is_yearly"),
    guest_ids: form.getAll("guest_ids"),
  });
