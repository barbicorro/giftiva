import type { ReactNode } from "react";

import { THEMES, themeStyle } from "@/shared/theme/theme";
import { Bow } from "@/shared/ui/artwork/bow.component";
import { Logo } from "@/shared/ui/artwork/logo.component";
import { WrappingPaper } from "@/shared/ui/artwork/wrapping-paper.component";

import { Title } from "./title.component";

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
          <p className="text-4xl leading-none text-paper">
            <Logo ribbon="white" />
          </p>
          <Title as="h1" variant="subtitle" className="mt-2">
            {title}
          </Title>
          <p className="text-ink-soft">{note}</p>
        </div>
        {children}
      </div>
    </main>
  );
}
