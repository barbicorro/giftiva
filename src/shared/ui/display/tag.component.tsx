import type { LucideIcon } from "lucide-react";
import type { ReactNode } from "react";

import { cx } from "@/shared/styles/cx";

type TagProps = {
  icon?: LucideIcon;
  /** En lugar de `icon`, lo que no es de la librería: una cara o un ícono propio. */
  media?: ReactNode;
  /** Con fondo, para un aviso. Como mucho uno por tarjeta. */
  filled?: boolean;
  children: ReactNode;
};

/** Un dato corto que solo se lee. Para lo que se toca está `ChipButton`. */
export function Tag({ icon: Icon, media, filled, children }: TagProps) {
  return (
    <span
      className={cx(
        "inline-flex max-w-full items-center gap-1.5",
        filled
          ? "rounded-md bg-paper-soft px-2 py-1 text-xs font-semibold text-ink xs:text-sm"
          : "text-xs text-ink-faint wrap-anywhere",
      )}
    >
      {Icon && (
        <Icon
          aria-hidden="true"
          className={cx("flex-none", filled ? "size-4" : "size-3.5")}
        />
      )}
      {media}
      {filled ? <span className="truncate">{children}</span> : children}
    </span>
  );
}
