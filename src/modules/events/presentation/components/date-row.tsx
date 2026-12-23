import { CalendarDays } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";

import { PersonAvatar } from "@/modules/users";
import { countdown } from "@/shared/time/countdown";
import { formatDay, formatDayWithYear } from "@/shared/time/format-day";
import { Photo } from "@/shared/ui/display/photo";

import type { CalendarEvent } from "../../domain/event.entity";
import type { DateItem } from "../dates-from";

const DAYS_IN_YEAR = 365;

type DateRowProps = {
  item: DateItem;
  /** Sin esto, el título no lleva a ningún lado. */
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
    <li className="flex items-start gap-3.5 py-3.5">
      <DateMark item={item} hasThumbnail={hasThumbnail} />
      <div className="min-w-0 flex-1">
        <p className="font-bold wrap-anywhere">
          {href ? (
            <Link href={href} className="hover:text-paper">
              {title}
            </Link>
          ) : (
            title
          )}
        </p>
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
    <PersonAvatar person={item.person} size="md" />
  ) : (
    <EventMark photoPath={hasThumbnail ? item.event.photoPath : null} />
  );
}

function EventMark({ photoPath }: Pick<CalendarEvent, "photoPath">) {
  if (photoPath) {
    return (
      <Photo
        path={photoPath}
        alt=""
        className="size-11 flex-none rounded-full"
      />
    );
  }
  return (
    <span
      aria-hidden="true"
      className="grid size-11 flex-none place-items-center rounded-full bg-paper-soft text-paper"
    >
      <CalendarDays className="size-5" />
    </span>
  );
}

/** "en 12 días, lun 4 ene". El año va solo si no es obvio. */
function whenOf({ date, daysLeft }: DateItem): string {
  if (daysLeft < 0) return formatDayWithYear(date);
  const day =
    daysLeft < DAYS_IN_YEAR ? formatDay(date) : formatDayWithYear(date);
  return `${countdown(daysLeft)}, ${day}`;
}
