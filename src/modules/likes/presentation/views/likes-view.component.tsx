"use client";

import { useState } from "react";

import { InfoBlock } from "@/shared/ui/layout/info-block.component";

import type { Like } from "../../domain/like.entity";
import { LikeChips } from "../components/like-chips.component";
import { LikeForm } from "../components/like-form.component";
import { useLikes } from "../hooks/use-likes";

type LikesViewProps = { ownerId: string; isMine: boolean };

const EMPTY_MINE = "Una saga, un hobby, un sabor: lo que ayude a elegir.";
const EMPTY_THEIRS = "Todavía no contó qué le gusta.";

export function LikesView({ ownerId, isMine }: LikesViewProps) {
  const likes = useLikes(ownerId);
  const [editing, setEditing] = useState<{ like: Like | null } | null>(null);

  return (
    <InfoBlock title={isMine ? "Te gusta" : "Le gusta"}>
      {likes.length === 0 && (
        <p className="mb-3 text-ink-soft">
          {isMine ? EMPTY_MINE : EMPTY_THEIRS}
        </p>
      )}
      <LikeChips
        likes={likes}
        isMine={isMine}
        onAdd={() => setEditing({ like: null })}
        onEdit={(like) => setEditing({ like })}
      />
      {editing && (
        <LikeForm like={editing.like} onClose={() => setEditing(null)} />
      )}
    </InfoBlock>
  );
}
