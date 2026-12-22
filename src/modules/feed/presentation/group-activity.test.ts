import { expect, test } from "vitest";

import type { Activity } from "../domain/activity.entity";
import { groupActivity } from "./group-activity";

const like = (id: string, actorId: string, createdAt: string): Activity => ({
  kind: "like",
  id,
  actorId,
  ownerId: actorId,
  createdAt,
  label: id,
  icon: null,
});

const summary = (items: Activity[]) =>
  groupActivity(items).map((post) =>
    post.kind === "likes" ? post.likes.map(({ id }) => id) : post.id,
  );

test("junta los gustos seguidos de una persona", () => {
  expect(
    summary([
      like("c", "beto", "2026-12-22T12:20:00Z"),
      like("b", "beto", "2026-12-22T12:10:00Z"),
      like("a", "ana", "2026-12-22T12:00:00Z"),
    ]),
  ).toEqual([["c", "b"], ["a"]]);
});

test("no junta gustos de momentos distintos", () => {
  expect(
    summary([
      like("b", "beto", "2026-12-22T12:00:00Z"),
      like("a", "beto", "2026-12-20T12:00:00Z"),
    ]),
  ).toEqual([["b"], ["a"]]);
});
