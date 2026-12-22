import type { ReactNode } from "react";

type TagProps = { icon?: ReactNode; children: ReactNode };

/** Un dato corto que solo se lee. Para lo que se toca está `ChipButton`. */
export function Tag({ icon, children }: TagProps) {
  return (
    <span className="inline-flex max-w-full items-center gap-1.5 text-sm font-semibold text-ink-soft wrap-anywhere">
      {icon}
      {children}
    </span>
  );
}
