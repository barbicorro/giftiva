import { Gift, UserPen } from "lucide-react";

import { SignOutButton } from "@/modules/auth";
import { PersonAvatar, type ThemedUser } from "@/modules/users";
import { SETTINGS_PATH, personPath } from "@/modules/users/users.routes";
import { Title } from "@/shared/ui/layout/title.component";
import { MenuLink } from "@/shared/ui/overlays/menu-item.component";
import { Menu } from "@/shared/ui/overlays/menu.component";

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
      <MenuLink href={personPath(viewer.id)} icon={Gift}>
        Mi lista
      </MenuLink>
      <MenuLink href={SETTINGS_PATH} icon={UserPen}>
        Editar perfil
      </MenuLink>
      <SignOutButton />
    </Menu>
  );
}
