"use client";

import { useSyncExternalStore } from "react";

import {
  type CalendarDate,
  calendarDateAt,
} from "@/core/calendar/calendar-date";

function subscribe(onChange: () => void) {
  document.addEventListener("visibilitychange", onChange);
  return () => document.removeEventListener("visibilitychange", onChange);
}

const today = (): CalendarDate => calendarDateAt(Date.now());

/** Se vuelve a fijar al volver a la app, que puede ser otro día. */
export const useToday = () => useSyncExternalStore(subscribe, today, today);
