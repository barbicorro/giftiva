import Link from "next/link";
import { useState } from "react";

import { PersonAvatar, personPath, type ThemedUser } from "@/modules/users";
import type { ViewMode } from "@/shared/view-mode/view-mode";

import { timeAgo } from "../time-ago";

type PostHeaderProps = {
  actor: ThemedUser;
  text: string;
  createdAt: string;
  mode: ViewMode;
};

/** Quién y cuándo, en chico: lo que importa es lo que agregó. */
export function PostHeader(props: PostHeaderProps) {
  const { actor, text, createdAt, mode } = props;
  const [now] = useState(Date.now);

  return (
    <div className="flex items-center gap-2.5 text-sm leading-snug">
      {/* En una lista angosta, al lado de la foto no entran los dos. */}
      <span className={mode === "list" ? "max-sm:hidden" : undefined}>
        <PersonAvatar person={actor} size="base" />
      </span>
      <p className="min-w-0 text-ink-soft">
        <Link
          href={personPath(actor.id)}
          className="relative z-10 font-bold text-ink underline-offset-4 hover:underline"
        >
          {actor.name}
        </Link>{" "}
        {text}
        {/* El texto puede cambiar entre el servidor y el navegador. */}
        <time
          dateTime={createdAt}
          suppressHydrationWarning
          className="block text-xs first-letter:uppercase"
        >
          {timeAgo(createdAt, now)}
        </time>
      </p>
    </div>
  );
}
