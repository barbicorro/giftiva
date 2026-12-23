import { ok, type Result } from "@/core/result";

import type { ImageChange } from "./image";
import type { ImageStore } from "./image-store.interface";

type ImageUpdate = {
  ownerId: string;
  change: ImageChange;
  findCurrent: () => Promise<string | null>;
};

/** `undefined` deja la imagen como está. `null` la quita. */
type Save = (path: string | null | undefined) => Promise<Result<null>>;

async function store(
  images: ImageStore,
  ownerId: string,
  change: Exclude<ImageChange, { kind: "keep" }>,
): Promise<Result<string | null>> {
  if (change.kind === "remove") return ok(null);
  return change.kind === "copy"
    ? images.copy(ownerId, change.path)
    : images.upload(ownerId, change.image);
}

/**
 * Guarda una fila junto con su imagen. La vieja se borra recién cuando la fila
 * ya no la usa, y la nueva se borra si la fila no se pudo guardar.
 */
export async function saveWithImage(
  images: ImageStore,
  { ownerId, change, findCurrent }: ImageUpdate,
  save: Save,
): Promise<Result<null>> {
  if (change.kind === "keep") return save(undefined);

  const current = await findCurrent();
  const next = await store(images, ownerId, change);
  if (!next.ok) return next;

  const saved = await save(next.data);
  const obsolete = saved.ok ? current : next.data;
  if (obsolete) await images.remove(obsolete);
  return saved;
}
