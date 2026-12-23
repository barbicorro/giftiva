import { describe, expect, test, vi } from "vitest";

import { createTestImageStore } from "@/core/images/test-image-store";
import { fail, ok, type Result } from "@/core/result";

import type { UsersRepository } from "../../domain/users-repository.interface";
import { saveSettings, type SaveSettingsInput } from "./save-settings.command";

const OLD_PATH = "old.jpg";
const NEW_PATH = "new.jpg";

const settings: SaveSettingsInput = {
  userId: "ana",
  name: "Ana",
  color: "verde",
  pattern: "rayas",
  sizes: { top: "M", pants: null, shoes: null },
  birthday: { month: 3, day: 4 },
  avatar: {
    kind: "replace",
    image: { bytes: new Uint8Array(), type: "image/jpeg" },
  },
};

function fakes(saved: Result<null>) {
  const update = vi.fn<UsersRepository["update"]>(async () => saved);
  const users: UsersRepository = {
    findAll: async () => [],
    findCommonFriendIds: async () => [],
    findAvatarPath: async () => OLD_PATH,
    update,
    removeFriend: async () => ok(null),
  };
  const images = createTestImageStore(ok(NEW_PATH));
  return { deps: { users, images }, update, remove: images.remove };
}

describe("saveSettings", () => {
  test("con una foto nueva borra la anterior", async () => {
    const { deps, update, remove } = fakes(ok(null));

    expect(await saveSettings(deps, settings)).toEqual(ok(null));
    expect(update).toHaveBeenCalledWith("ana", {
      name: "Ana",
      color: "verde",
      pattern: "rayas",
      sizes: settings.sizes,
      birthday: settings.birthday,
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
