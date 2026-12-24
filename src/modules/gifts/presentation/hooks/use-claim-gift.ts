"use client";

import { useActionMutation } from "@/shared/hooks/use-action-mutation";
import type { Notice } from "@/shared/ui/overlays/toast.component";

import { CLAIMED_GIFTS_PATH } from "../../gifts.routes";
import { claimGiftAction } from "../actions/gifts.actions";

const CLAIMED: Notice = {
  text: "Lo regalás vos.",
  link: { href: CLAIMED_GIFTS_PATH, label: "Ver todos" },
};

export const useClaimGift = (id: string) =>
  useActionMutation((isClaimed: boolean) => claimGiftAction(id, isClaimed), {
    success: (isClaimed) =>
      isClaimed ? CLAIMED : { text: "Ya no lo regalás vos." },
  });
