"use client";

import type { ReactNode } from "react";

import { Section } from "@/shared/ui/layout/section.component";

import { PersonTile } from "../components/person-tile.component";
import { useFriends } from "../hooks/use-friends";

type PeopleViewProps = { viewerId: string; action: ReactNode };

export function PeopleView({ viewerId, action }: PeopleViewProps) {
  const people = useFriends(viewerId);

  return (
    <Section as="h1" title="Gifters" action={action}>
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
    </Section>
  );
}
