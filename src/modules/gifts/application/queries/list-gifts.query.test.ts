import { expect, test, vi } from "vitest";

import type { GiftsRepository } from "../../domain/gifts-repository.interface";
import { listGifts, PAGE_SIZE } from "./list-gifts.query";

test("busca sin tildes ni mayúsculas, y pide uno de más", async () => {
  const find = vi.fn<GiftsRepository["find"]>(async () => []);
  const input = { ownerId: "ana", categoryIds: [], before: null };

  expect(
    await listGifts({ gifts: { find } }, { ...input, search: " CERÁMICA " }),
  ).toEqual({ items: [], next: null });
  expect(find).toHaveBeenCalledWith({
    ...input,
    search: "ceramica",
    limit: PAGE_SIZE + 1,
  });
});
