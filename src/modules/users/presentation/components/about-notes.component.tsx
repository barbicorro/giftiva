"use client";

import { useState } from "react";

import { Button } from "@/shared/ui/actions/button.component";
import { InfoBlock } from "@/shared/ui/layout/info-block.component";

import { AboutForm } from "./about-form.component";

type AboutNotesProps = { about: string | null; isMine: boolean };

const INVITE =
  "Colores, marcas, lo que ya tenés, lo que preferís que no te regalen.";

export function AboutNotes({ about, isMine }: AboutNotesProps) {
  const [editing, setEditing] = useState(false);
  if (!about && !isMine) return null;

  const edit = isMine && (
    <Button
      variant="ghost"
      aria-label={about ? "Editar notas" : "Agregar notas"}
      onClick={() => setEditing(true)}
    >
      {about ? "Editar" : "Agregar"}
    </Button>
  );

  return (
    <InfoBlock title="Notas" action={edit}>
      <p
        className={
          about ? "whitespace-pre-line wrap-anywhere" : "text-ink-soft"
        }
      >
        {about ?? INVITE}
      </p>
      {editing && (
        <AboutForm about={about ?? ""} onClose={() => setEditing(false)} />
      )}
    </InfoBlock>
  );
}
