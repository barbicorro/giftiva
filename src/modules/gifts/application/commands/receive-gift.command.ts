import type { Result } from "@/core/result";

import type { Reception } from "../../domain/gift.entity";
import type { GiftsRepository } from "../../domain/gifts-repository.interface";

type Deps = { gifts: Pick<GiftsRepository, "receive"> };

export type ReceiveGiftInput = {
  id: string;
  /** Null para devolverlo a las ideas. */
  receivedAs: Reception | null;
};

export const receiveGift = (
  { gifts }: Deps,
  { id, receivedAs }: ReceiveGiftInput,
): Promise<Result<null>> => gifts.receive(id, receivedAs);
