import type { ReactNode } from "react";

type PageTitleProps = { id?: string; children: ReactNode };

/** En el celular mide lo mismo que los demás títulos. Con más lugar, se destaca. */
export function PageTitle({ id, children }: PageTitleProps) {
  return (
    <h1
      id={id}
      className="font-display text-title wrap-anywhere sm:text-4xl sm:leading-tight"
    >
      {children}
    </h1>
  );
}
