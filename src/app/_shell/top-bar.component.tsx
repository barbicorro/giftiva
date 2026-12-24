import { Plus } from "lucide-react";
import Link from "next/link";

import { HOME_PATH } from "@/modules/auth/auth.routes";
import type { ThemedUser } from "@/modules/users";
import { Button } from "@/shared/ui/actions/button.component";
import { Logo } from "@/shared/ui/artwork/logo.component";

import { AccountMenu } from "./account-menu.component";
import { BackButton } from "./back-button.component";
import type { NavItem } from "./nav-items";

type TopBarProps = {
  viewer: ThemedUser;
  items: NavItem[];
  /** En una pantalla que no está en la barra de abajo. */
  hasBack: boolean;
  onAdd: () => void;
};

export function TopBar(props: TopBarProps) {
  const { viewer, items, hasBack, onAdd } = props;

  return (
    <header className="sticky top-0 z-20 bg-paper text-white [view-transition-name:top-bar]">
      <div className="page-width flex h-15 items-center gap-4 md:h-17 lg:gap-8">
        {hasBack && <BackButton />}
        <Link href={HOME_PATH} className="text-2xl focus-visible:outline-white">
          <Logo tone="onPaper" />
        </Link>
        <nav aria-label="Principal" className="hidden h-full gap-1 md:flex">
          {items.map((item) => (
            <TopLink key={item.href} item={item} />
          ))}
        </nav>
        <div className="ml-auto flex items-center gap-4">
          <Button
            onClick={onAdd}
            variant="inverse"
            className="focus-visible:outline-white max-md:hidden"
            icon={Plus}
          >
            <span className="whitespace-nowrap">
              Agregar<span className="max-lg:hidden"> regalo</span>
            </span>
          </Button>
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
      className="relative flex items-center px-2.5 font-semibold whitespace-nowrap after:absolute after:inset-x-2.5 after:bottom-0 after:h-1 after:rounded-t-full lg:px-3.5 lg:after:inset-x-3.5 hover:after:bg-white/50 focus-visible:outline-white aria-[current]:after:bg-ribbon"
    >
      {item.label}
    </Link>
  );
}
