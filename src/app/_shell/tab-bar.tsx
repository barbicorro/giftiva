import { Plus } from "lucide-react";
import Link from "next/link";

import { useAddGift } from "@/modules/gifts";

import type { NavItem } from "./nav-items";

/** La barra de abajo, solo en el celular. Agregar va al medio. */
export function TabBar({ items }: { items: NavItem[] }) {
  const addGift = useAddGift();
  const middle = items.length / 2;

  return (
    <nav
      aria-label="Principal"
      className="bottom-bar fixed inset-x-0 z-20 flex border-t border-line/25 bg-white px-2 [view-transition-name:tab-bar] md:hidden"
    >
      {items.slice(0, middle).map((item) => (
        <Tab key={item.href} item={item} />
      ))}
      <button
        type="button"
        aria-label="Agregar regalo"
        onClick={addGift}
        className="grid h-17 flex-1 place-items-center"
      >
        <span className="grid size-12 place-items-center rounded-full bg-paper text-white">
          <Plus aria-hidden="true" className="size-6" />
        </span>
      </button>
      {items.slice(middle).map((item) => (
        <Tab key={item.href} item={item} />
      ))}
    </nav>
  );
}

function Tab({ item }: { item: NavItem }) {
  const { href, label, icon: Icon, isCurrent } = item;

  return (
    <Link
      href={href}
      prefetch
      aria-current={isCurrent ? "page" : undefined}
      className="flex h-17 flex-1 flex-col items-center justify-center gap-1 text-[0.6875rem] font-semibold whitespace-nowrap text-ink-soft xs:text-xs aria-[current]:text-paper"
    >
      <Icon aria-hidden="true" className="size-6" />
      {label}
    </Link>
  );
}
