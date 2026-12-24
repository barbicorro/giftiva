import { requiredText } from "@/core/validation";

import { PERSON_NAME_MAX_LENGTH } from "../../domain/user.entity";

/** El nombre de una persona, al crear la cuenta y al cambiarlo. */
export const personName = requiredText(
  PERSON_NAME_MAX_LENGTH,
  "Escribí tu nombre.",
  `El nombre puede tener hasta ${PERSON_NAME_MAX_LENGTH} letras.`,
);
