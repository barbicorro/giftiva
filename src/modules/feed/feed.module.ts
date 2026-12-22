import type { SupabaseClient } from "@supabase/supabase-js";

import {
  listActivity,
  type ListActivityInput,
} from "./application/queries/list-activity.query";
import { createActivityRepository } from "./infrastructure/activity.repository";

export function createFeedModule(db: SupabaseClient) {
  const activity = createActivityRepository(db);

  return {
    listActivity: (input: ListActivityInput) =>
      listActivity({ activity }, input),
  };
}
