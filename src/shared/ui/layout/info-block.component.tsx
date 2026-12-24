import type { ReactNode } from "react";

import { Title } from "./title.component";

type InfoBlockProps = {
  title: string;
  action?: ReactNode;
  children: ReactNode;
};

/** Un tema dentro de una tarjeta. Una línea lo separa del anterior. */
export function InfoBlock({ title, action, children }: InfoBlockProps) {
  return (
    <section className="border-t border-line/30 py-4 first:border-t-0">
      <div className="mb-1.5 flex min-h-11 items-center justify-between gap-3">
        <Title as="h3" variant="subtitle">
          {title}
        </Title>
        {action && <div className="-mr-4">{action}</div>}
      </div>
      {children}
    </section>
  );
}
