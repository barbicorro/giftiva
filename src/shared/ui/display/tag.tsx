import type { ReactNode } from "react";

import { cx } from "@/shared/styles/cx";

type TagProps = {
  icon?: ReactNode;
  /** Con fondo, para un aviso. Como mucho uno por tarjeta. */
  filled?: boolean;
  children: ReactNode;
};

/** Un dato corto que solo se lee. Para lo que se toca está `ChipButton`. */
export function Tag({ icon, filled, children }: TagProps) {
  return (
    <span
      className={cx(
        "inline-flex max-w-full items-center gap-1.5 wrap-anywhere",
        filled
          ? "rounded-md bg-paper-soft px-2 py-1 text-sm font-semibold text-ink"
          : "text-xs text-ink-faint",
      )}
    >
      {icon}
      {children}
    </span>
  );
}
