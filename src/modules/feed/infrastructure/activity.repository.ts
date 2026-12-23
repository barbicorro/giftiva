import type { SupabaseClient } from "@supabase/supabase-js";

import { olderThan } from "@/core/supabase/older-than";
import { readRows } from "@/core/supabase/rows";

import type { ActivityRepository } from "../domain/activity-repository.interface";
import {
  ACTIVITY_COLUMNS,
  type ActivityRow,
  toActivity,
} from "./activity.model";

const VIEW = "activity";

export function createActivityRepository(
  db: SupabaseClient,
): ActivityRepository {
  return {
    async find({ viewerId, before, limit }) {
      const query = db
        .from(VIEW)
        .select(ACTIVITY_COLUMNS)
        .neq("actor_id", viewerId)
        .order("created_at", { ascending: false })
        .order("id", { ascending: false })
        .limit(limit);
      const rows = await readRows<ActivityRow>(
        before ? query.or(olderThan(before)) : query,
      );
      return rows.map(toActivity);
    },
  };
}
