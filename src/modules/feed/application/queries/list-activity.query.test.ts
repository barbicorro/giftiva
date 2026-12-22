import { expect, test, vi } from "vitest";

import type { ActivityRepository } from "../../domain/activity-repository.interface";
import type { Activity } from "../../domain/activity.entity";
import { listActivity, PAGE_SIZE } from "./list-activity.query";

const person = (_: unknown, index: number): Activity => ({
  kind: "person",
  id: String(index),
  actorId: "beto",
  ownerId: "beto",
  createdAt: `fecha-${index}`,
});

const pageOf = (amount: number) => {
  const find = vi.fn<ActivityRepository["find"]>(async () =>
    Array.from({ length: amount }, person),
  );
  return listActivity(
    { activity: { find } },
    { viewerId: "ana", before: null },
  );
};

test("la última página no tiene siguiente", async () => {
  const page = await pageOf(PAGE_SIZE);
  expect(page.items).toHaveLength(PAGE_SIZE);
  expect(page.next).toBeNull();
});

test("si sobra algo, sigue desde lo último que se mostró", async () => {
  const page = await pageOf(PAGE_SIZE + 1);
  const last = PAGE_SIZE - 1;
  expect(page.items).toHaveLength(PAGE_SIZE);
  expect(page.next).toEqual({ createdAt: `fecha-${last}`, id: String(last) });
});
