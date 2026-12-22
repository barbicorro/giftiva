import { describe, expect, test, vi } from "vitest";

import type { Icon } from "@/core/icons/icon";
import { createTestImageStore } from "@/core/images/test-image-store";
import { fail, ok, type Result } from "@/core/lib/result";

import type { LikesRepository } from "../../domain/likes-repository.interface";
import { deleteLike } from "./delete-like.command";
import { saveLike } from "./save-like.command";

const UPLOADED: Icon = { kind: "image", path: "owner/user/old.png" };

function fakes(deleted: Result<null> = ok(null)) {
  const likes = {
    findByOwner: vi.fn<LikesRepository["findByOwner"]>(async () => []),
    findIcon: vi.fn<LikesRepository["findIcon"]>(async () => UPLOADED),
    create: vi.fn<LikesRepository["create"]>(async () => ok(null)),
    update: vi.fn<LikesRepository["update"]>(async () => ok(null)),
    delete: vi.fn<LikesRepository["delete"]>(async () => deleted),
  };
  const images = createTestImageStore(ok("owner/user/new.png"));
  return { likes, images };
}

const input = { id: "1", ownerId: "owner", label: "Libros" };

describe("saveLike", () => {
  test("al pasar de una imagen a un ícono de la lista borra la imagen", async () => {
    const deps = fakes();
    await saveLike(deps, { ...input, icon: { kind: "preset", name: "book" } });

    expect(deps.likes.update).toHaveBeenCalledWith("1", {
      label: "Libros",
      icon: { kind: "preset", name: "book" },
    });
    expect(deps.images.remove).toHaveBeenCalledWith(UPLOADED.path);
  });

  test("con keep no toca el ícono", async () => {
    const deps = fakes();
    await saveLike(deps, { ...input, icon: { kind: "keep" } });

    expect(deps.likes.update.mock.calls[0]?.[1].icon).toBeUndefined();
    expect(deps.images.remove).not.toHaveBeenCalled();
  });

  test("sin id crea", async () => {
    const deps = fakes();
    await saveLike(deps, { ...input, id: null, icon: { kind: "keep" } });

    expect(deps.likes.create).toHaveBeenCalledOnce();
    expect(deps.likes.update).not.toHaveBeenCalled();
  });
});

describe("deleteLike", () => {
  test("borra la imagen después de la fila", async () => {
    const deps = fakes();
    await deleteLike(deps, "1");

    expect(deps.images.remove).toHaveBeenCalledWith(UPLOADED.path);
    expect(deps.likes.delete).toHaveBeenCalledBefore(deps.images.remove);
  });

  test("si no se pudo borrar la fila conserva la imagen", async () => {
    const deps = fakes(fail("no"));

    expect(await deleteLike(deps, "1")).toEqual(fail("no"));
    expect(deps.images.remove).not.toHaveBeenCalled();
  });
});
