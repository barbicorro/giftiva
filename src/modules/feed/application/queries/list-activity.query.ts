import {
  type Cursor,
  limitFor,
  type Page,
  toPage,
} from "@/core/pagination/page";

import type { ActivityRepository } from "../../domain/activity-repository.interface";
import type { Activity } from "../../domain/activity.entity";

export const PAGE_SIZE = 20;

type Deps = { activity: ActivityRepository };

export type ListActivityInput = { viewerId: string; before: Cursor | null };

export async function listActivity(
  { activity }: Deps,
  input: ListActivityInput,
): Promise<Page<Activity>> {
  const limit = limitFor(PAGE_SIZE);
  return toPage(
    await activity.find({ ...input, limit }),
    PAGE_SIZE,
    ({ createdAt }) => createdAt,
  );
}
