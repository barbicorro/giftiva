import { queryOptions } from "@tanstack/react-query";

import { fetchJson } from "@/core/tanstack-query/fetch-json";

import type { CalendarEvent } from "../../domain/event.entity";

export const eventsQueryOptions = () =>
  queryOptions({
    queryKey: ["events"],
    queryFn: () => fetchJson<CalendarEvent[]>("/api/events"),
  });
