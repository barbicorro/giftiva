import type { Theme } from "@/shared/theme/theme";

import { Bow } from "./bow.component";
import { WrappingPaper } from "./wrapping-paper.component";

/** El papel de alguien, con su cinta y su moño. Uno solo por pantalla. */
export function PaperBanner({ theme }: { theme: Theme }) {
  return (
    <div
      aria-hidden="true"
      className="relative isolate h-28 overflow-hidden sm:h-36"
    >
      <WrappingPaper theme={theme} />
      <div className="page-width relative h-full">
        <div className="relative ml-auto h-full w-7 bg-ribbon sm:mr-12">
          <Bow
            color={theme.ribbon}
            tail={theme.ribbonDark}
            className="absolute top-1/2 left-1/2 size-24 max-w-none -translate-1/2"
          />
        </div>
      </div>
    </div>
  );
}
