import { Plus } from "lucide-react";
import Link from "next/link";

import { useAddGift } from "@/modules/gifts";

import type { NavItem } from "./nav-items";

const TAB =
  "flex h-17 flex-1 flex-col items-center justify-center gap-1 text-[0.6875rem] font-semibold whitespace-nowrap text-ink-soft min-[24rem]:text-xs aria-[current]:text-paper";

/** La barra de abajo, solo en el celular. */
export function TabBar({ items }: { items: NavItem[] }) {
  const addGift = useAddGift();

  return (
    <nav
      aria-label="Principal"
      className="fixed inset-x-0 bottom-0 z-20 flex border-t border-line/25 bg-white px-2 pb-[env(safe-area-inset-bottom)] md:hidden"
    >
      {items.map(({ href, label, icon: Icon, isCurrent }) => (
        <Link
          key={href}
          href={href}
          prefetch
          aria-current={isCurrent ? "page" : undefined}
          className={TAB}
        >
          <Icon aria-hidden="true" className="size-6" />
          {label}
        </Link>
      ))}
      <button type="button" onClick={addGift} className={TAB}>
        <Plus aria-hidden="true" className="size-6" />
        Agregar
      </button>
    </nav>
  );
}
