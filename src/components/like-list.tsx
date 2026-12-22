"use client";

import { type FormEvent, useState } from "react";

import { addLikeAction, deleteLikeAction } from "@/app/actions";
import type { Like } from "@/lib/data";

import { DeleteButton } from "./delete-button";
import { FormError } from "./form-error";
import { useSave } from "./use-save";

export function LikeList({ likes, isMine }: { likes: Like[]; isMine: boolean }) {
  const { error, pending, save } = useSave();
  const [adding, setAdding] = useState(false);
  const [label, setLabel] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    save(
      () => addLikeAction(form),
      // Si ya se empezó a escribir otro gusto, no se borra.
      () => setLabel((now) => (now === form.get("label") ? "" : now)),
    );
  }

  return (
    <>
      {likes.length === 0 && (
        <p className="mt-2">
          {isMine
            ? "Contá qué te gusta en general: una saga, un hobby, un sabor."
            : "Todavía no agregó gustos."}
        </p>
      )}

      <ul className="mt-4 flex flex-wrap gap-2 empty:hidden">
        {likes.map((like) => (
          <li key={like.id} className="like">
            <span className="py-2 wrap-anywhere">{like.label}</span>
            {isMine && (
              <DeleteButton
                item={like.label}
                label="×"
                disabled={pending}
                onDelete={() => save(() => deleteLikeAction(like.id))}
              />
            )}
          </li>
        ))}
        {isMine && !adding && (
          <li>
            <button
              type="button"
              className="like-add"
              onClick={() => setAdding(true)}
            >
              + Agregar gusto
            </button>
          </li>
        )}
      </ul>

      {isMine && adding && (
        <form onSubmit={handleSubmit} className="mt-4">
          <div className="flex items-end gap-2">
            <label className="field flex-1">
              Nuevo gusto
              {/* Queda abierto después de guardar, para cargar varios. */}
              <input
                name="label"
                required
                maxLength={60}
                autoFocus
                value={label}
                onChange={(event) => setLabel(event.target.value)}
              />
            </label>
            <button
              className="min-h-13 rounded-[0.875rem] bg-ink px-4.5 font-bold text-white"
              disabled={pending}
            >
              Agregar
            </button>
          </div>
          <button
            type="button"
            className="btn-text mt-1"
            onClick={() => {
              setAdding(false);
              setLabel("");
            }}
          >
            Listo
          </button>
        </form>
      )}
      <FormError message={error} />
    </>
  );
}
