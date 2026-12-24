import type { Db } from "@/core/supabase/client";
import { readRows, writeRow } from "@/core/supabase/rows";

import type { EventsRepository } from "../domain/events-repository.interface";
import { EVENT_COLUMNS, toEvent, toEventRow } from "./events.model";

const TABLE = "events";

export function createEventsRepository(db: Db): EventsRepository {
  const table = () => db.from(TABLE);

  return {
    async findAll() {
      const rows = await readRows(
        table().select(EVENT_COLUMNS).order("date").order("id"),
      );
      return rows.map(toEvent);
    },

    async findPhotoPath(id) {
      const [row] = await readRows(table().select("photo_path").eq("id", id));
      return row?.photo_path ?? null;
    },

    create: (input) =>
      writeRow(db, () => table().insert(toEventRow(input)).select("id")),
    update: (id, input) =>
      writeRow(db, () =>
        table().update(toEventRow(input)).eq("id", id).select("id"),
      ),
    delete: (id) =>
      writeRow(db, () => table().delete().eq("id", id).select("id")),
    leave: (id) => writeRow(db, () => db.rpc("leave_event", { event: id })),
  };
}
