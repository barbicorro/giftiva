import type { ThemedUser } from "@/modules/users";
import { APP_NAME } from "@/shared/brand";

import type { Post } from "./group-activity";

type Context = { owner: ThemedUser; viewerId: string };

/** Lo que va después del nombre: "agregó un regalo a su lista". */
export function describePost(post: Post, { owner, viewerId }: Context): string {
  if (post.kind === "person") return `se sumó a ${APP_NAME}`;
  if (post.kind === "likes") {
    const amount = post.likes.length;
    return amount === 1
      ? "agregó algo que le gusta"
      : `agregó ${amount} cosas que le gustan`;
  }
  if (post.actorId === post.ownerId) return "agregó un regalo a su lista";
  return post.ownerId === viewerId
    ? "agregó un regalo a tu lista"
    : `agregó un regalo a la lista de ${owner.name}`;
}
