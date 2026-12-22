"use client";

import { useState } from "react";

import { saveAboutAction } from "@/app/actions";

import { Sheet } from "./sheet";

const MAX = 1000;

/** El párrafo de los gustos. */
export function AboutCard({
  about,
  isMine,
}: {
  about: string | null;
  isMine: boolean;
}) {
  const [editing, setEditing] = useState(false);
  if (!about && !isMine) return null;

  return (
    <>
      {about ? (
        <div className="card mt-5">
          <div className="flex items-center justify-between">
            <h3 className="font-bold text-(--paper)">
              {isMine ? "Con tus palabras" : "Con sus palabras"}
            </h3>
            {isMine && (
              <button
                type="button"
                className="btn-link"
                aria-label="Editar Con tus palabras"
                onClick={() => setEditing(true)}
              >
                Editar
              </button>
            )}
          </div>
          <p className="mt-2 text-lg whitespace-pre-line wrap-anywhere">
            {about}
          </p>
        </div>
      ) : (
        <button
          type="button"
          className="card mt-5 w-full text-left"
          onClick={() => setEditing(true)}
        >
          <span className="block font-bold text-(--paper)">
            Contalo con tus palabras
          </span>
          <span className="mt-1 block">
            Colores, marcas, lo que ya tenés, lo que preferís que no te regalen.
          </span>
        </button>
      )}
      {editing && (
        <AboutForm about={about ?? ""} onClose={() => setEditing(false)} />
      )}
    </>
  );
}

function AboutForm({ about, onClose }: { about: string; onClose: () => void }) {
  const [length, setLength] = useState(about.length);

  return (
    <Sheet
      title="Con tus palabras"
      note="Lo que ayude a elegir: colores, marcas, lo que ya tenés, lo que preferís que no te regalen."
      onSave={saveAboutAction}
      onClose={onClose}
    >
      <div className="field">
        <textarea
          name="about"
          aria-labelledby="hoja"
          rows={9}
          maxLength={MAX}
          defaultValue={about}
          className="text-lg!"
          data-autofocus=""
          onChange={(event) => setLength(event.target.value.length)}
        />
        <span className="self-end font-normal">
          {length} de {MAX}
        </span>
      </div>
    </Sheet>
  );
}
