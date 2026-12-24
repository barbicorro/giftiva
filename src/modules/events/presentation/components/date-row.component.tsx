import Link from "next/link";
import type { ReactNode } from "react";

import { PersonAvatar } from "@/modules/users";
import { countdown } from "@/shared/time/countdown";
import { formatDay, formatDayWithYear } from "@/shared/time/format-day";
import { Title } from "@/shared/ui/layout/title.component";

import type { DateItem } from "../dates-from";
import { EventMark } from "./event-mark.component";

const DAYS_IN_YEAR = 365;

type DateRowProps = {
  item: DateItem;
  /** A dónde lleva tocar la fila. No va junto con `action`: la taparía. */
  href?: string;
  /** La foto del evento en lugar del ícono. */
  hasThumbnail?: boolean;
  action?: ReactNode;
  children?: ReactNode;
};

/** Una fecha y cuánto falta. */
export function DateRow(props: DateRowProps) {
  const { item, href, hasThumbnail = false, action, children } = props;
  const title =
    item.kind === "birthday"
      ? `Cumple de ${item.person.name}`
      : item.event.name;

  return (
    <li className="relative flex items-start gap-4 py-4 first:pt-0 last:pb-0">
      <DateMark item={item} hasThumbnail={hasThumbnail} />
      <div className="min-w-0 flex-1 pt-1.5">
        <Title as="p" variant="subtitle">
          {href ? (
            <Link
              href={href}
              className="after:absolute after:inset-0 hover:text-paper"
            >
              {title}
            </Link>
          ) : (
            title
          )}
        </Title>
        <p className="text-ink-soft first-letter:uppercase">{whenOf(item)}</p>
        {children}
      </div>
      {action}
    </li>
  );
}

type DateMarkProps = { item: DateItem; hasThumbnail: boolean };

function DateMark({ item, hasThumbnail }: DateMarkProps) {
  return item.kind === "birthday" ? (
    <PersonAvatar person={item.person} size="tile" />
  ) : (
    <EventMark photoPath={hasThumbnail ? item.event.photoPath : null} />
  );
}

/** "en 12 días, lun 4 ene". El año va solo si no es obvio. */
function whenOf({ date, daysLeft }: DateItem): string {
  if (daysLeft < 0) return formatDayWithYear(date);
  const day =
    daysLeft < DAYS_IN_YEAR ? formatDay(date) : formatDayWithYear(date);
  return `${countdown(daysLeft)}, ${day}`;
}
