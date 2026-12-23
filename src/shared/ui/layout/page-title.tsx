import type { ReactNode } from "react";

import { cx } from "@/shared/styles/cx";

type PageTitleProps = { id?: string; children: ReactNode };

/** Los textos largos se achican, para no cortar una palabra en el celular. */
const LONG = 9;

const sizeOf = (children: ReactNode) =>
  typeof children === "string" && children.length > LONG
    ? "text-2xl sm:text-4xl"
    : "text-3xl min-[24rem]:text-4xl sm:text-5xl";

export function PageTitle({ id, children }: PageTitleProps) {
  return (
    <h1
      id={id}
      className={cx(
        "font-display leading-tight wrap-anywhere",
        sizeOf(children),
      )}
    >
      {children}
    </h1>
  );
}
