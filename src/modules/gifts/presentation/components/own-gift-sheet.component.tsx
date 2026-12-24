"use client";

import { usePeople, usePerson } from "@/modules/users";

import type { GiftTemplate } from "../../domain/gift.entity";
import { GiftForm } from "./gift-form.component";

type OwnGiftSheetProps = {
  viewerId: string;
  template?: GiftTemplate;
  onClose: () => void;
};

/** Suma un regalo a la lista propia sin salir de la página. */
export function OwnGiftSheet(props: OwnGiftSheetProps) {
  const owner = usePerson(props.viewerId);
  const people = usePeople();

  return <GiftForm {...props} owner={owner} people={people} />;
}
