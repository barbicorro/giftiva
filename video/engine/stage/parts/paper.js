let copies = 0;

/**
 * El papel de regalo de un color. Cada copia lleva su propio `id`, porque un
 * dibujo que se repite desaparece si la primera copia está escondida.
 */
export function wrap({ themes }, theme) {
  const copy = copies++;
  return themes[theme].wrapping.replaceAll(
    /papel-[\w.-]+/g,
    (id) => `${id}-${copy}`,
  );
}
