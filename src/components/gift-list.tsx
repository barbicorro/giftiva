"use client";

import { useState } from "react";

import type { Gift } from "@/lib/data";

import { GiftBox } from "./gift-box";
import { GiftForm } from "./gift-form";

/** `note` dice quién lo anotó, si no fue el dueño de la lista. */
type ListedGift = Gift & {
  canEdit: boolean;
  note: { text: string; color: string; background: string } | null;
};

export function GiftList({
  gifts,
  ownerId,
  ownerName,
  isMine,
}: {
  gifts: ListedGift[];
  ownerId: string;
  ownerName: string;
  isMine: boolean;
}) {
  const [open, setOpen] = useState<"new" | string | null>(null);
  const editing = gifts.find((gift) => gift.id === open);

  return (
    <section
      aria-labelledby="regalos"
      className="px-5 pt-8 pb-[calc(7rem+env(safe-area-inset-bottom))] lg:p-0"
    >
      <div className="flex min-h-14.5 items-center justify-between gap-4 max-lg:min-h-0">
        <h2 id="regalos" className="title">
          Regalos
        </h2>
        <button
          type="button"
          className="btn add-gift"
          onClick={() => setOpen("new")}
        >
          {isMine ? "Agregar regalo" : `Anotar un regalo para ${ownerName}`}
        </button>
      </div>

      {gifts.length === 0 && (
        <div className="flex flex-col items-center gap-3.5 px-5 pt-7 text-center">
          <EmptyBox />
          <p className="max-w-75 text-lg text-balance">
            {isMine
              ? "Todavía no hay regalos. Sumá el primero, aunque sea solo el nombre."
              : `${ownerName} todavía no tiene regalos. Si mencionó algo, anotalo vos.`}
          </p>
        </div>
      )}

      <ul className="mt-4.5 flex flex-col gap-6">
        {gifts.map((gift) => (
          <li key={gift.id} className="flex items-start gap-4">
            <GiftBox giftId={gift.id} />
            <GiftDetails gift={gift} onEdit={() => setOpen(gift.id)} />
          </li>
        ))}
      </ul>

      {(open === "new" || editing) && (
        <GiftForm
          key={open}
          gift={editing}
          ownerId={ownerId}
          ownerName={ownerName}
          isMine={isMine}
          onClose={() => setOpen(null)}
        />
      )}
    </section>
  );
}

/** Null si el link no sirve: la base acepta algunos que la app rechaza. */
function storeOf(url: string): string | null {
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return null;
  }
}

function GiftDetails({
  gift,
  onEdit,
}: {
  gift: ListedGift;
  onEdit: () => void;
}) {
  const store = gift.url && storeOf(gift.url);

  return (
    <div className="min-w-0 flex-1">
      <div className="flex items-start justify-between gap-1">
        <h3 className="pt-0.5 text-[1.1875rem] leading-tight font-bold wrap-anywhere">
          {gift.name}
        </h3>
        {gift.canEdit && (
          <button
            type="button"
            aria-label={`Editar ${gift.name}`}
            className="-my-2 -mr-3 grid size-11 flex-none place-items-center"
            onClick={onEdit}
          >
            <Pencil className="size-5" />
          </button>
        )}
      </div>
      {gift.reason && (
        <p className="mt-1 whitespace-pre-line wrap-anywhere">{gift.reason}</p>
      )}
      {gift.note && (
        <p
          className="mt-2 inline-flex max-w-full items-center gap-1.5 rounded-lg px-2.5 py-0.5 text-sm font-bold wrap-anywhere"
          style={{ color: gift.note.color, background: gift.note.background }}
        >
          <Pencil className="size-3.5 flex-none" />
          {gift.note.text}
        </p>
      )}
      {gift.url && store && (
        <div>
          <a
            href={gift.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Ver ${gift.name} en ${store}`}
            className="inline-flex min-h-11 max-w-full items-center gap-2 font-bold text-(--paper) underline underline-offset-4"
          >
            <span className="truncate">{store}</span>
            <svg
              aria-hidden="true"
              viewBox="0 0 12 12"
              className="size-3 flex-none"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M2 10L10 2M4 2h6v6" />
            </svg>
          </a>
        </div>
      )}
    </div>
  );
}

function Pencil({ className }: { className: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 20 20"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M3 17l1-4L13.5 3.5a1.8 1.8 0 0 1 2.6 0l.4.4a1.8 1.8 0 0 1 0 2.6L7 16zM11.5 5.5l3 3" />
    </svg>
  );
}

function EmptyBox() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 132 116"
      className="w-33 text-(--paper)"
      fill="none"
      stroke="currentColor"
      strokeWidth="4"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeDasharray="9 8"
    >
      <rect x="20" y="52" width="92" height="60" rx="6" />
      <rect x="12" y="34" width="108" height="20" rx="6" />
      <path d="M66 34v78M66 32C56 4 28 8 36 24c4 8 20 9 30 8zM66 32C76 4 104 8 96 24c-4 8-20 9-30 8z" />
    </svg>
  );
}
