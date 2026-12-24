import { Ellipsis } from "lucide-react";
import type { ReactNode } from "react";

import { Menu } from "./menu.component";

type MoreMenuProps = {
  /** Lo que lee un lector de pantalla. */
  label: string;
  children: ReactNode;
};

/** Tres puntos con las acciones de algo. */
export function MoreMenu({ label, children }: MoreMenuProps) {
  return (
    <Menu
      label={label}
      trigger={<Ellipsis aria-hidden="true" className="size-6" />}
      triggerClassName="grid size-11 place-items-center rounded-full transition-colors hover:text-paper"
    >
      {children}
    </Menu>
  );
}
