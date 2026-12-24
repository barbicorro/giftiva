"use client";

import { useState } from "react";

import { cx } from "@/shared/styles/cx";
import { timeAgo } from "@/shared/time/time-ago";

type TimeAgoProps = { date: string; className?: string };

export function TimeAgo({ date, className }: TimeAgoProps) {
  const [now] = useState(Date.now);

  return (
    <time
      dateTime={date}
      // El texto puede cambiar entre el servidor y el navegador.
      suppressHydrationWarning
      className={cx("block text-ink-faint first-letter:uppercase", className)}
    >
      {timeAgo(date, now)}
    </time>
  );
}
