import Link from "next/link";
import { useState } from "react";

import { personPath } from "@/core/lib/routes";
import { timeAgo } from "@/core/lib/time-ago";
import { PersonAvatar, type ThemedUser } from "@/modules/users";

type PostHeaderProps = { actor: ThemedUser; text: string; createdAt: string };

export function PostHeader({ actor, text, createdAt }: PostHeaderProps) {
  const [now] = useState(Date.now);

  return (
    <div className="flex items-center gap-3">
      <PersonAvatar person={actor} size="md" />
      <p className="min-w-0 leading-snug">
        <Link
          href={personPath(actor.id)}
          className="font-bold underline-offset-4 hover:underline"
        >
          {actor.name}
        </Link>{" "}
        {text}
        {/* El texto puede cambiar entre el servidor y el navegador. */}
        <time
          dateTime={createdAt}
          suppressHydrationWarning
          className="block text-sm text-ink-soft"
        >
          {timeAgo(createdAt, now)}
        </time>
      </p>
    </div>
  );
}
