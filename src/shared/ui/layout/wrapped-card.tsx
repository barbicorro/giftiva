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
      className="relative flex min-h-dvh flex-1 flex-col items-center justify-center overflow-hidden px-5 py-1.5"
    >
      <meta name="theme-color" content={theme.paper} />
      <WrappingPaper theme={theme} />
      <div
        aria-hidden="true"
        className="absolute inset-y-0 left-1/2 w-10.5 -translate-x-1/2 bg-ribbon"
      />
      {/* El moño ocupa el alto que sobra: se achica antes de que haya scroll. */}
      <div className="relative -mb-4 max-h-44 min-h-4 w-full flex-1">
        <Bow
          color={theme.ribbon}
          tail={theme.ribbonDark}
          className="absolute inset-0 size-full"
        />
      </div>
      <div className="relative w-full max-w-sm rounded-panel bg-white p-5">
        <div className="mb-3 text-center text-balance">
          <p className="text-4xl leading-none text-paper">
            <Logo ribbon="white" />
          </p>
          <h1 className="mt-2 text-xl leading-snug font-bold wrap-anywhere">
            {title}
          </h1>
          <p className="text-ink-soft">{note}</p>
        </div>
        {children}
      </div>
    </main>
  );
}
