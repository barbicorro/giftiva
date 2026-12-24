import type { ReactNode } from "react";

import { PaperBanner } from "@/shared/ui/artwork/paper-banner.component";
import { Title } from "@/shared/ui/layout/title.component";

import type { ThemedUser } from "../themed-user";
import { PersonAvatar } from "./person-avatar.component";

type ProfileHeaderProps = {
  person: ThemedUser;
  title: string;
  description: string;
  action?: ReactNode;
};

export function ProfileHeader(props: ProfileHeaderProps) {
  const { person, title, description, action } = props;

  return (
    <header>
      <PaperBanner theme={person.theme} />
      <div className="page-width flex flex-wrap items-end gap-x-5 gap-y-4 max-xs:justify-between">
        <span className="relative -mt-10 flex self-start rounded-full ring-5 ring-white">
          <PersonAvatar person={person} size="lg" />
        </span>
        <div className="min-w-0 flex-1 pt-3 max-xs:order-1 max-xs:basis-full max-xs:pt-0">
          <Title as="h1">{title}</Title>
          <p className="text-ink-soft">{description}</p>
        </div>
        {action}
      </div>
    </header>
  );
}
