"use server";

import { z } from "zod";

import { parseImageChange } from "@/core/images/parse-image-change";
import { ok, type Result } from "@/core/result";
import { withSession } from "@/core/supabase/with-session";
import { parseId, parseOptionalId, parseWith } from "@/core/validation";

import type { SaveGiftInput } from "../../application/commands/save-gift.command";
import { parseGift } from "../../application/schemas/gift.schema";
import { type Reception, RECEPTIONS } from "../../domain/gift.entity";
import { createGiftsModule } from "../../gifts.module";

const receptionSchema = z.enum(RECEPTIONS).nullable();

async function readSaveGift(
  id: string | null,
  ownerId: string,
  form: FormData,
): Promise<Result<SaveGiftInput>> {
  const target = parseOptionalId(id);
  if (!target.ok) return target;
  const owner = parseId(ownerId);
  if (!owner.ok) return owner;
  const gift = parseGift(form);
  if (!gift.ok) return gift;
  const photo = await parseImageChange(form, "photo");
  if (!photo.ok) return photo;
  return ok({
    id: target.data,
    ownerId: owner.data,
    gift: gift.data,
    photo: photo.data,
  });
}

export async function saveGiftAction(
  id: string | null,
  ownerId: string,
  form: FormData,
): Promise<Result<null>> {
  const input = await readSaveGift(id, ownerId, form);
  if (!input.ok) return input;

  return withSession(({ db }) => createGiftsModule(db).saveGift(input.data));
}

export async function featureGiftAction(
  id: string,
  isFeatured: boolean,
): Promise<Result<null>> {
  const target = parseId(id);
  if (!target.ok) return target;

  return withSession(({ db, userId }) =>
    createGiftsModule(db).featureGift({
      id: target.data,
      ownerId: userId,
      isFeatured,
    }),
  );
}

export async function claimGiftAction(
  id: string,
  isClaimed: boolean,
): Promise<Result<null>> {
  const target = parseId(id);
  if (!target.ok) return target;

  return withSession(({ db }) =>
    createGiftsModule(db).claimGift({ id: target.data, isClaimed }),
  );
}

export async function receiveGiftAction(
  id: string,
  receivedAs: Reception | null,
): Promise<Result<null>> {
  const target = parseId(id);
  if (!target.ok) return target;
  const reception = parseWith(receptionSchema, receivedAs);
  if (!reception.ok) return reception;

  return withSession(({ db }) =>
    createGiftsModule(db).receiveGift({
      id: target.data,
      receivedAs: reception.data,
    }),
  );
}

export async function deleteGiftAction(id: string): Promise<Result<null>> {
  const target = parseId(id);
  if (!target.ok) return target;

  return withSession(({ db }) => createGiftsModule(db).deleteGift(target.data));
}
