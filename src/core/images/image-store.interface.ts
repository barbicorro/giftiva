import type { Result } from "@/core/result";

import type { ImageFile } from "./image";

export interface ImageStore {
  /** Devuelve el lugar donde quedó la imagen, dentro de la lista de `ownerId`. */
  upload(ownerId: string, image: ImageFile): Promise<Result<string>>;
  /** Como `upload`, pero duplica una imagen que quien pide puede ver. */
  copy(ownerId: string, path: string): Promise<Result<string>>;
  /** Nunca falla: una imagen huérfana no justifica un error en pantalla. */
  remove(path: string): Promise<void>;
  download(path: string): Promise<Blob | null>;
}
