import type { CalendarDate } from "@/core/calendar/calendar-date";

/** `CalendarEvent` y no `Event`, que ya es el de los clics del navegador. */
export type CalendarEvent = {
  id: string;
  ownerId: string;
  name: string;
  description: string | null;
  /** Si se repite, la primera vez. */
  date: CalendarDate;
  isYearly: boolean;
  /** Quiénes participan, además de quien lo creó. */
  guestIds: string[];
  photoPath: string | null;
};

/** `photoPath` sin definir deja la foto que ya tenía. */
export type EventInput = Omit<CalendarEvent, "id" | "ownerId" | "photoPath"> & {
  photoPath?: string | null;
};
