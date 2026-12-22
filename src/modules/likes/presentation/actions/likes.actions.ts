"use server";

import { parseId, parseOptionalId } from "@/core/lib/forms/parse-form";
import type { Result } from "@/core/lib/result";
import { withSession } from "@/core/lib/supabase/with-session";

import { parseLike } from "../../application/schemas/like.schema";
import { createLikesModule } from "../../likes.module";

export async function saveLikeAction(
  id: string | null,
  form: FormData,
): Promise<Result<null>> {
  const target = parseOptionalId(id);
  if (!target.ok) return target;
  const input = await parseLike(form);
  if (!input.ok) return input;

  return withSession(({ db, userId }) =>
    createLikesModule(db).saveLike({
      ...input.data,
      id: target.data,
      ownerId: userId,
    }),
  );
}

export async function deleteLikeAction(id: string): Promise<Result<null>> {
  const target = parseId(id);
  if (!target.ok) return target;

  return withSession(({ db }) => createLikesModule(db).deleteLike(target.data));
}
