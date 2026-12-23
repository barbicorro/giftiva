import type { CalendarEvent } from "../../domain/event.entity";
import type { EventsRepository } from "../../domain/events-repository.interface";

type Deps = { events: EventsRepository };

export const listEvents = ({ events }: Deps): Promise<CalendarEvent[]> =>
  events.findAll();
