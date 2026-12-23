import type { ReactNode } from "react";

import { PageTitle } from "./page-title";

type PageHeaderProps = { id?: string; title: string; action: ReactNode };

export function PageHeader({ id, title, action }: PageHeaderProps) {
  return (
    <div className="flex items-center justify-between gap-4">
      <PageTitle id={id}>{title}</PageTitle>
      {action}
    </div>
  );
}
