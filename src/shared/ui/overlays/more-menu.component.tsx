import { Ellipsis, type LucideIcon } from "lucide-react";
import type { ReactNode } from "react";

import { Menu, MENU_ITEM } from "./menu.component";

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

type MenuActionProps = {
  icon: LucideIcon;
  disabled?: boolean;
  onClick: () => void;
  children: ReactNode;
};

export function MenuAction(props: MenuActionProps) {
  const { icon: Icon, disabled, onClick, children } = props;

  return (
    <button
      type="button"
      className={MENU_ITEM}
      disabled={disabled}
      onClick={onClick}
    >
      <Icon aria-hidden="true" className="size-5 flex-none" />
      {children}
    </button>
  );
}
