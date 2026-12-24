import { cx } from "@/shared/styles/cx";

/** El lugar de algo que todavía está cargando. `className` le da el tamaño. */
export function Skeleton({ className }: { className: string }) {
  return (
    <div
      aria-hidden="true"
      className={cx("bg-paper-soft motion-safe:animate-pulse", className)}
    />
  );
}
