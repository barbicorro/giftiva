import type { Result } from "@/core/result";

import type { EventsRepository } from "../../domain/events-repository.interface";

type Deps = { events: EventsRepository };

export const leaveEvent = (
  { events }: Deps,
  id: string,
): Promise<Result<null>> => events.leave(id);
