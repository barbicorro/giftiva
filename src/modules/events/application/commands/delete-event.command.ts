import { deleteWithImage } from "@/core/images/delete-with-image";
import type { ImageStore } from "@/core/images/image-store.interface";
import type { Result } from "@/core/result";

import type { EventsRepository } from "../../domain/events-repository.interface";

type Deps = { events: EventsRepository; images: ImageStore };

export const deleteEvent = (
  { events, images }: Deps,
  id: string,
): Promise<Result<null>> =>
  deleteWithImage(images, {
    findCurrent: () => events.findPhotoPath(id),
    remove: () => events.delete(id),
  });
