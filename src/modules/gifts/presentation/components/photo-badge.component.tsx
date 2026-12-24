import type { ReactNode } from "react";

type PhotoBadgeProps = { title: string; children: ReactNode };

/** Un aviso corto sobre la foto de un regalo. */
export function PhotoBadge({ title, children }: PhotoBadgeProps) {
  return (
    <span
      title={title}
      className="flex h-7 min-w-0 items-center rounded-full bg-white text-xs font-semibold shadow-sm"
    >
      <span className="sr-only">{title}</span>
      <span aria-hidden="true" className="flex min-w-0">
        {children}
      </span>
    </span>
  );
}
