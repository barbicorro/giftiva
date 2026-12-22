import { Plus } from "lucide-react";
import Link from "next/link";

import { HOME_PATH } from "@/modules/auth/auth.routes";
import { newGiftPath } from "@/modules/gifts/gifts.routes";
import type { ThemedUser } from "@/modules/users";
import { ButtonLink } from "@/shared/ui/actions/button-link";

import { AccountMenu } from "./account-menu";
import type { NavItem } from "./nav-items";

type TopBarProps = { viewer: ThemedUser; items: NavItem[] };

export function TopBar({ viewer, items }: TopBarProps) {
  return (
    <header className="sticky top-0 z-20 bg-paper pt-[env(safe-area-inset-top)] text-white">
      <div className="page-width flex h-15 items-center gap-8 md:h-17">
        <Link
          href={HOME_PATH}
          className="font-display text-2xl focus-visible:outline-white"
        >
          Giftiva
        </Link>
        <nav aria-label="Principal" className="hidden h-full gap-1 md:flex">
          {items.map((item) => (
            <TopLink key={item.href} item={item} />
          ))}
        </nav>
        <div className="ml-auto flex items-center gap-4">
          <ButtonLink
            href={newGiftPath(viewer.id)}
            variant="inverse"
            className="max-md:hidden"
          >
            <Plus aria-hidden="true" className="size-5" />
            Agregar regalo
          </ButtonLink>
          <AccountMenu viewer={viewer} />
        </div>
      </div>
    </header>
  );
}

function TopLink({ item }: { item: NavItem }) {
  return (
    <Link
      href={item.href}
      prefetch
      aria-current={item.isCurrent ? "page" : undefined}
      className="relative flex items-center px-3.5 font-semibold after:absolute after:inset-x-3.5 after:bottom-0 after:h-1 after:rounded-t-full hover:after:bg-white/50 focus-visible:outline-white aria-[current]:after:bg-ribbon"
    >
      {item.label}
    </Link>
  );
}
