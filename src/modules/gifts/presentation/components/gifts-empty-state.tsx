import { EmptyState } from "@/shared/ui/layout/empty-state";

import { EmptyBox } from "./empty-box";

type GiftsEmptyStateProps = {
  isFiltered: boolean;
  isMine: boolean;
  ownerName: string;
};

function messageOf({ isFiltered, isMine, ownerName }: GiftsEmptyStateProps) {
  if (isFiltered) return "Ningún regalo coincide con lo que buscás.";
  return isMine
    ? "Todavía no hay regalos. Sumá el primero, aunque sea solo el nombre."
    : `${ownerName} todavía no tiene regalos. Si mencionó algo, anotalo vos.`;
}

export function GiftsEmptyState(props: GiftsEmptyStateProps) {
  return (
    <EmptyState illustration={<EmptyBox />}>{messageOf(props)}</EmptyState>
  );
}
