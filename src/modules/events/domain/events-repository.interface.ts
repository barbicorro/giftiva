import type { Result } from "@/core/result";

import type { CalendarEvent, EventInput } from "./event.entity";

export interface EventsRepository {
  /** Los que creó quien mira y en los que participa. */
  findAll(): Promise<CalendarEvent[]>;
  findPhotoPath(id: string): Promise<string | null>;
  /** Siempre a nombre de quien tiene la sesión. */
  create(input: EventInput): Promise<Result<null>>;
  update(id: string, input: EventInput): Promise<Result<null>>;
  delete(id: string): Promise<Result<null>>;
  /** Saca a quien tiene la sesión de los participantes. */
  leave(id: string): Promise<Result<null>>;
}
