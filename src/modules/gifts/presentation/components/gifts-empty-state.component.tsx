import { EmptyBox } from "@/shared/ui/artwork/empty-box.component";
import { EmptyState } from "@/shared/ui/layout/empty-state.component";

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
      ? "Cuando te regalen algo o te lo compres, tocá sus tres puntos y elegí “Ya me lo regalaron” o “Ya me lo compré”."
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
