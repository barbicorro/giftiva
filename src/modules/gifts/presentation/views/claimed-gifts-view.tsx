"use client";

import { Suspense, useState } from "react";

import { type ThemedUser, usePeople } from "@/modules/users";
import { EmptyState } from "@/shared/ui/layout/empty-state";
import { PageTitle } from "@/shared/ui/layout/page-title";
import { useViewMode } from "@/shared/view-mode/view-mode-provider";
import { ViewToggle } from "@/shared/view-mode/view-toggle";

import type { Gift } from "../../domain/gift.entity";
import { EmptyBox } from "../components/empty-box";
import { GiftForm } from "../components/gift-form";
import { OwnerGifts } from "../components/owner-gifts";
import { useClaimedGifts } from "../hooks/use-claimed-gifts";

type Editing = { gift: Gift; owner: ThemedUser };

/** Todo lo que quien mira avisó que va a regalar, por persona. */
export function ClaimedGiftsView({ viewerId }: { viewerId: string }) {
  const groups = useClaimedGifts();
  const people = usePeople();
  const [editing, setEditing] = useState<Editing | null>(null);
  const { mode } = useViewMode();
  const context = { viewerId, people };

  return (
    <div className="page-width py-7 lg:py-10">
      <div className="flex items-center justify-between gap-4">
        <PageTitle>Por regalar</PageTitle>
        <ViewToggle />
      </div>
      {groups.length === 0 && (
        <EmptyState illustration={<EmptyBox />}>
          Tocá “Lo regalo yo” en la lista de un gifter y lo vas a tener acá.
        </EmptyState>
      )}
      {groups.map(({ owner, gifts }) => (
        <OwnerGifts
          key={owner.id}
          {...context}
          owner={owner}
          gifts={gifts}
          mode={mode}
          onEdit={(gift) => setEditing({ gift, owner })}
        />
      ))}
      {editing && (
        <Suspense>
          <GiftForm
            {...context}
            {...editing}
            onClose={() => setEditing(null)}
          />
        </Suspense>
      )}
    </div>
  );
}
