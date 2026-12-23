import type { ReactNode } from "react";

import { THEMES, themeStyle } from "@/shared/theme/theme";
import { Bow } from "@/shared/ui/artwork/bow";
import { Logo } from "@/shared/ui/artwork/logo";
import { WrappingPaper } from "@/shared/ui/artwork/wrapping-paper";

const theme = THEMES[0];

type WrappedCardProps = {
  title: string;
  note: string;
  children: ReactNode;
};

/** Una pantalla entera, sin menú: un regalo envuelto con el contenido adentro. */
export function WrappedCard({ title, note, children }: WrappedCardProps) {
  return (
    <main
      style={themeStyle(theme)}
      className="relative grid min-h-dvh flex-1 place-items-center overflow-hidden px-5 pt-[calc(2.5rem+env(safe-area-inset-top))] pb-[calc(2.5rem+env(safe-area-inset-bottom))]"
    >
      <meta name="theme-color" content={theme.paper} />
      <WrappingPaper theme={theme} />
      <div
        aria-hidden="true"
        className="absolute inset-y-0 left-1/2 w-10.5 -translate-x-1/2 bg-ribbon"
      />
      <div className="relative w-full max-w-sm">
        <Bow
          color={theme.ribbon}
          tail={theme.ribbonDark}
          className="mx-auto -mb-5 size-44"
        />
        <div className="relative rounded-panel bg-white px-6 pt-8.5 pb-7">
          <div className="mb-6.5 text-center text-balance">
            <p className="text-5xl leading-none text-paper">
              <Logo ribbon="white" />
            </p>
            <h1 className="mt-5 text-xl leading-snug font-bold wrap-anywhere">
              {title}
            </h1>
            <p className="mt-1 text-ink-soft">{note}</p>
          </div>
          {children}
        </div>
      </div>
    </main>
  );
}
