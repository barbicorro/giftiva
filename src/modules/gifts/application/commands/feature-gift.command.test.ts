import { expect, test, vi } from "vitest";

import { ok } from "@/core/result";

import { FEATURED_MAX, type Gift } from "../../domain/gift.entity";
import type { GiftsRepository } from "../../domain/gifts-repository.interface";
import { featureGift } from "./feature-gift.command";

const GIFT: Gift = {
  id: "g1",
  createdAt: "2026-12-22T21:00:00+00:00",
  name: "Libro",
  url: null,
  reason: null,
  price: null,
  photoPath: null,
  categoryId: null,
  addedBy: "ana",
  visibility: "friends",
  viewerIds: [],
  isSurprise: false,
  isFeatured: true,
  isClaimed: false,
  claimedBy: null,
  receivedAs: null,
  receivedAt: null,
};

const setup = (featured: number) => ({
  find: vi.fn<GiftsRepository["find"]>(async () =>
    Array.from({ length: featured }, () => GIFT),
  ),
  feature: vi.fn<GiftsRepository["feature"]>(async () => ok(null)),
});

test("destaca mientras haya lugar", async () => {
  const gifts = setup(FEATURED_MAX - 1);
  const input = { id: "g2", ownerId: "ana", isFeatured: true };
  expect(await featureGift({ gifts }, input)).toEqual(ok(null));
  expect(gifts.feature).toHaveBeenCalledExactlyOnceWith("g2", true);
});

test("con el máximo avisa y no guarda, pero deja sacar", async () => {
  const gifts = setup(FEATURED_MAX);
  const input = { id: "g2", ownerId: "ana" };
  expect(await featureGift({ gifts }, { ...input, isFeatured: true })).toEqual({
    ok: false,
    error:
      "Podés destacar hasta 6 regalos. Dejá de destacar uno para agregar otro.",
  });
  expect(gifts.feature).not.toHaveBeenCalled();
  await featureGift({ gifts }, { ...input, isFeatured: false });
  expect(gifts.feature).toHaveBeenCalledExactlyOnceWith("g2", false);
});
