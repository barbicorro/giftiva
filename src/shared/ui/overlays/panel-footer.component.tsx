import type { ReactNode } from "react";

import { cx } from "@/shared/styles/cx";

type PanelFooterProps = { className?: string; children: ReactNode };

/** Queda fijo abajo de lo que se desliza, por encima de la barra de gestos. */
export function PanelFooter({ className, children }: PanelFooterProps) {
  return (
    <div
      className={cx(
        "flex-none border-t border-line/30 px-5 pt-3 pb-[calc(--spacing(3)+var(--gesture-bar))]",
        className,
      )}
    >
      {children}
    </div>
  );
}
