"use client";

import { useState } from "react";

import { type ThemedUser, usePeople } from "@/modules/users";
import { EmptyState } from "@/shared/ui/layout/empty-state";
import { Section } from "@/shared/ui/layout/section";
import { Stack } from "@/shared/ui/layout/stack";
import { useViewMode } from "@/shared/view-mode/view-mode-provider";
import { ViewToggle } from "@/shared/view-mode/view-toggle";

import type { Gift } from "../../domain/gift.entity";
import { EmptyBox } from "../components/empty-box";
import { FriendGiftResult } from "../components/friend-gift-result";
import { GiftForm } from "../components/gift-form";
import { OwnerGifts } from "../components/owner-gifts";
import { useClaimedGifts } from "../hooks/use-claimed-gifts";
import { useFriendGift } from "../hooks/use-friend-gift";

type Editing = { gift: Gift; owner: ThemedUser };

/** Todo lo que quien mira avisó que va a regalar, por persona. */
export function ClaimedGiftsView({ viewerId }: { viewerId: string }) {
  const groups = useClaimedGifts();
  const people = usePeople();
  const [editing, setEditing] = useState<Editing | null>(null);
  const friendGift = useFriendGift();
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
              {...friendGift.handlers}
              onEdit={(gift) => setEditing({ gift, owner })}
            />
          ))}
        </Stack>
      </Section>
      {editing && (
        <GiftForm {...context} {...editing} onClose={() => setEditing(null)} />
      )}
      <FriendGiftResult viewerId={viewerId} {...friendGift.result} />
    </>
  );
}
