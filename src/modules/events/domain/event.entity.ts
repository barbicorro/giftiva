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

/** Los mismos topes que tiene la base. */
export const EVENT_NAME_MAX_LENGTH = 60;
export const EVENT_DESCRIPTION_MAX_LENGTH = 200;
export const EVENT_DATE_MIN = "2000-01-01";
export const EVENT_DATE_MAX = "2100-12-31";
