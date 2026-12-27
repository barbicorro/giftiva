"use client";

import { ImagePlus } from "lucide-react";
import { useState } from "react";

import { imageUrl } from "@/core/images/image";
import { useImagePick } from "@/shared/hooks/use-image-pick";
import { cx } from "@/shared/styles/cx";
import { Button } from "@/shared/ui/actions/button.component";

import { FieldGroup } from "./field-group.component";
import { FormError } from "./form-error.component";
import { ImageInput } from "./image-input.component";
import { resizeAvatar, resizePhoto } from "./resize-image";

const SHAPES = {
  circle: {
    frame: "size-32 rounded-full ring-5 ring-white",
    layout: "flex-row items-end gap-4",
    resize: resizeAvatar,
  },
  square: {
    frame: "size-40 rounded-card",
    layout: "flex-col items-start gap-2",
    resize: resizePhoto,
  },
};

type Shape = keyof typeof SHAPES;

type PhotoPickerProps = {
  name: string;
  label: string;
  currentPath: string | null;
  shape: Shape;
  /** Un `data:` para ofrecer mientras no hay otra foto. */
  suggestion?: string | null;
  /** `currentPath` es de otra fila: al guardar se duplica. */
  isCopy?: boolean;
};

type Offer = {
  src: string | null;
  /** Qué hacer al guardar si nadie la cambia. */
  change: "keep" | "copy" | "suggestion";
  /** De dónde sale, si no es la que esta fila ya tiene. */
  source?: string;
};

/** La foto con la que empieza: la guardada o, si no hay, la sugerida. */
function offerOf({
  currentPath,
  suggestion,
  isCopy,
}: Required<
  Pick<PhotoPickerProps, "currentPath" | "suggestion" | "isCopy">
>): Offer {
  if (currentPath && isCopy)
    return {
      src: imageUrl(currentPath),
      change: "copy",
      source: currentPath,
    };
  if (currentPath) return { src: imageUrl(currentPath), change: "keep" };
  if (suggestion)
    return { src: suggestion, change: "suggestion", source: suggestion };
  return { src: null, change: "keep" };
}

export function PhotoPicker({
  name,
  label,
  currentPath,
  shape,
  suggestion = null,
  isCopy = false,
}: PhotoPickerProps) {
  const pick = useImagePick(SHAPES[shape].resize);
  const offer = offerOf({ currentPath, suggestion, isCopy });
  // Qué foto quitó: si después llega otra sugerencia, esa se ofrece.
  const [removed, setRemoved] = useState<string | null>(null);
  const offered = offer.src === removed ? null : offer;
  const untouched = offered?.change ?? (currentPath ? "remove" : "keep");
  const change = pick.preview ? "replace" : untouched;
  const src = pick.preview ?? offered?.src ?? null;

  function remove() {
    pick.reset();
    setRemoved(offer.src);
  }

  return (
    <FieldGroup label={label} isLabelHidden={shape === "circle"}>
      <input type="hidden" name={`${name}_change`} value={change} />
      <input
        type="hidden"
        name={`${name}_source`}
        value={pick.preview ? "" : (offered?.source ?? "")}
      />
      <ImageInput name={name} label={label} pick={pick} />
      <div className={cx("flex", SHAPES[shape].layout)}>
        <Preview src={src} shape={shape} onPick={pick.open} />
        <PickerButtons
          hasPhoto={src !== null}
          onPick={pick.open}
          onRemove={remove}
        />
      </div>
      <FormError message={pick.error} />
    </FieldGroup>
  );
}

type PreviewProps = {
  src: string | null;
  shape: Shape;
  onPick: () => void;
};

function Preview({ src, shape, onPick }: PreviewProps) {
  // Repite el botón de abajo, así que queda fuera del teclado y del lector.
  return (
    <button
      type="button"
      tabIndex={-1}
      aria-hidden="true"
      onClick={onPick}
      className={cx(
        "grid flex-none place-items-center overflow-hidden border-2 border-line bg-paper-soft text-paper",
        !src && "border-dashed",
        SHAPES[shape].frame,
      )}
    >
      {src ? (
        // oxlint-disable-next-line nextjs/no-img-element -- vista previa de un archivo local
        <img src={src} alt="" className="size-full object-cover" />
      ) : (
        <ImagePlus className="size-8" />
      )}
    </button>
  );
}

type PickerButtonsProps = {
  hasPhoto: boolean;
  onPick: () => void;
  onRemove: () => void;
};

function PickerButtons({ hasPhoto, onPick, onRemove }: PickerButtonsProps) {
  return (
    <div className="flex flex-wrap gap-2">
      <Button variant="secondary" onClick={onPick}>
        {hasPhoto ? "Cambiar" : "Elegir"}
        <span className="sr-only"> foto</span>
      </Button>
      {hasPhoto && (
        <Button variant="ghost" onClick={onRemove}>
          Quitar<span className="sr-only"> foto</span>
        </Button>
      )}
    </div>
  );
}
