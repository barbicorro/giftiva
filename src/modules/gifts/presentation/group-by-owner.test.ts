import { expect, test } from "vitest";

import type { ThemedUser } from "@/modules/users";
import { THEMES } from "@/shared/theme/theme";

import type { ClaimedGift } from "../domain/gift.entity";
import { groupByOwner } from "./group-by-owner";

const person = (id: string): ThemedUser => ({
  id,
  name: id,
  color: null,
  pattern: null,
  about: null,
  avatarPath: null,
  sizes: { top: null, pants: null, shoes: null },
  birthday: null,
  theme: THEMES[0],
});

const gift = (id: string, ownerId: string): ClaimedGift => ({
  id,
  ownerId,
  createdAt: "2026-12-22T21:00:00Z",
  name: "Libro",
  url: null,
  reason: null,
  price: null,
  photoPath: null,
  categoryId: null,
  addedBy: ownerId,
  visibility: "friends",
  viewerIds: [],
  isSurprise: false,
  isFeatured: false,
  isClaimed: true,
  receivedAs: null,
  receivedAt: null,
  claimedBy: "yo",
});

test("junta por persona, sin las que no tienen nada", () => {
  const people = [person("ana"), person("beto"), person("caro")];
  const gifts = [gift("1", "caro"), gift("2", "ana"), gift("3", "caro")];
  const groups = groupByOwner(gifts, people).map((group) => [
    group.owner.id,
    group.gifts.map(({ id }) => id),
  ]);
  expect(groups).toEqual([
    ["ana", ["2"]],
    ["caro", ["1", "3"]],
  ]);
});
