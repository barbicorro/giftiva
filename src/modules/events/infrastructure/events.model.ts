import type { CalendarDate } from "@/core/calendar/calendar-date";

import type { CalendarEvent, EventInput } from "../domain/event.entity";

export type EventRow = {
  id: string;
  owner_id: string;
  name: string;
  description: string | null;
  date: CalendarDate;
  is_yearly: boolean;
  guest_ids: string[];
  photo_path: string | null;
};

export const EVENT_COLUMNS =
  "id, owner_id, name, description, date, is_yearly, guest_ids, photo_path";

export const toEvent = (row: EventRow): CalendarEvent => ({
  id: row.id,
  ownerId: row.owner_id,
  name: row.name,
  description: row.description,
  date: row.date,
  isYearly: row.is_yearly,
  guestIds: row.guest_ids,
  photoPath: row.photo_path,
});

export const toEventRow = ({ photoPath, ...event }: EventInput) => ({
  name: event.name,
  description: event.description,
  date: event.date,
  is_yearly: event.isYearly,
  guest_ids: event.guestIds,
  ...(photoPath !== undefined && { photo_path: photoPath }),
});
