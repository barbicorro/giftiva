import { requiredText } from "@/core/forms/parse-form";

export const PERSON_NAME_MAX_LENGTH = 60;

/** El nombre de una persona, al crear la cuenta y al cambiarlo. */
export const personName = requiredText(
  PERSON_NAME_MAX_LENGTH,
  "Escribí tu nombre.",
  `El nombre puede tener hasta ${PERSON_NAME_MAX_LENGTH} letras.`,
);
