import { type ReactNode, useId } from "react";

import { Title } from "./title.component";

type SectionProps = {
  /** El nivel del título: `h1` una vez por página. */
  as: "h1" | "h2" | "h3";
  title: string;
  action?: ReactNode;
  children: ReactNode;
};

/** Una parte de la página, con su título y su acción al costado. */
export function Section(props: SectionProps) {
  const { as, title, action, children } = props;
  const titleId = useId();

  return (
    <section aria-labelledby={titleId} className="min-w-0">
      <div className="mb-4 flex min-h-11 items-center justify-between gap-4">
        <Title as={as} id={titleId}>
          {title}
        </Title>
        {action && <div className="flex-none">{action}</div>}
      </div>
      {children}
    </section>
  );
}
