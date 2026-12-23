import type { SupabaseClient } from "@supabase/supabase-js";

import { createImageStore } from "@/core/images/supabase-image-store";

import { deleteEvent } from "./application/commands/delete-event.command";
import { leaveEvent } from "./application/commands/leave-event.command";
import {
  saveEvent,
  type SaveEventInput,
} from "./application/commands/save-event.command";
import { listEvents } from "./application/queries/list-events.query";
import { createEventsRepository } from "./infrastructure/events.repository";

export function createEventsModule(db: SupabaseClient) {
  const events = createEventsRepository(db);
  const images = createImageStore(db);

  return {
    listEvents: () => listEvents({ events }),
    saveEvent: (input: SaveEventInput) => saveEvent({ events, images }, input),
    deleteEvent: (id: string) => deleteEvent({ events, images }, id),
    leaveEvent: (id: string) => leaveEvent({ events }, id),
  };
}
