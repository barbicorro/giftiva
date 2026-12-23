import type { ReactNode } from "react";

type SectionHeadingProps = {
  id: string;
  title: string;
  /** Cuántas cosas hay en la sección. */
  count?: number;
  action?: ReactNode;
};

export function SectionHeading(props: SectionHeadingProps) {
  const { id, title, count, action } = props;

  return (
    <div className="mb-heading flex min-h-11 items-center justify-between gap-4">
      <h2 id={id} className="font-display text-title">
        {title}
        {Boolean(count) && (
          <span className="ml-2.5 font-sans text-lg font-semibold text-ink-soft">
            {count}
          </span>
        )}
      </h2>
      {action}
    </div>
  );
}
