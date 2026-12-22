import type { Result } from "@/core/lib/result";

import type { ImageStore } from "./image-store.interface";

type Deletion = {
  findCurrent: () => Promise<string | null>;
  remove: () => Promise<Result<null>>;
};

/** Borra una fila y después su imagen, solo si la fila se pudo borrar. */
export async function deleteWithImage(
  images: ImageStore,
  { findCurrent, remove }: Deletion,
): Promise<Result<null>> {
  const path = await findCurrent();
  const deleted = await remove();
  if (deleted.ok && path) await images.remove(path);
  return deleted;
}
