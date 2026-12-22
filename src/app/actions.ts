"use server";

import { revalidatePath } from "next/cache";

import {
  addLike,
  deleteGift,
  deleteLike,
  saveGift,
  saveProfile,
} from "@/lib/data";
import { createServerSupabase } from "@/lib/supabase/server";
import {
  parseAbout,
  parseGift,
  parseLike,
  parseSettings,
  type Result,
} from "@/lib/validation";

export async function saveGiftAction(
  id: string | null,
  ownerId: string,
  form: FormData,
): Promise<Result<null>> {
  const gift = parseGift(form);
  if (!gift.ok) return gift;
  return refresh(
    await saveGift(await createServerSupabase(), id, ownerId, gift.data),
  );
}

export async function deleteGiftAction(id: string): Promise<Result<null>> {
  return refresh(await deleteGift(await createServerSupabase(), id));
}

export async function addLikeAction(form: FormData): Promise<Result<null>> {
  const like = parseLike(form);
  if (!like.ok) return like;
  return refresh(await addLike(await createServerSupabase(), like.data.label));
}

export async function deleteLikeAction(id: string): Promise<Result<null>> {
  return refresh(await deleteLike(await createServerSupabase(), id));
}

export async function saveAboutAction(form: FormData): Promise<Result<null>> {
  const about = parseAbout(form);
  if (!about.ok) return about;
  return refresh(await saveProfile(await createServerSupabase(), about.data));
}

export async function saveSettingsAction(
  form: FormData,
): Promise<Result<null>> {
  const settings = parseSettings(form);
  if (!settings.ok) return settings;
  return refresh(
    await saveProfile(await createServerSupabase(), settings.data),
  );
}

function refresh(result: Result<null>): Result<null> {
  if (result.ok) revalidatePath("/");
  return result;
}
