/** Para buscar sin importar mayúsculas ni tildes. */
export const normalizeText = (text: string): string =>
  text
    .normalize("NFD")
    .replaceAll(/\p{Diacritic}/gu, "")
    .toLowerCase()
    .trim();
