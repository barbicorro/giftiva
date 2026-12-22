import type { Icon } from "@/core/icons/icon";
import type { Result } from "@/core/lib/result";

import type { Like, LikeInput } from "./like.entity";

export interface LikesRepository {
  findByOwner(ownerId: string): Promise<Like[]>;
  findIcon(id: string): Promise<Icon | null>;
  /** Siempre a nombre de quien tiene la sesión. */
  create(input: LikeInput): Promise<Result<null>>;
  update(id: string, input: LikeInput): Promise<Result<null>>;
  delete(id: string): Promise<Result<null>>;
}
