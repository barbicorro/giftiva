import { Plus } from "lucide-react";

import { Chip, ChipButton } from "@/shared/ui/display/chip.component";
import { EntityIcon } from "@/shared/ui/display/entity-icon.component";

import type { Like } from "../../domain/like.entity";

type LikeChipsProps = {
  likes: Like[];
  isMine: boolean;
  onAdd: () => void;
  onEdit: (like: Like) => void;
};

export function LikeChips({ likes, isMine, onAdd, onEdit }: LikeChipsProps) {
  return (
    <ul className="flex flex-wrap gap-2 empty:hidden">
      {likes.map((like) => (
        <li key={like.id} className="max-w-full">
          <LikeChip like={like} onEdit={isMine ? onEdit : undefined} />
        </li>
      ))}
      {isMine && (
        <li>
          <ChipButton
            tone="dashed"
            aria-label="Agregar algo que te gusta"
            icon={<Plus aria-hidden="true" className="size-5" />}
            onClick={onAdd}
          >
            Agregar
          </ChipButton>
        </li>
      )}
    </ul>
  );
}

type LikeChipProps = { like: Like; onEdit?: (like: Like) => void };

function LikeChip({ like, onEdit }: LikeChipProps) {
  const icon = like.icon && <EntityIcon icon={like.icon} />;
  if (!onEdit) return <Chip icon={icon}>{like.label}</Chip>;

  return (
    <ChipButton
      icon={icon}
      aria-label={`Editar ${like.label}`}
      onClick={() => onEdit(like)}
    >
      {like.label}
    </ChipButton>
  );
}
