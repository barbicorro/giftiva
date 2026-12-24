import type { LucideIcon } from "lucide-react";
import Link from "next/link";
import type { ComponentProps } from "react";

import { cx } from "@/shared/styles/cx";

import { ButtonIcon, type ButtonStyle, buttonStyles } from "./button.component";

type ButtonLinkProps = ComponentProps<typeof Link> &
  ButtonStyle & { icon?: LucideIcon };

/** Lleva a otro lado, pero se ve como un botón. */
export function ButtonLink(props: ButtonLinkProps) {
  const { variant, size, icon, className, children, ...link } = props;
  return (
    <Link className={cx(buttonStyles({ variant, size }), className)} {...link}>
      <ButtonIcon icon={icon} />
      {children}
    </Link>
  );
}
