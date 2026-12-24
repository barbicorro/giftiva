"use client";

import { LoadMore } from "@/shared/ui/actions/load-more";
import { FormError } from "@/shared/ui/forms/form-error";
import { Section } from "@/shared/ui/layout/section";
import { useViewMode } from "@/shared/view-mode/view-mode-provider";
import { ViewToggle } from "@/shared/view-mode/view-toggle";

import { GiftForm } from "../components/gift-form";
import { GiftGroups } from "../components/gift-groups";
import { GiftsEmptyState } from "../components/gifts-empty-state";
import { GiftsToolbar } from "../components/gifts-toolbar";
import { OwnGiftSheet } from "../components/own-gift-sheet";
import type { ListContext } from "../describe-audience";
import { useGiftCopy } from "../hooks/use-gift-copy";
import { useGiftEditor } from "../hooks/use-gift-editor";
import { useGiftFilter } from "../hooks/use-gift-filter";
import { useGifts } from "../hooks/use-gifts";
import { useGiftsSummary } from "../hooks/use-gifts-summary";

export function GiftsView(context: ListContext) {
  const { owner, viewerId } = context;
  const { total, categoryIds } = useGiftsSummary(owner.id);
  const filter = useGiftFilter(categoryIds);
  const { items: gifts, more, error } = useGifts(owner.id, filter.criteria);
  const editor = useGiftEditor();
  const copy = useGiftCopy();
  const { mode } = useViewMode();
  const isMine = owner.id === viewerId;

  return (
    <Section
      as="h2"
      title="Ideas de regalo"
      count={total}
      action={<ViewToggle />}
    >
      <GiftsToolbar isMine={isMine} filter={filter} onAdd={editor.create} />
      <FormError message={error} />
      {gifts.length === 0 && !error && (
        <GiftsEmptyState
          ownerName={owner.name}
          isMine={isMine}
          isFiltered={total > 0}
        />
      )}
      <GiftGroups
        {...context}
        gifts={gifts}
        mode={mode}
        onCopy={copy.start}
        onEdit={editor.edit}
      />
      <LoadMore {...more} />
      {editor.isOpen && (
        <GiftForm
          {...context}
          gift={editor.gift}
          template={{ categoryId: filter.selectedIds[0] }}
          onClose={editor.close}
        />
      )}
      {copy.template && (
        <OwnGiftSheet
          viewerId={viewerId}
          template={copy.template}
          onClose={copy.close}
        />
      )}
    </Section>
  );
}
