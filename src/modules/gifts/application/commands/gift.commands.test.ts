import { describe, expect, test, vi } from "vitest";

import type { ImageChange } from "@/core/images/image";
import { createTestImageStore } from "@/core/images/test-image-store";
import { fail, ok, type Result } from "@/core/result";

import type { GiftInput } from "../../domain/gift.entity";
import type { GiftsRepository } from "../../domain/gifts-repository.interface";
import { claimGift } from "./claim-gift.command";
import { deleteGift } from "./delete-gift.command";
import { saveGift } from "./save-gift.command";

const OLD = "old.jpg";
const NEW = "new.jpg";
const gift: GiftInput = {
  name: "Libro",
  url: null,
  reason: null,
  price: null,
  categoryId: null,
  visibility: "friends",
  viewerIds: [],
  isSurprise: false,
};
const replace: ImageChange = {
  kind: "replace",
  image: { bytes: new Uint8Array(), type: "image/jpeg" },
};

function fakes(written: Result<null> = ok(null)) {
  const write = async () => written;
  const gifts = {
    find: vi.fn<GiftsRepository["find"]>(async () => []),
    findClaimedBy: vi.fn<GiftsRepository["findClaimedBy"]>(async () => []),
    summarize: vi.fn<GiftsRepository["summarize"]>(async () => ({
      ideas: { total: 0, categoryIds: [] },
      received: { total: 0, categoryIds: [] },
    })),
    findPhotoPath: vi.fn<GiftsRepository["findPhotoPath"]>(async () => OLD),
    create: vi.fn<GiftsRepository["create"]>(write),
    update: vi.fn<GiftsRepository["update"]>(write),
    feature: vi.fn<GiftsRepository["feature"]>(write),
    receive: vi.fn<GiftsRepository["receive"]>(write),
    claim: vi.fn<GiftsRepository["claim"]>(write),
    release: vi.fn<GiftsRepository["release"]>(write),
    delete: vi.fn<GiftsRepository["delete"]>(write),
  };
  const images = createTestImageStore(ok(NEW));
  return { gifts, images };
}

const edit = { id: "g1", ownerId: "u1", gift, photo: replace };

describe("saveGift", () => {
  test("al reemplazar la foto borra la anterior", async () => {
    const deps = fakes();

    expect(await saveGift(deps, edit)).toEqual(ok(null));

    expect(deps.images.upload).toHaveBeenCalledWith("u1", expect.anything());
    expect(deps.gifts.update).toHaveBeenCalledWith("g1", {
      ...gift,
      photoPath: NEW,
    });
    expect(deps.images.remove).toHaveBeenCalledExactlyOnceWith(OLD);
  });

  test("si no se pudo guardar borra la nueva y deja la anterior", async () => {
    const deps = fakes(fail("no"));

    expect(await saveGift(deps, edit)).toEqual(fail("no"));

    expect(deps.images.remove).toHaveBeenCalledExactlyOnceWith(NEW);
  });

  test("crea en la lista del dueño sin buscar una foto anterior", async () => {
    const deps = fakes();

    await saveGift(deps, { ...edit, id: null });

    expect(deps.gifts.create).toHaveBeenCalledWith("u1", {
      ...gift,
      photoPath: NEW,
    });
    expect(deps.gifts.findPhotoPath).not.toHaveBeenCalled();
    expect(deps.images.remove).not.toHaveBeenCalled();
  });
});

test.each([
  { isClaimed: true, claims: 1, releases: 0 },
  { isClaimed: false, claims: 0, releases: 1 },
])("claimGift con $isClaimed", async ({ isClaimed, claims, releases }) => {
  const { gifts } = fakes();
  await claimGift({ gifts }, { id: "g1", isClaimed });
  expect(gifts.claim).toHaveBeenCalledTimes(claims);
  expect(gifts.release).toHaveBeenCalledTimes(releases);
});

describe("deleteGift", () => {
  test("borra la fila y después la foto", async () => {
    const deps = fakes();

    await deleteGift(deps, "g1");

    expect(deps.images.remove).toHaveBeenCalledExactlyOnceWith(OLD);
    expect(deps.gifts.delete).toHaveBeenCalledBefore(deps.images.remove);
  });

  test("si no se pudo borrar conserva la foto", async () => {
    const deps = fakes(fail("no"));

    expect(await deleteGift(deps, "g1")).toEqual(fail("no"));

    expect(deps.images.remove).not.toHaveBeenCalled();
  });
});
