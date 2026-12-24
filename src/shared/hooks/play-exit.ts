/**
 * Espera a que termine la animación de salida de un diálogo, si tiene una.
 * Devuelve falso si ya se estaba yendo.
 */
export async function playExit(dialog: HTMLDialogElement): Promise<boolean> {
  if ("closing" in dialog.dataset) return false;
  dialog.dataset.closing = "";
  await Promise.allSettled(
    dialog.getAnimations().map(({ finished }) => finished),
  );
  return true;
}
