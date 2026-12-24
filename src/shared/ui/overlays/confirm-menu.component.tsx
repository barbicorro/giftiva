"use client";

import type { LucideIcon } from "lucide-react";
import { type ComponentProps, useState } from "react";

import { ConfirmDialog } from "./confirm-dialog.component";
import { MenuAction } from "./menu-item.component";
import { MoreMenu } from "./more-menu.component";

type ConfirmMenuProps = Omit<
  ComponentProps<typeof ConfirmDialog>,
  "onClose"
> & {
  /** Lo que lee un lector de pantalla. */
  label: string;
  icon: LucideIcon;
  action: string;
};

/** Tres puntos con una sola acción, que pregunta antes de hacerla. */
export function ConfirmMenu(props: ConfirmMenuProps) {
  const { label, icon, action, ...dialog } = props;
  const [asking, setAsking] = useState(false);

  return (
    <>
      <MoreMenu label={label}>
        <MenuAction icon={icon} onClick={() => setAsking(true)}>
          {action}
        </MenuAction>
      </MoreMenu>
      {asking && <ConfirmDialog {...dialog} onClose={() => setAsking(false)} />}
    </>
  );
}
