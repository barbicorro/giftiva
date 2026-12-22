import type { LucideIcon } from "lucide-react";
import type { ComponentProps } from "react";

import { cx } from "@/shared/styles/cx";

type IconButtonProps = ComponentProps<"button"> & {
  label: string;
  icon: LucideIcon;
};

export function IconButton({
  label,
  icon: Icon,
  type = "button",
  className,
  ...props
}: IconButtonProps) {
  return (
    <button
      type={type}
      aria-label={label}
      className={cx(
        "grid size-11 flex-none place-items-center rounded-full transition-colors not-disabled:hover:bg-current/10",
        className,
      )}
      {...props}
    >
      <Icon aria-hidden="true" className="size-5" />
    </button>
  );
}
