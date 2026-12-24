"use client";

import { usePathname } from "next/navigation";
import { type ReactNode, ViewTransition } from "react";

import { NewGift, useAddGift } from "@/modules/gifts";
import { usePeople, usePerson } from "@/modules/users";
import { personPath } from "@/modules/users/users.routes";
import { themeStyle } from "@/shared/theme/theme";
import { ThemeProvider } from "@/shared/theme/theme-context";

import { navItems } from "./nav-items";
import { TabBar } from "./tab-bar.component";
import { TopBar } from "./top-bar.component";

type AppShellProps = { viewerId: string; children: ReactNode };

export function AppShell({ viewerId, children }: AppShellProps) {
  const pathname = usePathname();
  const people = usePeople();
  const viewer = usePerson(viewerId);
  // En la lista de alguien, toda la app se envuelve en su papel.
  const owner = people.find(({ id }) => personPath(id) === pathname) ?? viewer;
  const { theme } = owner;
  const addGift = useAddGift(owner.id !== viewerId);
  const items = navItems(viewerId, pathname);
  const isTab = items.some(({ href }) => href === pathname);

  return (
    <ThemeProvider value={theme}>
      <div
        style={themeStyle(theme)}
        className="flex flex-1 flex-col pb-[calc(--spacing(17)+var(--gesture-bar-max))] md:pb-0"
      >
        <meta name="theme-color" content={theme.paper} />
        <TopBar
          viewer={viewer}
          items={items}
          hasBack={!isTab}
          onAdd={addGift}
        />
        {/* Con otra dirección es otra pantalla: una entra y la otra sale. */}
        <ViewTransition
          key={pathname}
          default="none"
          enter={isTab ? "tab-screen" : "inner-screen"}
          exit={isTab ? "tab-screen" : "inner-screen"}
        >
          <main
            data-inner-screen={isTab ? undefined : ""}
            className="flex flex-1 flex-col bg-white"
          >
            {children}
          </main>
        </ViewTransition>
        <TabBar items={items} onAdd={addGift} />
        <NewGift viewerId={viewerId} />
      </div>
    </ThemeProvider>
  );
}
