"use client";

import { Ellipsis, UserMinus } from "lucide-react";
import { useState } from "react";

import { ConfirmDialog } from "@/shared/ui/overlays/confirm-dialog";
import { Menu, MENU_ITEM } from "@/shared/ui/overlays/menu";

import type { User } from "../../domain/user.entity";
import { useRemoveFriend } from "../hooks/use-remove-friend";

export function FriendMenu({ friend }: { friend: User }) {
  const [asking, setAsking] = useState(false);
  const { mutate, isPending, error } = useRemoveFriend();

  return (
    <>
      <Menu
        label="Más opciones"
        trigger={<Ellipsis aria-hidden="true" className="size-6" />}
        triggerClassName="grid size-11 place-items-center rounded-full transition-colors hover:text-paper"
      >
        <button
          type="button"
          className={MENU_ITEM}
          onClick={() => setAsking(true)}
        >
          <UserMinus aria-hidden="true" className="size-5" />
          Dejar de ser gifters
        </button>
      </Menu>
      {asking && (
        <ConfirmDialog
          title={`¿Dejar de ser gifters con ${friend.name}?`}
          note="Ninguno va a ver la lista del otro. Para volver, hace falta una invitación."
          confirmLabel="Dejar"
          pendingLabel="Dejando…"
          isPending={isPending}
          error={error}
          onConfirm={() => mutate(friend.id)}
          onClose={() => setAsking(false)}
        />
      )}
    </>
  );
}
