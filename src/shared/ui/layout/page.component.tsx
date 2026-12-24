import type { ReactNode } from "react";

import { Stack } from "./stack.component";

/** El contenido de una página. Es igual en todas, por eso no recibe clases. */
export function Page({ children }: { children: ReactNode }) {
  return (
    <div className="page-width py-7 lg:py-10">
      <Stack>{children}</Stack>
    </div>
  );
}
