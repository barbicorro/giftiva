import { Gift, UserPen } from "lucide-react";
import Link from "next/link";

import { SignOutButton } from "@/modules/auth";
import { PersonAvatar, type ThemedUser } from "@/modules/users";
import { SETTINGS_PATH, personPath } from "@/modules/users/users.routes";
import { Title } from "@/shared/ui/layout/title.component";
import { Menu, MENU_ITEM } from "@/shared/ui/overlays/menu.component";

export function AccountMenu({ viewer }: { viewer: ThemedUser }) {
  return (
    <Menu
      label="Tu cuenta"
      trigger={
        <span className="flex rounded-full ring-2 ring-white">
          <PersonAvatar person={viewer} size="md" />
        </span>
      }
      triggerClassName="block rounded-full focus-visible:outline-white"
    >
      <Title
        as="p"
        variant="subtitle"
        className="truncate px-3 pt-2 pb-2.5 max-md:hidden"
      >
        {viewer.name}
      </Title>
      <Link href={personPath(viewer.id)} className={MENU_ITEM}>
        <Gift aria-hidden="true" className="size-5" />
        Mi lista
      </Link>
      <Link href={SETTINGS_PATH} className={MENU_ITEM}>
        <UserPen aria-hidden="true" className="size-5" />
        Editar perfil
      </Link>
      <SignOutButton className={MENU_ITEM} />
    </Menu>
  );
}
