"use client";

import { useSuspenseQuery } from "@tanstack/react-query";
import { useState } from "react";

import { calendarDateAt } from "@/core/calendar/calendar-date";
import { useFriends } from "@/modules/users";

import { type Dates, datesFrom } from "../dates-from";
import { eventsQueryOptions } from "./events.query-options";

/** Los cumpleaños de los demás y los eventos de quien mira. */
export function useDates(viewerId: string): Dates {
  const { data: events } = useSuspenseQuery(eventsQueryOptions());
  const friends = useFriends(viewerId);
  const [today] = useState(() => calendarDateAt(Date.now()));
  return datesFrom({ friends, events, today });
}
