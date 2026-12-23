"use client";

import { Plus } from "lucide-react";
import { useState } from "react";

import { Button } from "@/shared/ui/actions/button";

import type { GiftClone } from "../describe-gift";
import { OwnGiftSheet } from "./own-gift-sheet";

/** Abre un regalo nuevo en la lista propia, ya completo con los datos de este. */
export function CloneGift({ viewerId, template }: GiftClone) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="mt-1">
      <Button variant="ghost" onClick={() => setIsOpen(true)}>
        <Plus aria-hidden="true" className="size-5 flex-none" />
        <span className="sr-only">Agregar {template.name} </span>A mi lista
      </Button>
      <OwnGiftSheet
        viewerId={viewerId}
        isOpen={isOpen}
        template={template}
        onClose={() => setIsOpen(false)}
      />
    </div>
  );
}
