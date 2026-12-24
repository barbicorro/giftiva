import { Plus } from "lucide-react";
import Link from "next/link";

import { useAddGift } from "@/modules/gifts";
import { cx } from "@/shared/styles/cx";

import type { NavItem } from "./nav-items";

const TAB =
  "flex h-17 flex-1 flex-col items-center justify-center gap-1 text-[0.6875rem] font-semibold whitespace-nowrap text-ink-soft xs:text-xs aria-[current]:text-paper";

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
      <AddTab onClick={addGift} />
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
      className={TAB}
    >
      <Icon aria-hidden="true" className="size-6" />
      {label}
    </Link>
  );
}

/** Sobresale de la barra, y el borde de la barra lo rodea. */
function AddTab({ onClick }: { onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cx("group active:opacity-100", TAB)}
    >
      {/* Ocupa lo mismo que un ícono, así el texto queda en línea con los demás. */}
      <span className="relative size-6">
        <span className="absolute -bottom-1.5 left-1/2 size-17 -translate-x-1/2 rounded-full border border-line/25 bg-white [clip-path:inset(0_0_--spacing(10.5)_0)]" />
        <span className="absolute bottom-0 left-1/2 grid size-14 -translate-x-1/2 place-items-center rounded-full bg-linear-to-b from-paper to-paper-dark text-white shadow-lg shadow-paper/30 transition-transform group-active:scale-90">
          <Plus aria-hidden="true" className="size-7" />
        </span>
      </span>
      Agregar
    </button>
  );
}
