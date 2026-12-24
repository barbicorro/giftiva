import { EmptyState } from "@/shared/ui/layout/empty-state.component";

import { EmptyBox } from "./empty-box.component";

type GiftsEmptyStateProps = {
  isFiltered: boolean;
  isMine: boolean;
  isReceived: boolean;
  ownerName: string;
};

function messageOf(props: GiftsEmptyStateProps) {
  const { isFiltered, isMine, isReceived, ownerName } = props;
  if (isFiltered) return "Ningún regalo coincide con lo que buscás.";
  if (isReceived) {
    return isMine
      ? "Cuando te regalen algo o te lo compres, marcalo en sus tres puntos y queda acá."
      : `Acá vas a ver lo que ya le regalaron a ${ownerName}, para inspirarte.`;
  }
  return isMine
    ? "Todavía no hay regalos. Agregá el primero, aunque sea solo el nombre."
    : `${ownerName} todavía no tiene regalos. Si mencionó algo, agregalo vos.`;
}

export function GiftsEmptyState(props: GiftsEmptyStateProps) {
  return (
    <EmptyState illustration={<EmptyBox />}>{messageOf(props)}</EmptyState>
  );
}
