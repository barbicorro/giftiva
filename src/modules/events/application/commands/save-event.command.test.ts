import { expect, test, vi } from "vitest";

import type { ImageChange } from "@/core/images/image";
import { createTestImageStore } from "@/core/images/test-image-store";
import { ok } from "@/core/result";

import type { EventInput } from "../../domain/event.entity";
import type { EventsRepository } from "../../domain/events-repository.interface";
import { deleteEvent } from "./delete-event.command";
import { saveEvent } from "./save-event.command";

const OLD_PATH = "vieja.jpg";
const NEW_PATH = "nueva.jpg";
const EVENT: EventInput = {
  name: "Navidad",
  description: null,
  date: "2026-12-25",
  isYearly: true,
  guestIds: ["beto"],
};
const KEEP: ImageChange = { kind: "keep" };
const REPLACE: ImageChange = {
  kind: "replace",
  image: { bytes: new Uint8Array(), type: "image/jpeg" },
};

const setup = () => ({
  events: {
    findAll: vi.fn<EventsRepository["findAll"]>(async () => []),
    findPhotoPath: vi.fn<EventsRepository["findPhotoPath"]>(
      async () => OLD_PATH,
    ),
    create: vi.fn<EventsRepository["create"]>(async () => ok(null)),
    update: vi.fn<EventsRepository["update"]>(async () => ok(null)),
    delete: vi.fn<EventsRepository["delete"]>(async () => ok(null)),
    leave: vi.fn<EventsRepository["leave"]>(async () => ok(null)),
  },
  images: createTestImageStore(ok(NEW_PATH)),
});

test("sin id crea, con la foto en la carpeta de quien lo creó", async () => {
  const deps = setup();
  const input = { id: null, ownerId: "ana", event: EVENT, photo: REPLACE };
  await saveEvent(deps, input);
  expect(deps.images.upload).toHaveBeenCalledWith("ana", REPLACE.image);
  expect(deps.events.create).toHaveBeenCalledExactlyOnceWith({
    ...EVENT,
    photoPath: NEW_PATH,
  });
  expect(deps.events.update).not.toHaveBeenCalled();
  expect(deps.images.remove).not.toHaveBeenCalled();
});

test("con id edita ese, y sin cambiar la foto no la toca", async () => {
  const deps = setup();
  await saveEvent(deps, { id: "7", ownerId: "ana", event: EVENT, photo: KEEP });
  expect(deps.events.update).toHaveBeenCalledExactlyOnceWith("7", {
    ...EVENT,
    photoPath: undefined,
  });
  expect(deps.events.create).not.toHaveBeenCalled();
  expect(deps.images.remove).not.toHaveBeenCalled();
});

test("al cambiar la foto o borrar el evento se borra la vieja", async () => {
  const deps = setup();
  const input = { id: "7", ownerId: "ana", event: EVENT, photo: REPLACE };
  await saveEvent(deps, input);
  await deleteEvent(deps, "7");
  expect(deps.images.remove.mock.calls).toEqual([[OLD_PATH], [OLD_PATH]]);
});
