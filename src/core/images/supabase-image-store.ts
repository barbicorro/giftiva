import type { SupabaseClient } from "@supabase/supabase-js";

import { fail, ok, type Result } from "@/core/result";
import { getUserId } from "@/core/supabase/get-user-id";
import { EXPIRED } from "@/core/supabase/rows";

import { IMAGE_TYPES, type ImageFile } from "./image";
import type { ImageStore } from "./image-store.interface";

const BUCKET = "images";
const UPLOAD_FAILED = "No se pudo subir la imagen. Probá de nuevo.";
const COPY_FAILED = "No se pudo copiar la foto. Elegí otra o quitala.";

export function createImageStore(db: SupabaseClient): ImageStore {
  const bucket = () => db.storage.from(BUCKET);

  async function newPath(ownerId: string, extension: string) {
    const userId = await getUserId(db);
    return userId && `${ownerId}/${userId}/${crypto.randomUUID()}.${extension}`;
  }

  return {
    async upload(ownerId, image: ImageFile): Promise<Result<string>> {
      const path = await newPath(ownerId, IMAGE_TYPES[image.type]);
      if (!path) return fail(EXPIRED);

      const { error } = await bucket().upload(path, image.bytes, {
        contentType: image.type,
      });
      if (!error) return ok(path);
      console.error("No se pudo subir la imagen:", error.message);
      return fail(UPLOAD_FAILED);
    },

    async copy(ownerId, source) {
      const path = await newPath(ownerId, source.split(".")[1]);
      if (!path) return fail(EXPIRED);

      const { error } = await bucket().copy(source, path);
      if (!error) return ok(path);
      console.error("No se pudo copiar la imagen:", error.message);
      return fail(COPY_FAILED);
    },

    async remove(path) {
      const { data, error } = await bucket().remove([path]);
      // Sin permiso, Storage no da error: devuelve una lista vacía.
      if (data?.length) return;
      console.error("No se pudo borrar la imagen:", error?.message ?? path);
    },

    async download(path) {
      const { data } = await bucket().download(path);
      return data;
    },
  };
}
