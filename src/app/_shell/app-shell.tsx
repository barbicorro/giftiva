"use client";

import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

import { NewGift } from "@/modules/gifts";
import { usePeople, usePerson } from "@/modules/users";
import { personPath } from "@/modules/users/users.routes";
import { themeStyle } from "@/shared/theme/theme";
import { ThemeProvider } from "@/shared/theme/theme-context";

import { navItems } from "./nav-items";
import { TabBar } from "./tab-bar";
import { TopBar } from "./top-bar";

type AppShellProps = { viewerId: string; children: ReactNode };

export function AppShell({ viewerId, children }: AppShellProps) {
  const pathname = usePathname();
  const people = usePeople();
  const viewer = usePerson(viewerId);
  // En la lista de alguien, toda la app se envuelve en su papel.
  const { theme } =
    people.find(({ id }) => personPath(id) === pathname) ?? viewer;
  const items = navItems(viewerId, pathname);

  return (
    <ThemeProvider value={theme}>
      <div
        style={themeStyle(theme)}
        className="flex flex-1 flex-col pb-[calc(--spacing(17)+var(--gesture-bar-max))] md:pb-0"
      >
        <meta name="theme-color" content={theme.paper} />
        <TopBar viewer={viewer} items={items} />
        <main className="flex flex-1 flex-col">{children}</main>
        <TabBar items={items} />
        <NewGift viewerId={viewerId} />
      </div>
    </ThemeProvider>
  );
}
