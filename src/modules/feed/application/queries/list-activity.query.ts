import type { ActivityRepository } from "../../domain/activity-repository.interface";
import type {
  ActivityCursor,
  ActivityPage,
} from "../../domain/activity.entity";

export const PAGE_SIZE = 20;

type Deps = { activity: ActivityRepository };

export type ListActivityInput = {
  viewerId: string;
  before: ActivityCursor | null;
};

export async function listActivity(
  { activity }: Deps,
  input: ListActivityInput,
): Promise<ActivityPage> {
  // Uno de más dice si hay otra página, sin contar todo.
  const found = await activity.find({ ...input, limit: PAGE_SIZE + 1 });
  const items = found.slice(0, PAGE_SIZE);
  const last = items.at(-1);
  const hasMore = found.length > PAGE_SIZE && last !== undefined;
  return {
    items,
    next: hasMore ? { createdAt: last.createdAt, id: last.id } : null,
  };
}
