import type { LucideIcon } from "lucide-react";
import type { ComponentProps } from "react";

import { cx } from "@/shared/styles/cx";

type ButtonVariant =
  | "primary"
  | "secondary"
  | "inverse"
  | "ghost"
  | "danger"
  | "danger-ghost";

export type ButtonStyle = { variant?: ButtonVariant; size?: "md" | "lg" };

const BASE =
  "inline-flex items-center justify-center gap-2 rounded-control text-center font-bold transition-colors";

const VARIANTS: Record<ButtonVariant, string> = {
  primary: "bg-paper text-white not-disabled:hover:bg-paper-dark",
  secondary:
    "border-2 border-line bg-white text-ink not-disabled:hover:bg-paper-soft",
  inverse: "bg-white text-ink not-disabled:hover:bg-paper-soft",
  ghost: "not-disabled:hover:text-paper",
  danger: "bg-danger text-white not-disabled:hover:bg-danger/90",
  "danger-ghost": "text-danger underline-offset-4 not-disabled:hover:underline",
};

const SIZES = {
  md: "min-h-11 px-4 text-base",
  lg: "min-h-14 px-6 text-lg",
};

export const buttonStyles = ({
  variant = "primary",
  size = "md",
}: ButtonStyle = {}): string => cx(BASE, VARIANTS[variant], SIZES[size]);

type ButtonProps = ComponentProps<"button"> &
  ButtonStyle & { icon?: LucideIcon };

export function Button({
  variant,
  size,
  icon,
  type = "button",
  className,
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={cx(buttonStyles({ variant, size }), className)}
      {...props}
    >
      <ButtonIcon icon={icon} />
      {children}
    </button>
  );
}

export function ButtonIcon({ icon: Icon }: { icon: LucideIcon | undefined }) {
  return Icon && <Icon aria-hidden="true" className="size-5 flex-none" />;
}
