import type { ReactNode } from "react";

/** Secciones una debajo de la otra, siempre a la misma distancia. */
export function Stack({ children }: { children: ReactNode }) {
  return <div className="grid grid-cols-1 gap-10">{children}</div>;
}
