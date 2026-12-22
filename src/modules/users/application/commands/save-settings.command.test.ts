import { describe, expect, test, vi } from "vitest";

import type { ImageStore } from "@/core/images/image-store.interface";
import { fail, ok, type Result } from "@/core/lib/result";

import type { UsersRepository } from "../../domain/users-repository.interface";
import { saveSettings, type SaveSettingsInput } from "./save-settings.command";

const OLD_PATH = "old.jpg";
const NEW_PATH = "new.jpg";

const settings: SaveSettingsInput = {
  userId: "ana",
  name: "Ana",
  color: "verde",
  sizes: { top: "M", pants: null, shoes: null },
  avatar: {
    kind: "replace",
    image: { bytes: new Uint8Array(), type: "image/jpeg" },
  },
};

function fakes(saved: Result<null>) {
  const update = vi.fn<UsersRepository["update"]>(async () => saved);
  const remove = vi.fn<ImageStore["remove"]>(async () => {});
  const users: UsersRepository = {
    findAll: async () => [],
    findAvatarPath: async () => OLD_PATH,
    update,
  };
  const images: ImageStore = {
    upload: async () => ok(NEW_PATH),
    remove,
    download: async () => null,
  };
  return { deps: { users, images }, update, remove };
}

describe("saveSettings", () => {
  test("con una foto nueva borra la anterior", async () => {
    const { deps, update, remove } = fakes(ok(null));

    expect(await saveSettings(deps, settings)).toEqual(ok(null));
    expect(update).toHaveBeenCalledWith("ana", {
      name: "Ana",
      color: "verde",
      sizes: settings.sizes,
      avatarPath: NEW_PATH,
    });
    expect(remove).toHaveBeenCalledExactlyOnceWith(OLD_PATH);
  });

  test("si no se pudo guardar borra la foto recién subida", async () => {
    const { deps, remove } = fakes(fail("No se pudo guardar."));

    expect((await saveSettings(deps, settings)).ok).toBe(false);
    expect(remove).toHaveBeenCalledExactlyOnceWith(NEW_PATH);
  });

  test("sin cambios en la foto no toca ninguna imagen", async () => {
    const { deps, remove } = fakes(ok(null));

    await saveSettings(deps, { ...settings, avatar: { kind: "keep" } });

    expect(remove).not.toHaveBeenCalled();
  });
});
