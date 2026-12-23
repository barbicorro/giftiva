import type { ImageChange } from "@/core/images/image";
import type { ImageStore } from "@/core/images/image-store.interface";
import { saveWithImage } from "@/core/images/save-with-image";
import type { Result } from "@/core/result";

import type { EventInput } from "../../domain/event.entity";
import type { EventsRepository } from "../../domain/events-repository.interface";

type Deps = { events: EventsRepository; images: ImageStore };

export type SaveEventInput = {
  /** Null para un evento nuevo. */
  id: string | null;
  /** Quien tiene la sesión: la foto va en su carpeta. */
  ownerId: string;
  event: EventInput;
  photo: ImageChange;
};

export function saveEvent(
  { events, images }: Deps,
  { id, ownerId, event, photo }: SaveEventInput,
): Promise<Result<null>> {
  const findCurrent = async () => (id ? events.findPhotoPath(id) : null);

  return saveWithImage(
    images,
    { ownerId, change: photo, findCurrent },
    (photoPath) => {
      const input = { ...event, photoPath };
      return id ? events.update(id, input) : events.create(input);
    },
  );
}
