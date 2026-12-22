"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { type CSSProperties, type FormEvent, useState } from "react";

import { saveSettingsAction } from "@/app/actions";
import type { Person } from "@/lib/data";
import { SIZES } from "@/lib/sizes";
import { themeOf, themeStyle, THEMES } from "@/lib/theme";

import { FormError } from "./form-error";
import { ListCover } from "./list-cover";
import { useSave } from "./use-save";

export function SettingsForm({
  person,
  themeId,
  summary,
}: {
  person: Person;
  themeId: string;
  summary: string;
}) {
  const router = useRouter();
  const { error, pending, save } = useSave();
  const [color, setColor] = useState(themeId);
  const theme = themeOf(color, 0);

  // onSubmit y no `action`: si algo falla hay que conservar lo escrito.
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    save(
      () => saveSettingsAction(form),
      () => router.push("/"),
    );
  }

  return (
    <form onSubmit={handleSubmit} style={themeStyle(theme)}>
      <meta name="theme-color" content={theme.paper} />
      <div className="on-paper sticky top-0 z-10 bg-(--paper) pt-[calc(0.75rem+env(safe-area-inset-top))] pb-3.5 text-white">
        <div className="mx-auto flex w-full max-w-5xl items-center justify-between px-5 lg:px-6">
          <Link href="/" className="btn-text inline-flex items-center">
            Cancelar
          </Link>
          <button
            className="min-h-11 rounded-full bg-white px-5 font-bold text-ink"
            disabled={pending}
          >
            {pending ? "Guardando…" : "Guardar"}
          </button>
        </div>
      </div>
      <ListCover
        theme={theme}
        intro="Tu lista,"
        name={person.name}
        summary={summary}
      />

      <div className="mx-auto flex w-full max-w-xl flex-col gap-9 px-5 py-7">
        <FormError message={error} />
        <fieldset>
          <legend className="title">El color de tu lista</legend>
          <div className="mt-4.5 grid grid-cols-5 gap-x-1.5 gap-y-4">
            {THEMES.map(({ id, name, paper }) => (
              <label
                key={id}
                className="group flex cursor-pointer flex-col items-center gap-2 text-[0.8125rem] font-medium has-checked:font-bold"
              >
                <input
                  type="radio"
                  name="color"
                  value={id}
                  checked={id === color}
                  onChange={() => setColor(id)}
                  className="peer sr-only"
                />
                <span
                  aria-hidden="true"
                  className="m-1.5 grid size-12.5 place-items-center rounded-2xl text-white ring-(--swatch) ring-offset-3 peer-checked:ring-3 peer-focus-visible:outline-3 peer-focus-visible:outline-offset-8 peer-focus-visible:outline-ink"
                  style={
                    { background: paper, "--swatch": paper } as CSSProperties
                  }
                >
                  <svg
                    viewBox="0 0 22 22"
                    className="size-5.5 opacity-0 group-has-checked:opacity-100"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="3.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M4 11.5l5 5L18 6.5" />
                  </svg>
                </span>
                {name}
              </label>
            ))}
          </div>
        </fieldset>

        <fieldset>
          <legend className="title">Tus talles</legend>
          <p className="mt-2">
            Completá los que quieras. Los que dejes vacíos no se muestran.
          </p>
          <div className="mt-4.5 grid grid-cols-2 gap-x-3 gap-y-4">
            {SIZES.map(({ field, label }) => (
              <label key={field} className="field">
                {label}
                <input
                  name={field}
                  maxLength={20}
                  autoComplete="off"
                  defaultValue={person[field] ?? ""}
                />
              </label>
            ))}
          </div>
        </fieldset>
      </div>
    </form>
  );
}
