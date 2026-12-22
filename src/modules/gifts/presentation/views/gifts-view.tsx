"use client";

import type { ThemedUser } from "@/modules/users";
import { SectionHeading } from "@/shared/ui/section-heading";

import { GiftForm } from "../components/gift-form";
import { GiftList } from "../components/gift-list";
import { GiftsEmptyState } from "../components/gifts-empty-state";
import { GiftsToolbar } from "../components/gifts-toolbar";
import { useGiftEditor } from "../hooks/use-gift-editor";
import { useGiftFilter } from "../hooks/use-gift-filter";
import { useGifts } from "../hooks/use-gifts";

type GiftsViewProps = {
  owner: ThemedUser;
  people: ThemedUser[];
  viewerId: string;
};

export function GiftsView({ owner, people, viewerId }: GiftsViewProps) {
  const gifts = useGifts(owner.id);
  const filter = useGiftFilter(gifts);
  const editor = useGiftEditor(gifts);
  const isMine = owner.id === viewerId;
  const list = { ownerId: owner.id, ownerName: owner.name, isMine };

  return (
    <section aria-labelledby="regalos">
      <SectionHeading
        id="regalos"
        title="Ideas de regalo"
        count={gifts.length}
      />
      <GiftsToolbar
        isMine={isMine}
        search={filter.search}
        onSearch={filter.setSearch}
        availableIds={filter.availableIds}
        selectedIds={filter.selectedIds}
        onFilter={filter.setSelectedIds}
        onAdd={editor.create}
      />
      {filter.visible.length === 0 && (
        <GiftsEmptyState {...list} isFiltered={gifts.length > 0} />
      )}
      <GiftList
        gifts={filter.visible}
        ownerId={owner.id}
        viewerId={viewerId}
        people={people}
        onEdit={editor.edit}
      />
      {editor.isOpen && (
        <GiftForm
          {...list}
          gift={editor.gift}
          newCategoryId={filter.selectedIds[0] ?? null}
          onClose={editor.close}
        />
      )}
    </section>
  );
}
