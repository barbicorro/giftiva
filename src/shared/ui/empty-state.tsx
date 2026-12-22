import type { ReactNode } from "react";

type EmptyStateProps = {
  illustration?: ReactNode;
  children: ReactNode;
};

export function EmptyState({ illustration, children }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center gap-3.5 px-5 py-7 text-center">
      {illustration}
      <div className="max-w-75 text-lg text-balance">{children}</div>
    </div>
  );
}
