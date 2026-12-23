"use client";

import type { ReactNode } from "react";

import { TitleBar } from "@/shared/ui/layout/title-bar";

import { PersonTile } from "../components/person-tile";
import { useFriends } from "../hooks/use-friends";

type PeopleViewProps = { viewerId: string; action: ReactNode };

export function PeopleView({ viewerId, action }: PeopleViewProps) {
  const people = useFriends(viewerId);

  return (
    <div className="page-width page-height">
      <TitleBar as="h1" title="Gifters" action={action} />
      <ul className="grid grid-cols-3 gap-x-4 gap-y-8 sm:grid-cols-4 lg:grid-cols-6">
        {people.map((person) => (
          <li key={person.id}>
            <PersonTile person={person} size="lg" />
          </li>
        ))}
      </ul>
      {people.length === 0 && (
        <p className="text-lg text-ink-soft">
          Por ahora estás solo vos. Invitá a alguien para ver su lista.
        </p>
      )}
    </div>
  );
}
