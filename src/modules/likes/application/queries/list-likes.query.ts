import type { Like } from "../../domain/like.entity";
import type { LikesRepository } from "../../domain/likes-repository.interface";

type Deps = { likes: LikesRepository };

export const listLikes = ({ likes }: Deps, ownerId: string): Promise<Like[]> =>
  likes.findByOwner(ownerId);
