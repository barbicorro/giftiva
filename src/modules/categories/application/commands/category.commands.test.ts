import { describe, expect, test, vi } from "vitest";

import type { Icon } from "@/core/icons/icon";
import type { ImageStore } from "@/core/images/image-store.interface";
import { fail, ok, type Result } from "@/core/lib/result";

import type { CategoriesRepository } from "../../domain/categories-repository.interface";
import { deleteCategory } from "./delete-category.command";
import { saveCategory } from "./save-category.command";

const UPLOADED: Icon = { kind: "image", path: "owner/user/old.png" };

function fakes(deleted: Result<null> = ok(null)) {
  const categories = {
    findAll: vi.fn<CategoriesRepository["findAll"]>(async () => []),
    findIcon: vi.fn<CategoriesRepository["findIcon"]>(async () => UPLOADED),
    create: vi.fn<CategoriesRepository["create"]>(async () => ok(null)),
    update: vi.fn<CategoriesRepository["update"]>(async () => ok(null)),
    delete: vi.fn<CategoriesRepository["delete"]>(async () => deleted),
  };
  const images = {
    upload: vi.fn<ImageStore["upload"]>(async () => ok("owner/user/new.png")),
    remove: vi.fn<ImageStore["remove"]>(async () => {}),
    download: vi.fn<ImageStore["download"]>(async () => null),
  };
  return { categories, images };
}

const input = { id: "1", ownerId: "ana", name: "Libros" };

describe("saveCategory", () => {
  test("al pasar de una imagen a un ícono de la lista borra la imagen", async () => {
    const deps = fakes();
    await saveCategory(deps, {
      ...input,
      icon: { kind: "preset", name: "book" },
    });

    expect(deps.categories.update).toHaveBeenCalledWith("1", {
      name: "Libros",
      icon: { kind: "preset", name: "book" },
    });
    expect(deps.images.remove).toHaveBeenCalledWith(UPLOADED.path);
  });

  test("con keep no toca el ícono", async () => {
    const deps = fakes();
    await saveCategory(deps, { ...input, icon: { kind: "keep" } });

    expect(deps.categories.update.mock.calls[0]?.[1].icon).toBeUndefined();
    expect(deps.images.remove).not.toHaveBeenCalled();
  });

  test("sin id crea", async () => {
    const deps = fakes();
    await saveCategory(deps, { ...input, id: null, icon: { kind: "keep" } });

    expect(deps.categories.create).toHaveBeenCalledOnce();
    expect(deps.categories.update).not.toHaveBeenCalled();
  });
});

describe("deleteCategory", () => {
  test("borra la imagen después de la fila", async () => {
    const deps = fakes();
    await deleteCategory(deps, "1");

    expect(deps.images.remove).toHaveBeenCalledWith(UPLOADED.path);
    expect(deps.categories.delete).toHaveBeenCalledBefore(deps.images.remove);
  });

  test("si no se pudo borrar la fila conserva la imagen", async () => {
    const deps = fakes(fail("no"));

    expect(await deleteCategory(deps, "1")).toEqual(fail("no"));
    expect(deps.images.remove).not.toHaveBeenCalled();
  });
});
