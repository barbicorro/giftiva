import type { ComponentProps, ReactNode } from "react";

import { cx } from "@/shared/styles/cx";

const BASE =
  "inline-flex min-h-11 max-w-full items-center justify-center gap-1.5 rounded-full border-2 px-4 font-semibold wrap-anywhere";

const TONES = {
  solid: "border-paper-soft bg-paper-soft text-paper",
  dashed: "border-dashed border-paper text-paper",
};

type ChipProps = {
  icon?: ReactNode;
  children: ReactNode;
};

export function Chip({ icon, children }: ChipProps) {
  return (
    <span className={cx(BASE, TONES.solid)}>
      {icon}
      {children}
    </span>
  );
}

type ChipButtonProps = ComponentProps<"button"> & {
  icon?: ReactNode;
  tone?: keyof typeof TONES;
};

export function ChipButton({
  icon,
  children,
  tone = "solid",
  type = "button",
  className,
  ...props
}: ChipButtonProps) {
  return (
    <button
      type={type}
      className={cx(
        BASE,
        TONES[tone],
        "transition-[filter] not-disabled:hover:brightness-95",
        className,
      )}
      {...props}
    >
      {icon}
      {children}
    </button>
  );
}
