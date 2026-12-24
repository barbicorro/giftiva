import type { ReactNode } from "react";

import { cx } from "@/shared/styles/cx";

type FieldGroupProps = {
  label: string;
  /** Ya se entiende por lo que hay alrededor. */
  isLabelHidden?: boolean;
  className?: string;
  children: ReactNode;
};

/** Varios controles con un solo nombre. Para uno solo está `Field`. */
export function FieldGroup(props: FieldGroupProps) {
  const { label, isLabelHidden, className, children } = props;

  return (
    <fieldset className={cx("min-w-0", className)}>
      <legend className={isLabelHidden ? "sr-only" : "mb-1.5 font-bold"}>
        {label}
      </legend>
      {children}
    </fieldset>
  );
}
