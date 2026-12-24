import { expect, test, vi } from "vitest";

import { FEATURED_MAX } from "../../domain/gift.entity";
import type { GiftsRepository } from "../../domain/gifts-repository.interface";
import { listGifts, PAGE_SIZE } from "./list-gifts.query";

const FILTER = { ownerId: "ana", search: "", categoryIds: [], before: null };
const INPUT = { ...FILTER, isReceived: false };

const fakeFind = () => vi.fn<GiftsRepository["find"]>(async () => []);

test("busca sin tildes ni mayúsculas, y pide uno de más", async () => {
  const find = fakeFind();
  expect(
    await listGifts({ gifts: { find } }, { ...INPUT, search: " CERÁMICA " }),
  ).toEqual({ items: [], next: null });
  expect(find).toHaveBeenCalledWith({
    ...FILTER,
    group: "ideas",
    search: "ceramica",
    limit: PAGE_SIZE + 1,
  });
});

test("los destacados se piden solo en la primera página", async () => {
  const find = fakeFind();
  await listGifts({ gifts: { find } }, INPUT);
  expect(find).toHaveBeenCalledWith({
    ...FILTER,
    group: "featured",
    limit: FEATURED_MAX,
  });

  find.mockClear();
  const before = { date: "2026-12-22T21:00:00+00:00", id: "g1" };
  await listGifts({ gifts: { find } }, { ...INPUT, before });
  expect(find).toHaveBeenCalledExactlyOnceWith(
    expect.objectContaining({ group: "ideas", before }),
  );
});

test("lo recibido va sin destacados", async () => {
  const find = fakeFind();
  await listGifts({ gifts: { find } }, { ...INPUT, isReceived: true });
  expect(find).toHaveBeenCalledExactlyOnceWith({
    ...FILTER,
    group: "received",
    limit: PAGE_SIZE + 1,
  });
});
