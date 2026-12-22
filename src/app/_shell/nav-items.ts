import { Gift, House, type LucideIcon, Users } from "lucide-react";

import { personPath, ROUTES } from "@/shared/lib/routes";

export type NavItem = {
  href: string;
  label: string;
  icon: LucideIcon;
  isCurrent: boolean;
};

export function navItems(viewerId: string, pathname: string): NavItem[] {
  const mine = personPath(viewerId);

  return [
    {
      href: ROUTES.home,
      label: "Inicio",
      icon: House,
      isCurrent: pathname === ROUTES.home,
    },
    {
      href: ROUTES.people,
      label: "Amigos",
      icon: Users,
      isCurrent: pathname.startsWith(ROUTES.people) && pathname !== mine,
    },
    {
      href: mine,
      label: "Mi lista",
      icon: Gift,
      isCurrent: pathname === mine,
    },
  ];
}
