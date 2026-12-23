import type { ReactNode } from "react";

import { cx } from "@/shared/styles/cx";

type SettingsGroupProps = {
  id?: string;
  title: string;
  className?: string;
  children: ReactNode;
};

/** Un tema del perfil, con su título. */
export function SettingsGroup(props: SettingsGroupProps) {
  const { id, title, className, children } = props;

  return (
    <fieldset id={id} className={cx("min-w-0 scroll-mt-24", className)}>
      <legend className="mb-heading font-display text-title">{title}</legend>
      {children}
    </fieldset>
  );
}
