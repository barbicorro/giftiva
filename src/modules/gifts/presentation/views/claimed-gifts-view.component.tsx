"use client";

import { useState } from "react";

import { type ThemedUser, usePeople } from "@/modules/users";
import { EmptyState } from "@/shared/ui/layout/empty-state.component";
import { Section } from "@/shared/ui/layout/section.component";
import { Stack } from "@/shared/ui/layout/stack.component";
import { useViewMode } from "@/shared/view-mode/view-mode-provider.component";
import { ViewToggle } from "@/shared/view-mode/view-toggle.component";

import type { Gift } from "../../domain/gift.entity";
import { EmptyBox } from "../components/empty-box.component";
import { GiftForm } from "../components/gift-form.component";
import { OwnGiftSheet } from "../components/own-gift-sheet.component";
import { OwnerGifts } from "../components/owner-gifts.component";
import { useClaimedGifts } from "../hooks/use-claimed-gifts";
import { useGiftCopy } from "../hooks/use-gift-copy";

type Editing = { gift: Gift; owner: ThemedUser };

/** Todo lo que quien mira avisó que va a regalar, por persona. */
export function ClaimedGiftsView({ viewerId }: { viewerId: string }) {
  const groups = useClaimedGifts();
  const people = usePeople();
  const [editing, setEditing] = useState<Editing | null>(null);
  const copy = useGiftCopy();
  const { mode } = useViewMode();
  const context = { viewerId, people };

  return (
    <>
      <Section as="h1" title="Por regalar" action={<ViewToggle />}>
        {groups.length === 0 && (
          <EmptyState illustration={<EmptyBox />}>
            Tocá “Lo regalo yo” en Novedades o en la lista de un gifter y lo vas
            a tener acá.
          </EmptyState>
        )}
        <Stack>
          {groups.map(({ owner, gifts }) => (
            <OwnerGifts
              key={owner.id}
              {...context}
              owner={owner}
              gifts={gifts}
              mode={mode}
              onCopy={copy.start}
              onEdit={(gift) => setEditing({ gift, owner })}
            />
          ))}
        </Stack>
      </Section>
      {editing && (
        <GiftForm {...context} {...editing} onClose={() => setEditing(null)} />
      )}
      {copy.template && (
        <OwnGiftSheet
          viewerId={viewerId}
          template={copy.template}
          onClose={copy.close}
        />
      )}
    </>
  );
}
