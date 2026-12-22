"use client";

import { useState } from "react";

import { InfoBlock } from "@/shared/ui/layout/info-block";

import type { Like } from "../../domain/like.entity";
import { LikeChips } from "../components/like-chips";
import { LikeForm } from "../components/like-form";
import { useLikes } from "../hooks/use-likes";

type LikesViewProps = { ownerId: string; isMine: boolean };

const EMPTY_MINE =
  "Contá qué te gusta en general: una saga, un hobby, un sabor.";
const EMPTY_THEIRS = "Todavía no agregó gustos.";

export function LikesView({ ownerId, isMine }: LikesViewProps) {
  const likes = useLikes(ownerId);
  const [editing, setEditing] = useState<{ like: Like | null } | null>(null);

  return (
    <InfoBlock title="Gustos">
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
        <LikeForm
          ownerId={ownerId}
          like={editing.like}
          onClose={() => setEditing(null)}
        />
      )}
    </InfoBlock>
  );
}
