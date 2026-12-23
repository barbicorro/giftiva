import { Lock, type LucideIcon, Users } from "lucide-react";

import { PersonAvatar } from "@/modules/users";

import type { Visibility } from "../../domain/gift.entity";
import type { Viewers } from "../describe-audience";
import type { GiftAudience } from "../describe-gift";

/** Los que entran sobre la foto de la vista de lista en el celular. */
const FACES_MAX = 2;

type AudienceBadgeProps = { visibility: Visibility; audience: GiftAudience };

/** Quién ve el regalo, de un vistazo y sobre su foto. */
export function AudienceBadge({ visibility, audience }: AudienceBadgeProps) {
  return (
    <span
      title={audience.text}
      className="absolute bottom-2 left-2 flex rounded-full bg-white text-xs font-semibold shadow-sm"
    >
      <span className="sr-only">{audience.text}</span>
      <span aria-hidden="true">
        <BadgeContent visibility={visibility} viewers={audience.viewers} />
      </span>
    </span>
  );
}

type BadgeContentProps = { visibility: Visibility; viewers: Viewers };

function BadgeContent({ visibility, viewers }: BadgeContentProps) {
  if (visibility === "friends") return <Label icon={Users} text="Gifters" />;
  // El primero es quien mira, que ya sabe que lo ve.
  const others = viewers.people.slice(1);
  const faces = others.slice(0, FACES_MAX);
  const rest = others.length - faces.length + viewers.hidden;
  if (faces.length + rest === 0) return <Label icon={Lock} text="Solo vos" />;

  return (
    <span className="flex items-center p-0.5">
      {faces.map((person) => (
        <span
          key={person.id}
          className="rounded-full ring-2 ring-white not-first:-ml-0.5"
        >
          <PersonAvatar person={person} size="xs" />
        </span>
      ))}
      {rest > 0 && <span className="px-1.5">+{rest}</span>}
    </span>
  );
}

function Label({ icon: Icon, text }: { icon: LucideIcon; text: string }) {
  return (
    <span className="flex h-7 items-center gap-1 px-2">
      <Icon className="size-3.5" />
      {text}
    </span>
  );
}
