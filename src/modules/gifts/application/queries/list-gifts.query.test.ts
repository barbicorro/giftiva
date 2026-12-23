import { expect, test, vi } from "vitest";

import { FEATURED_MAX } from "../../domain/gift.entity";
import type { GiftsRepository } from "../../domain/gifts-repository.interface";
import { listGifts, PAGE_SIZE } from "./list-gifts.query";

const INPUT = { ownerId: "ana", search: "", categoryIds: [], before: null };

const fakeFind = () => vi.fn<GiftsRepository["find"]>(async () => []);

test("busca sin tildes ni mayúsculas, y pide uno de más", async () => {
  const find = fakeFind();
  expect(
    await listGifts({ gifts: { find } }, { ...INPUT, search: " CERÁMICA " }),
  ).toEqual({ items: [], next: null });
  expect(find).toHaveBeenCalledWith({
    ...INPUT,
    isFeatured: false,
    search: "ceramica",
    limit: PAGE_SIZE + 1,
  });
});

test("los destacados se piden solo en la primera página", async () => {
  const find = fakeFind();
  await listGifts({ gifts: { find } }, INPUT);
  expect(find).toHaveBeenCalledWith({
    ...INPUT,
    isFeatured: true,
    limit: FEATURED_MAX,
  });

  find.mockClear();
  const before = { createdAt: "2026-12-22T21:00:00+00:00", id: "g1" };
  await listGifts({ gifts: { find } }, { ...INPUT, before });
  expect(find).toHaveBeenCalledExactlyOnceWith(
    expect.objectContaining({ isFeatured: false, before }),
  );
});
