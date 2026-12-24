"use client";

import { UserMinus } from "lucide-react";

import { ConfirmMenu } from "@/shared/ui/overlays/confirm-menu.component";

import type { User } from "../../domain/user.entity";
import { useRemoveFriend } from "../hooks/use-remove-friend";

export function FriendMenu({ friend }: { friend: User }) {
  const { mutate, isPending, error } = useRemoveFriend();

  return (
    <ConfirmMenu
      label={`Opciones de ${friend.name}`}
      icon={UserMinus}
      action="Dejar de ser gifters"
      title={`¿Dejar de ser gifters con ${friend.name}?`}
      note="Ninguno va a ver la lista del otro. Para volver, hace falta una invitación."
      confirmLabel="Dejar"
      pendingLabel="Dejando…"
      isPending={isPending}
      error={error}
      onConfirm={() => mutate(friend.id)}
    />
  );
}
