import type { Activity, ActivityCursor } from "./activity.entity";

export type ActivityFilter = {
  /** Lo que hizo esta persona no aparece: ya lo sabe. */
  viewerId: string;
  before: ActivityCursor | null;
  limit: number;
};

export interface ActivityRepository {
  /** De lo más nuevo a lo más viejo. */
  find(filter: ActivityFilter): Promise<Activity[]>;
}
