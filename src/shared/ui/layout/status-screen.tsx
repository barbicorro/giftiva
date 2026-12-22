import type { ReactNode } from "react";

import { PageTitle } from "./page-title";

type StatusScreenProps = { title: string; text: string; action: ReactNode };

/** Una página que solo avisa algo, como un error. */
export function StatusScreen({ title, text, action }: StatusScreenProps) {
  return (
    <main className="mx-auto flex w-full max-w-sm flex-1 flex-col justify-center gap-4 px-5 py-16">
      <PageTitle>{title}</PageTitle>
      <p className="text-lg">{text}</p>
      {action}
    </main>
  );
}
