import type { Db } from "@/core/supabase/client";
import { olderThan } from "@/core/supabase/older-than";
import { readRows } from "@/core/supabase/rows";

import type { ActivityRepository } from "../domain/activity-repository.interface";
import {
  ACTIVITY_COLUMNS,
  type ActivityFacts,
  toActivity,
} from "./activity.model";

const VIEW = "activity";

export function createActivityRepository(db: Db): ActivityRepository {
  return {
    async find({ viewerId, before, limit }) {
      const query = db
        .from(VIEW)
        .select(ACTIVITY_COLUMNS)
        .neq("actor_id", viewerId)
        .order("created_at", { ascending: false })
        .order("id", { ascending: false })
        .limit(limit);
      const page = before ? query.or(olderThan(before)) : query;
      const rows = await readRows(
        page.overrideTypes<ActivityFacts[], { merge: true }>(),
      );
      return rows.map(toActivity);
    },
  };
}
