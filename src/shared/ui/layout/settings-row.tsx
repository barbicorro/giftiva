import type { ReactNode } from "react";

type SettingsRowProps = {
  id: string;
  title: string;
  note?: string;
  children: ReactNode;
};

/** Una parte de los ajustes: de qué se trata a la izquierda, los campos al lado. */
export function SettingsRow({ id, title, note, children }: SettingsRowProps) {
  return (
    <section
      aria-labelledby={id}
      className="grid gap-4 border-t border-line/30 py-7 md:grid-cols-[15rem_1fr] md:gap-10"
    >
      <div>
        <h2 id={id} className="scroll-mt-24 text-lg font-bold">
          {title}
        </h2>
        {note && <p className="mt-1 text-ink-soft">{note}</p>}
      </div>
      <div className="min-w-0">{children}</div>
    </section>
  );
}
