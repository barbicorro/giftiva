"use client";

import { Gift } from "lucide-react";

import { newGiftPath } from "@/modules/gifts";
import { usePeople } from "@/modules/users";
import { ButtonLink } from "@/shared/ui/actions/button-link.component";

/** Para agregarle algo a quien creó el evento, a la vista o como sorpresa. */
export function HostGiftLink({ hostId }: { hostId: string }) {
  const host = usePeople().find(({ id }) => id === hostId);
  // Alguien que entró recién puede no estar todavía entre las personas.
  if (!host) return null;

  return (
    <ButtonLink
      href={newGiftPath(hostId)}
      variant="secondary"
      className="mt-2 max-w-full"
      icon={Gift}
    >
      <span className="truncate">Agregar regalo para {host.name}</span>
    </ButtonLink>
  );
}
