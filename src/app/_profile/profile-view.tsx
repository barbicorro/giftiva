"use client";

import { UserPen } from "lucide-react";

import { GiftsView, useGiftsSummary } from "@/modules/gifts";
import { useLikes } from "@/modules/likes";
import {
  FriendMenu,
  ProfileHeader,
  summaryOf,
  usePeople,
  usePerson,
} from "@/modules/users";
import { SETTINGS_PATH } from "@/modules/users/users.routes";
import { themeStyle } from "@/shared/theme/theme";
import { ButtonLink } from "@/shared/ui/actions/button-link";

import { AboutPerson } from "./about-person";

type ProfileViewProps = { personId: string; viewerId: string };

export function ProfileView({ personId, viewerId }: ProfileViewProps) {
  const people = usePeople();
  const person = usePerson(personId);
  const { total } = useGiftsSummary(personId);
  const likes = useLikes(personId);
  const isMine = personId === viewerId;

  return (
    <div style={themeStyle(person.theme)}>
      <ProfileHeader
        person={person}
        eyebrow={isMine ? "Tu lista" : "Esta es la lista de"}
        summary={summaryOf(total, likes.length)}
        action={isMine ? <EditProfileLink /> : <FriendMenu friend={person} />}
      />
      <div className="page-width grid gap-8 py-7 lg:grid-cols-[1fr_20rem] lg:gap-12 lg:py-10">
        <AboutPerson person={person} isMine={isMine} />
        <GiftsView owner={person} people={people} viewerId={viewerId} />
      </div>
    </div>
  );
}

function EditProfileLink() {
  return (
    <ButtonLink
      href={SETTINGS_PATH}
      variant="secondary"
      className="w-full sm:w-auto"
    >
      <UserPen aria-hidden="true" className="size-5" />
      Editar perfil
    </ButtonLink>
  );
}
