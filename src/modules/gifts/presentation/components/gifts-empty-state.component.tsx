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
  if (isFiltered) return "No hay regalos que coincidan";
  if (isReceived) {
    return isMine
      ? "No tenés regalos pasados"
      : `${ownerName} no tiene regalos pasados`;
  }
  return isMine ? "Agregá tu primer regalo" : `${ownerName} no tiene regalos`;
}

export function GiftsEmptyState(props: GiftsEmptyStateProps) {
  return (
    <EmptyState illustration={<EmptyBox />}>{messageOf(props)}</EmptyState>
  );
}
