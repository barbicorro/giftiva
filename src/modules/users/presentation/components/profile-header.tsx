import type { ReactNode } from "react";

import { PaperBanner } from "@/shared/ui/artwork/paper-banner";
import { PageTitle } from "@/shared/ui/layout/page-title";

import type { ThemedUser } from "../themed-user";
import { PersonAvatar } from "./person-avatar";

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
      <div className="page-width flex flex-wrap items-end gap-x-5 gap-y-4">
        <span className="relative -mt-10 flex self-start rounded-full ring-5 ring-white">
          <PersonAvatar person={person} size="lg" />
        </span>
        <div className="min-w-0 flex-1 pt-3">
          <PageTitle>{title}</PageTitle>
          <p className="text-ink-soft">{description}</p>
        </div>
        {action}
      </div>
    </header>
  );
}
