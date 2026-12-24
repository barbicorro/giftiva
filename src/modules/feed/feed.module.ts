import type { Db } from "@/core/supabase/client";

import {
  listActivity,
  type ListActivityInput,
} from "./application/queries/list-activity.query";
import { createActivityRepository } from "./infrastructure/activity.repository";

export function createFeedModule(db: Db) {
  const activity = createActivityRepository(db);

  return {
    listActivity: (input: ListActivityInput) =>
      listActivity({ activity }, input),
  };
}
