import type { Theme } from "@/lib/theme";

import { Bow } from "./bow";
import { WrappingPaper } from "./wrapping-paper";

/** Los nombres largos se achican para entrar en la etiqueta. */
function nameSize(name: string): string {
  if (name.length <= 7) return "text-6xl";
  if (name.length <= 12) return "text-4xl";
  return "text-2xl";
}

/** La tapa de una lista: el papel, la cinta y la etiqueta con el nombre. */
export function ListCover({
  theme,
  intro,
  name,
  summary,
}: {
  theme: Theme;
  intro: string;
  name: string;
  summary: string;
}) {
  return (
    <div className="relative overflow-hidden py-11">
      <WrappingPaper theme={theme} />
      <div className="relative mx-auto w-full max-w-5xl px-6">
        <div
          aria-hidden="true"
          className="absolute -inset-y-11 left-12 w-7.5 bg-(--ribbon)"
        />
        <div className="relative max-w-83 -rotate-[2.5deg] lg:max-w-105">
          <div className="name-tag">
            <h1 className="font-semibold">
              {intro}{" "}
              <span
                className={`mt-0.5 block font-display leading-[1.05] font-normal text-(--paper) wrap-anywhere ${nameSize(name)}`}
              >
                {name}
              </span>
            </h1>
            <p className="mt-1 font-semibold">{summary}</p>
          </div>
          <Bow
            color={theme.ribbon}
            tail={theme.ribbonDark}
            className="absolute top-1/2 left-2 size-16 -translate-y-1/2"
          />
        </div>
      </div>
    </div>
  );
}
