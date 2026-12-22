import type { ImageFile } from "@/core/images/image";

/** Un ícono de la librería, o una imagen propia. */
export type Icon =
  | { kind: "preset"; name: string }
  | { kind: "image"; path: string };

export type IconChange =
  | { kind: "keep" }
  | { kind: "remove" }
  | { kind: "preset"; name: string }
  | { kind: "upload"; image: ImageFile };

const PRESET = "preset:";
const IMAGE = "image:";

/** En la base un ícono es un solo texto: `preset:book` o `image:<lugar>`. */
export const serializeIcon = (icon: Icon): string =>
  icon.kind === "preset" ? PRESET + icon.name : IMAGE + icon.path;

export function deserializeIcon(value: string | null): Icon | null {
  if (value?.startsWith(PRESET)) {
    return { kind: "preset", name: value.slice(PRESET.length) };
  }
  if (value?.startsWith(IMAGE)) {
    return { kind: "image", path: value.slice(IMAGE.length) };
  }
  return null;
}

export const iconImagePath = (icon: Icon | null): string | null =>
  icon?.kind === "image" ? icon.path : null;

/** La columna `icon` al guardar. Sin definir, Supabase no la toca. */
export const iconColumn = (icon: Icon | null | undefined) =>
  icon ? serializeIcon(icon) : icon;
