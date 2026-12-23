"use client";

import Link from "next/link";
import { Suspense, useState } from "react";

import { personPath, usePeople, usePerson } from "@/modules/users";
import { Toast } from "@/shared/ui/overlays/toast";

import { ADD_GIFT_PARAM } from "../../gifts.routes";
import { useSheetParam } from "../hooks/use-sheet-param";
import { GiftForm } from "./gift-form";

/** Suma un regalo a la lista propia sin salir de la página. */
export function NewGift({ viewerId }: { viewerId: string }) {
  const sheet = useSheetParam(ADD_GIFT_PARAM);
  const [saved, setSaved] = useState(false);
  const owner = usePerson(viewerId);
  const people = usePeople();

  function handleSaved() {
    sheet.close();
    setSaved(true);
  }

  return (
    <>
      {sheet.isOpen && (
        <Suspense>
          <GiftForm
            owner={owner}
            viewerId={viewerId}
            people={people}
            onClose={sheet.close}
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
