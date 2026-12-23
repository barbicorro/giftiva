"use client";

import type { ReactNode } from "react";

import { PageTitle } from "@/shared/ui/layout/page-title";

import { PersonTile } from "../components/person-tile";
import { usePeople } from "../hooks/use-people";

type PeopleViewProps = { viewerId: string; action: ReactNode };

export function PeopleView({ viewerId, action }: PeopleViewProps) {
  const people = usePeople().filter(({ id }) => id !== viewerId);

  return (
    <div className="page-width py-7 lg:py-10">
      <div className="flex items-center justify-between gap-4">
        <PageTitle>Gifters</PageTitle>
        {action}
      </div>
      <ul className="mt-8 grid grid-cols-3 gap-x-4 gap-y-8 sm:grid-cols-4 lg:grid-cols-6">
        {people.map((person) => (
          <li key={person.id}>
            <PersonTile person={person} size="lg" />
          </li>
        ))}
      </ul>
      {people.length === 0 && (
        <p className="mt-6 text-lg text-ink-soft">
          Por ahora estás solo vos. Invitá a alguien para ver su lista.
        </p>
      )}
    </div>
  );
}
