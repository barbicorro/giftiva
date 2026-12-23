import Link from "next/link";

import { Toast } from "@/shared/ui/overlays/toast";

import { CLAIMED_GIFTS_PATH } from "../../gifts.routes";

export function ClaimedToast({ onDone }: { onDone: () => void }) {
  return (
    <Toast onDone={onDone}>
      Quedó marcado.
      <Link href={CLAIMED_GIFTS_PATH} className="underline">
        Ver todos
      </Link>
    </Toast>
  );
}
