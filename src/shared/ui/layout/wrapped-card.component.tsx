import type { ReactNode } from "react";

import { THEMES, themeStyle } from "@/shared/theme/theme";
import { Bow } from "@/shared/ui/artwork/bow.component";
import { Logo } from "@/shared/ui/artwork/logo.component";
import { WrappingPaper } from "@/shared/ui/artwork/wrapping-paper.component";

const theme = THEMES[0];

type WrappedCardProps = {
  /** Una sola línea. El título a la vista es el logo. */
  intro: string;
  children: ReactNode;
};

/** Una pantalla entera, sin menú: un regalo envuelto con el contenido adentro. */
export function WrappedCard({ intro, children }: WrappedCardProps) {
  return (
    <main
      data-full-paper
      style={themeStyle(theme)}
      className="relative grid min-h-dvh flex-1 grid-rows-[1fr_auto_1fr] justify-items-center overflow-hidden px-5 py-1.5"
    >
      <meta name="theme-color" content={theme.paper} />
      <WrappingPaper theme={theme} />
      <div
        aria-hidden="true"
        className="absolute inset-y-0 left-1/2 w-10.5 -translate-x-1/2 bg-ribbon"
      />
      {/* La tarjeta va al medio. El moño usa el alto que queda arriba. */}
      <div className="relative -mb-4 min-h-4 w-full">
        <Bow
          color={theme.ribbon}
          tail={theme.ribbonDark}
          className="absolute bottom-0 h-full max-h-44 w-full"
        />
      </div>
      <div className="relative w-full max-w-sm rounded-panel bg-white p-5">
        <div className="mb-3 text-center text-balance">
          <p className="text-3xl leading-none xs:text-4xl">
            <Logo tone="onWhite" />
          </p>
          <h1 className="mt-2 wrap-anywhere text-ink-soft">{intro}</h1>
        </div>
        {children}
      </div>
    </main>
  );
}
