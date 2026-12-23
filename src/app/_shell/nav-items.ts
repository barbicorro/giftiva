import { Gift, HandHeart, House, type LucideIcon, Users } from "lucide-react";

import { HOME_PATH } from "@/modules/auth/auth.routes";
import { CLAIMED_GIFTS_PATH } from "@/modules/gifts/gifts.routes";
import { PEOPLE_PATH, personPath } from "@/modules/users/users.routes";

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
      href: HOME_PATH,
      label: "Inicio",
      icon: House,
      isCurrent: pathname === HOME_PATH,
    },
    {
      href: PEOPLE_PATH,
      label: "Gifters",
      icon: Users,
      isCurrent: pathname.startsWith(PEOPLE_PATH) && pathname !== mine,
    },
    {
      href: CLAIMED_GIFTS_PATH,
      label: "Por regalar",
      icon: HandHeart,
      isCurrent: pathname === CLAIMED_GIFTS_PATH,
    },
    {
      href: mine,
      label: "Mi lista",
      icon: Gift,
      isCurrent: pathname === mine,
    },
  ];
}
