"use server";

import { parseImageChange } from "@/core/images/parse-image-change";
import type { Result } from "@/core/result";
import { withSession } from "@/core/supabase/with-session";
import { parseId, parseOptionalId } from "@/core/validation";

import { parseEvent } from "../../application/schemas/event.schema";
import { createEventsModule } from "../../events.module";

export async function saveEventAction(
  id: string | null,
  form: FormData,
): Promise<Result<null>> {
  const target = parseOptionalId(id);
  if (!target.ok) return target;
  const event = parseEvent(form);
  if (!event.ok) return event;
  const photo = await parseImageChange(form, "photo");
  if (!photo.ok) return photo;

  return withSession(({ db, userId }) =>
    createEventsModule(db).saveEvent({
      id: target.data,
      ownerId: userId,
      event: event.data,
      photo: photo.data,
    }),
  );
}

export async function deleteEventAction(id: string): Promise<Result<null>> {
  const target = parseId(id);
  if (!target.ok) return target;

  return withSession(({ db }) =>
    createEventsModule(db).deleteEvent(target.data),
  );
}

export async function leaveEventAction(id: string): Promise<Result<null>> {
  const target = parseId(id);
  if (!target.ok) return target;

  return withSession(({ db }) =>
    createEventsModule(db).leaveEvent(target.data),
  );
}
