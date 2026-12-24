"use client";

import { Shapes } from "lucide-react";
import { useState } from "react";

import type { Icon } from "@/core/icon";
import { useImagePick } from "@/shared/hooks/use-image-pick";
import { Button } from "@/shared/ui/actions/button.component";
import { EntityIcon } from "@/shared/ui/display/entity-icon.component";

import { FieldGroup } from "./field-group.component";
import { FormError } from "./form-error.component";
import { IconSearch } from "./icon-search.component";
import { ImageInput } from "./image-input.component";
import { resizeIcon } from "./resize-image";

/** `undefined` es que todavía no se tocó y `null` es sin ícono. */
type Choice = Extract<Icon, { kind: "preset" }> | null | undefined;

const changeOf = (choice: Choice): string => {
  if (choice === undefined) return "keep";
  return choice === null ? "remove" : `preset:${choice.name}`;
};

export function IconPicker({ current }: { current: Icon | null }) {
  const upload = useImagePick(resizeIcon);
  const [choice, setChoice] = useState<Choice>(undefined);
  const shown = choice === undefined ? current : choice;

  function choose(next: Choice) {
    upload.reset();
    setChoice(next);
  }

  return (
    <FieldGroup label="Ícono" className="flex flex-col gap-3">
      <input
        type="hidden"
        name="icon_change"
        value={upload.preview ? "upload" : changeOf(choice)}
      />
      <ImageInput name="icon" label="Imagen propia" pick={upload} />
      <div className="flex items-center gap-3">
        <IconPreview icon={shown} src={upload.preview} />
        <IconActions
          hasIcon={Boolean(upload.preview ?? shown)}
          onUpload={upload.open}
          onClear={() => choose(null)}
        />
      </div>
      <IconSearch
        selected={
          !upload.preview && shown?.kind === "preset" ? shown.name : null
        }
        onSelect={(name) => choose({ kind: "preset", name })}
      />
      <FormError message={upload.error} />
    </FieldGroup>
  );
}

type IconActionsProps = {
  hasIcon: boolean;
  onUpload: () => void;
  onClear: () => void;
};

function IconActions({ hasIcon, onUpload, onClear }: IconActionsProps) {
  return (
    <div className="flex flex-wrap gap-2">
      <Button variant="secondary" onClick={onUpload}>
        Subir imagen propia
      </Button>
      {hasIcon && (
        <Button variant="ghost" onClick={onClear}>
          Quitar ícono
        </Button>
      )}
    </div>
  );
}

function IconPreview({ icon, src }: { icon: Icon | null; src: string | null }) {
  return (
    <div
      aria-hidden="true"
      className="grid size-16 flex-none place-items-center rounded-control bg-paper-soft text-paper"
    >
      {src ? (
        // oxlint-disable-next-line nextjs/no-img-element -- vista previa de un archivo local
        <img src={src} alt="" className="size-10 object-contain" />
      ) : (
        <PreviewIcon icon={icon} />
      )}
    </div>
  );
}

function PreviewIcon({ icon }: { icon: Icon | null }) {
  if (!icon) return <Shapes className="size-7 opacity-40" />;
  return <EntityIcon icon={icon} className="size-8" />;
}
