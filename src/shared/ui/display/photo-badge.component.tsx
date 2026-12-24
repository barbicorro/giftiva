import type { LucideIcon } from "lucide-react";

type PhotoBadgeProps = { icon: LucideIcon; children: string };

/** Un aviso corto sobre una foto. */
export function PhotoBadge({ icon: Icon, children }: PhotoBadgeProps) {
  return (
    <span
      title={children}
      className="flex h-7 min-w-0 items-center gap-1 rounded-full bg-white px-2 text-xs font-semibold shadow-sm"
    >
      <Icon aria-hidden="true" className="size-4 flex-none text-paper" />
      <span className="truncate">{children}</span>
    </span>
  );
}
