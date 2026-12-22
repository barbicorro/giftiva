import type { ImageFile } from "@/core/images/image";

/** Qué hacer con el ícono al guardar un gusto. */
export type IconChange =
  | { kind: "keep" }
  | { kind: "remove" }
  | { kind: "preset"; name: string }
  | { kind: "upload"; image: ImageFile };
