"use client";

import { LoadMore } from "@/shared/ui/actions/load-more.component";
import { Skeleton } from "@/shared/ui/display/skeleton.component";
import { FormError } from "@/shared/ui/forms/form-error.component";
import { useViewMode } from "@/shared/view-mode/view-mode-provider.component";

import type { GiftsGroupSummary } from "../../domain/gift.entity";
import type { ListContext } from "../describe-audience";
import { useGiftCopy } from "../hooks/use-gift-copy";
import { useGiftEditor } from "../hooks/use-gift-editor";
import { useGiftFilter } from "../hooks/use-gift-filter";
import { useGifts } from "../hooks/use-gifts";
import { GiftForm } from "./gift-form.component";
import { GiftGroups } from "./gift-groups.component";
import { GiftsEmptyState } from "./gifts-empty-state.component";
import { GiftsToolbar } from "./gifts-toolbar.component";
import { OwnGiftSheet } from "./own-gift-sheet.component";

type GiftsTabProps = ListContext & {
  isReceived: boolean;
  summary: GiftsGroupSummary;
};

/** Las ideas o lo que ya recibió, con su propio buscador. */
export function GiftsTab({ isReceived, summary, ...context }: GiftsTabProps) {
  const { owner, viewerId } = context;
  const filter = useGiftFilter(summary.categoryIds);
  const {
    items: gifts,
    more,
    error,
    isPending,
  } = useGifts(owner.id, { ...filter.criteria, isReceived });
  const editor = useGiftEditor();
  const copy = useGiftCopy();
  const { mode } = useViewMode();
  const isMine = owner.id === viewerId;
  const hasGifts = summary.total > 0;

  return (
    <>
      {(hasGifts || !isReceived) && (
        <GiftsToolbar
          filter={filter}
          // Al historial se llega desde una idea, no agregando.
          onAdd={isReceived ? undefined : editor.create}
        />
      )}
      <FormError message={error} />
      {isPending && <Skeleton className="h-72 rounded-card" />}
      {!isPending && gifts.length === 0 && !error && (
        <GiftsEmptyState
          ownerName={owner.name}
          isMine={isMine}
          isReceived={isReceived}
          isFiltered={hasGifts}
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
    </>
  );
}
