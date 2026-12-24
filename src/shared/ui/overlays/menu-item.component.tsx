import type { LucideIcon } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";

const ITEM =
  "flex min-h-13 w-full items-center gap-3 rounded-lg px-3 text-left font-semibold hover:bg-paper-soft md:min-h-11";

type MenuItemProps = { icon: LucideIcon; children: ReactNode };

type MenuActionProps = MenuItemProps & {
  /** `submit` si está adentro de un formulario. */
  type?: "button" | "submit";
  disabled?: boolean;
  onClick?: () => void;
};

export function MenuAction(props: MenuActionProps) {
  const { icon, type = "button", children, ...button } = props;

  return (
    // oxlint-disable-next-line react/button-has-type -- siempre es uno de los dos
    <button type={type} className={ITEM} {...button}>
      <ItemIcon icon={icon} />
      {children}
    </button>
  );
}

export function MenuLink(props: MenuItemProps & { href: string }) {
  const { icon, href, children } = props;

  return (
    <Link href={href} className={ITEM}>
      <ItemIcon icon={icon} />
      {children}
    </Link>
  );
}

function ItemIcon({ icon: Icon }: { icon: LucideIcon }) {
  return <Icon aria-hidden="true" className="size-5 flex-none" />;
}
