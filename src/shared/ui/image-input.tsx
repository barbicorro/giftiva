"use client";

import type { ImagePick } from "@/shared/hooks/use-image-pick";

const ACCEPT = "image/jpeg,image/png,image/webp";

type ImageInputProps = { name: string; label: string; pick: ImagePick };

/** El input real. Se abre desde los botones, así que no se ve. */
export function ImageInput({ name, label, pick }: ImageInputProps) {
  return (
    <input
      ref={pick.inputRef}
      type="file"
      name={name}
      accept={ACCEPT}
      aria-label={label}
      tabIndex={-1}
      className="sr-only"
      onChange={pick.onChange}
    />
  );
}
