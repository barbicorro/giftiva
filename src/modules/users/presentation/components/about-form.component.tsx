"use client";

import { CountedTextarea } from "@/shared/ui/forms/field.component";
import { Sheet } from "@/shared/ui/overlays/sheet.component";

import { ABOUT_MAX_LENGTH } from "../../domain/user.entity";
import { useSaveAbout } from "../hooks/use-save-about";

type AboutFormProps = { about: string; onClose: () => void };

export function AboutForm({ about, onClose }: AboutFormProps) {
  const save = useSaveAbout();

  return (
    <Sheet
      title="Notas"
      note="Lo que ayude a elegir: colores, marcas, lo que ya tenés, lo que preferís que no te regalen."
      save={save}
      onClose={onClose}
    >
      <CountedTextarea
        name="about"
        aria-label="Notas"
        rows={9}
        maxLength={ABOUT_MAX_LENGTH}
        defaultValue={about}
        data-autofocus=""
      />
    </Sheet>
  );
}
