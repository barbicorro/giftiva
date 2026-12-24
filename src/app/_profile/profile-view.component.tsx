"use client";

import { UserPen } from "lucide-react";

import { GiftsView } from "@/modules/gifts";
import {
  FriendMenu,
  ProfileHeader,
  usePeople,
  usePerson,
} from "@/modules/users";
import { SETTINGS_PATH } from "@/modules/users/users.routes";
import { themeStyle } from "@/shared/theme/theme";
import { ButtonLink } from "@/shared/ui/actions/button-link.component";
import { Page } from "@/shared/ui/layout/page.component";
import { WithAside } from "@/shared/ui/layout/with-aside.component";

import { AboutPerson } from "./about-person.component";

type ProfileViewProps = { personId: string; viewerId: string };

export function ProfileView({ personId, viewerId }: ProfileViewProps) {
  const people = usePeople();
  const person = usePerson(personId);
  const isMine = personId === viewerId;

  return (
    <div style={themeStyle(person.theme)}>
      <ProfileHeader
        person={person}
        title={isMine ? "Mi lista de regalos" : `Lista de ${person.name}`}
        action={isMine ? <EditProfileLink /> : <FriendMenu friend={person} />}
      />
      <Page>
        <WithAside aside={<AboutPerson person={person} isMine={isMine} />}>
          <GiftsView owner={person} people={people} viewerId={viewerId} />
        </WithAside>
      </Page>
    </div>
  );
}

function EditProfileLink() {
  return (
    <ButtonLink
      href={SETTINGS_PATH}
      variant="secondary"
      className="w-full max-xs:order-1 sm:w-auto"
      icon={UserPen}
    >
      Editar perfil
    </ButtonLink>
  );
}
