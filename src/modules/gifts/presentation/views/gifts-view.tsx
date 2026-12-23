"use client";

import { Suspense } from "react";

import type { ThemedUser } from "@/modules/users";
import { LoadMore } from "@/shared/ui/actions/load-more";
import { FormError } from "@/shared/ui/forms/form-error";
import { SectionHeading } from "@/shared/ui/layout/section-heading";
import { useViewMode } from "@/shared/view-mode/view-mode-provider";
import { ViewToggle } from "@/shared/view-mode/view-toggle";

import { GiftForm } from "../components/gift-form";
import { GiftGroups } from "../components/gift-groups";
import { GiftsEmptyState } from "../components/gifts-empty-state";
import { GiftsToolbar } from "../components/gifts-toolbar";
import { useGiftEditor } from "../hooks/use-gift-editor";
import { useGiftFilter } from "../hooks/use-gift-filter";
import { useGifts } from "../hooks/use-gifts";
import { useGiftsSummary } from "../hooks/use-gifts-summary";
import { useRevealGift } from "../hooks/use-reveal-gift";

type GiftsViewProps = {
  owner: ThemedUser;
  people: ThemedUser[];
  viewerId: string;
};

export function GiftsView(context: GiftsViewProps) {
  const { owner, viewerId } = context;
  const { total, categoryIds } = useGiftsSummary(owner.id);
  const filter = useGiftFilter(categoryIds);
  const { items: gifts, more, error } = useGifts(owner.id, filter.criteria);
  const editor = useGiftEditor();
  const { mode } = useViewMode();
  const isMine = owner.id === viewerId;
  useRevealGift(more);

  return (
    <section aria-labelledby="regalos">
      <SectionHeading
        id="regalos"
        title="Ideas de regalo"
        count={total}
        action={<ViewToggle />}
      />
      <GiftsToolbar isMine={isMine} filter={filter} onAdd={editor.create} />
      <FormError message={error} />
      {gifts.length === 0 && !error && (
        <GiftsEmptyState
          ownerName={owner.name}
          isMine={isMine}
          isFiltered={total > 0}
        />
      )}
      <GiftGroups {...context} gifts={gifts} mode={mode} onEdit={editor.edit} />
      <LoadMore {...more} />
      {editor.isOpen && (
        <Suspense>
          <GiftForm
            {...context}
            gift={editor.gift}
            template={{ categoryId: filter.selectedIds[0] }}
            onClose={editor.close}
          />
        </Suspense>
      )}
    </section>
  );
}
