"use client";

import Link from "next/link";
import { Suspense, useState } from "react";

import { personPath, usePeople, usePerson } from "@/modules/users";
import { Toast } from "@/shared/ui/overlays/toast";

import type { GiftTemplate } from "../../domain/gift.entity";
import { GiftForm } from "./gift-form";

type OwnGiftSheetProps = {
  viewerId: string;
  isOpen: boolean;
  template?: GiftTemplate;
  onClose: () => void;
};

/** Suma un regalo a la lista propia sin salir de la página. */
export function OwnGiftSheet(props: OwnGiftSheetProps) {
  const { viewerId, isOpen, template, onClose } = props;
  const [saved, setSaved] = useState(false);
  const owner = usePerson(viewerId);
  const people = usePeople();

  function handleSaved() {
    onClose();
    setSaved(true);
  }

  return (
    <>
      {isOpen && (
        <Suspense>
          <GiftForm
            owner={owner}
            viewerId={viewerId}
            people={people}
            template={template}
            onClose={onClose}
            onSaved={handleSaved}
          />
        </Suspense>
      )}
      {saved && (
        <Toast onDone={() => setSaved(false)}>
          Se agregó a tu lista.
          <Link href={personPath(viewerId)} className="underline">
            Verla
          </Link>
        </Toast>
      )}
    </>
  );
}
