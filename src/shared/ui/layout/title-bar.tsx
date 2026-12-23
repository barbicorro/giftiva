import type { ReactNode } from "react";

import { Title } from "./title";

type TitleBarProps = {
  as: "h1" | "h2";
  id?: string;
  title: string;
  /** Cuántas cosas hay abajo. */
  count?: number;
  action?: ReactNode;
};

/** El título de una página o sección, con su acción al costado. */
export function TitleBar(props: TitleBarProps) {
  const { as, id, title, count, action } = props;

  return (
    <div className="mb-heading flex min-h-11 items-center justify-between gap-4">
      <Title as={as} id={id}>
        {title}
        {Boolean(count) && (
          <span className="ml-2.5 font-sans text-subtitle font-semibold text-ink-soft">
            {count}
          </span>
        )}
      </Title>
      {action && <div className="flex-none">{action}</div>}
    </div>
  );
}
