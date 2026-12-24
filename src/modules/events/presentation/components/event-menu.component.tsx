"use client";

import { LogOut } from "lucide-react";

import { ConfirmMenu } from "@/shared/ui/overlays/confirm-menu.component";

import type { CalendarEvent } from "../../domain/event.entity";
import { useLeaveEvent } from "../hooks/use-leave-event";

/** Para quien participa y no lo creó. */
export function EventMenu({ event }: { event: CalendarEvent }) {
  const { mutate, isPending, error } = useLeaveEvent();

  return (
    <ConfirmMenu
      label={`Opciones de ${event.name}`}
      icon={LogOut}
      action="No participar más"
      title={`¿Salir de ${event.name}?`}
      note="No lo vas a ver más. Para volver, te tienen que agregar."
      confirmLabel="Salir"
      pendingLabel="Saliendo…"
      isPending={isPending}
      error={error}
      onConfirm={() => mutate(event.id)}
    />
  );
}
