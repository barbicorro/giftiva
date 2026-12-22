import { type LucideIcon, Plus } from "lucide-react";
import Link from "next/link";

import { newGiftPath } from "@/modules/gifts/gifts.routes";

import type { NavItem } from "./nav-items";

type TabBarProps = { viewerId: string; items: NavItem[] };

/** La barra de abajo, solo en el celular. */
export function TabBar({ viewerId, items }: TabBarProps) {
  return (
    <nav
      aria-label="Principal"
      className="fixed inset-x-0 bottom-0 z-20 flex border-t border-line/25 bg-white px-2 pb-[env(safe-area-inset-bottom)] md:hidden"
    >
      {items.map(({ href, label, icon, isCurrent }) => (
        <TabLink
          key={href}
          href={href}
          label={label}
          icon={icon}
          isCurrent={isCurrent}
        />
      ))}
      <TabLink href={newGiftPath(viewerId)} label="Agregar" icon={Plus} />
    </nav>
  );
}

type TabLinkProps = {
  href: string;
  label: string;
  icon: LucideIcon;
  isCurrent?: boolean;
};

function TabLink({ href, label, icon: Icon, isCurrent }: TabLinkProps) {
  return (
    <Link
      href={href}
      prefetch
      aria-current={isCurrent ? "page" : undefined}
      className="flex h-17 flex-1 flex-col items-center justify-center gap-1 text-xs font-semibold text-ink-soft aria-[current]:text-paper"
    >
      <Icon aria-hidden="true" className="size-6" />
      {label}
    </Link>
  );
}
