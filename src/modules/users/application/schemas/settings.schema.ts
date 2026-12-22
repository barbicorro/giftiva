import { z } from "zod";

import {
  optionalText,
  parseWith,
  textField,
} from "@/core/lib/forms/parse-form";
import { personName } from "@/core/lib/forms/person-name";
import type { Result } from "@/core/lib/result";
import { THEMES } from "@/shared/theme/theme";

import type { Sizes } from "../../domain/sizes";

export const SIZE_MAX_LENGTH = 20;

export type SettingsInput = { name: string; color: string; sizes: Sizes };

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
    size_top: size,
    size_pants: size,
    size_shoes: size,
  })
  .transform(
    ({ name, color, size_top, size_pants, size_shoes }): SettingsInput => ({
      name,
      color,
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
    size_top: textField(form, "size_top"),
    size_pants: textField(form, "size_pants"),
    size_shoes: textField(form, "size_shoes"),
  });
