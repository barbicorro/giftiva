import { createEventsModule } from "@/modules/events/events.module";

import { sessionRoute } from "../../_server/read-route";

export const GET = sessionRoute(({ db }) =>
  createEventsModule(db).listEvents(),
);
