"use client";

import { Ellipsis, type LucideIcon } from "lucide-react";
import { type ComponentProps, useState } from "react";

import { ConfirmDialog } from "./confirm-dialog";
import { Menu, MENU_ITEM } from "./menu";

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
  const { label, icon: Icon, action, ...dialog } = props;
  const [asking, setAsking] = useState(false);

  return (
    <>
      <Menu
        label={label}
        trigger={<Ellipsis aria-hidden="true" className="size-6" />}
        triggerClassName="grid size-11 place-items-center rounded-full transition-colors hover:text-paper"
      >
        <button
          type="button"
          className={MENU_ITEM}
          onClick={() => setAsking(true)}
        >
          <Icon aria-hidden="true" className="size-5" />
          {action}
        </button>
      </Menu>
      {asking && <ConfirmDialog {...dialog} onClose={() => setAsking(false)} />}
    </>
  );
}
