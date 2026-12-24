import type { Tables } from "@/core/supabase/database.types";

import type { CalendarEvent, EventInput } from "../domain/event.entity";

export type EventRow = Omit<Tables<"events">, "created_at">;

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
