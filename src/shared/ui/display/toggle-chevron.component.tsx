import { ChevronDown } from "lucide-react";

import { cx } from "@/shared/styles/cx";

/** La flecha de lo que se abre y se cierra. */
export function ToggleChevron({ open }: { open: boolean }) {
  return (
    <ChevronDown
      aria-hidden="true"
      className={cx(
        "size-5 flex-none transition-transform",
        open && "rotate-180",
      )}
    />
  );
}
