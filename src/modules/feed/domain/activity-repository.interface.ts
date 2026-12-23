import type { Cursor } from "@/core/pagination/page";

import type { Activity } from "./activity.entity";

export type ActivityFilter = {
  /** Lo que hizo esta persona no aparece: ya lo sabe. */
  viewerId: string;
  before: Cursor | null;
  limit: number;
};

export interface ActivityRepository {
  /** De lo más nuevo a lo más viejo. */
  find(filter: ActivityFilter): Promise<Activity[]>;
}
