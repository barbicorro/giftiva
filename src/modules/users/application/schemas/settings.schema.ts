import { z } from "zod";

import type { MonthDay } from "@/core/calendar/calendar-date";
import type { Result } from "@/core/result";
import { optionalText, parseWith, textField } from "@/core/validation";
import { PATTERNS } from "@/shared/theme/patterns";
import { THEMES } from "@/shared/theme/theme";

import type { Sizes } from "../../domain/sizes";
import { SIZE_MAX_LENGTH } from "../../domain/user.entity";
import { birthday } from "./birthday.schema";
import { personName } from "./person-name.schema";

export type SettingsInput = {
  name: string;
  color: string;
  /** Null si sigue con el que viene con su color. */
  pattern: string | null;
  sizes: Sizes;
  birthday: MonthDay | null;
};

const size = optionalText(
  SIZE_MAX_LENGTH,
  `Cada talle puede tener hasta ${SIZE_MAX_LENGTH} letras.`,
);

const settingsSchema = z
  .object({
    name: personName,
    color: z
      .string()
      .refine(
        (value) => THEMES.some((theme) => theme.id === value),
        "Elegí un color de la lista.",
      ),
    pattern: z.preprocess(
      (value) => (value === "" ? null : value),
      z
        .enum(
          PATTERNS.map(({ id }) => id),
          "Elegí un patrón de la lista.",
        )
        .nullable(),
    ),
    size_top: size,
    size_pants: size,
    size_shoes: size,
    birthday,
  })
  .transform(
    ({ size_top, size_pants, size_shoes, ...profile }): SettingsInput => ({
      ...profile,
      sizes: {
        top: size_top,
        pants: size_pants,
        shoes: size_shoes,
      },
    }),
  );

export const parseSettings = (form: FormData): Result<SettingsInput> =>
  parseWith(settingsSchema, {
    name: textField(form, "name"),
    color: textField(form, "color"),
    pattern: textField(form, "pattern"),
    size_top: textField(form, "size_top"),
    size_pants: textField(form, "size_pants"),
    size_shoes: textField(form, "size_shoes"),
    birthday: {
      day: textField(form, "birthday_day"),
      month: textField(form, "birthday_month"),
    },
  });
