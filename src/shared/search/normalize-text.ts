export const SEARCH_MAX_LENGTH = 200;

/**
 * Para buscar sin importar mayúsculas ni tildes. Tiene que dar lo mismo que
 * `normalize_text()` en la base.
 */
export const normalizeText = (text: string): string =>
  text
    .normalize("NFD")
    .replaceAll(/[\u0300-\u036F]/g, "")
    .toLowerCase()
    .trim();
