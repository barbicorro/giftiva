import { Lock } from "lucide-react";

import { PersonAvatar } from "@/modules/users";
import { cx } from "@/shared/styles/cx";

import type { GiftAudience } from "../describe-gift";
import { PhotoBadge } from "./photo-badge.component";

/** Los que entran sobre la foto de la vista de lista en el celular. */
const FACES_MAX = 2;

const FACE = "rounded-full shadow-md -ml-2";

/** Quién ve el regalo, de un vistazo y sobre su foto. */
export function AudienceBadge({ audience }: { audience: GiftAudience }) {
  const { text, viewers } = audience;
  // El primero es quien mira, que ya sabe que lo ve.
  const others = viewers.people.slice(1);
  const faces = others.slice(0, FACES_MAX);
  const rest = others.length - faces.length + viewers.hidden;
  if (faces.length + rest === 0) return <OnlyMe title={text} />;

  return (
    <span title={text} className="flex pl-2">
      <span className="sr-only">{text}</span>
      {faces.map((person) => (
        <span key={person.id} aria-hidden="true" className={FACE}>
          <PersonAvatar person={person} />
        </span>
      ))}
      {rest > 0 && (
        <span
          aria-hidden="true"
          className={cx(
            FACE,
            "grid size-7 place-items-center bg-ink text-xs font-bold text-white",
          )}
        >
          +{rest}
        </span>
      )}
    </span>
  );
}

function OnlyMe({ title }: { title: string }) {
  return (
    <PhotoBadge title={title}>
      <span className="flex items-center gap-1 px-2 whitespace-nowrap">
        <Lock className="size-3.5" />
        Solo vos
      </span>
    </PhotoBadge>
  );
}
