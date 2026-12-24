import Link from "next/link";
import type { ComponentProps } from "react";

import { cx } from "@/shared/styles/cx";

import { type ButtonStyle, buttonStyles } from "./button.component";

type ButtonLinkProps = ComponentProps<typeof Link> & ButtonStyle;

/** Lleva a otro lado, pero se ve como un botón. */
export function ButtonLink(props: ButtonLinkProps) {
  const { variant, size, className, ...link } = props;
  return (
    <Link
      className={cx(buttonStyles({ variant, size }), className)}
      {...link}
    />
  );
}
