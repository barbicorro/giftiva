import type { ThemedUser } from "@/modules/users";

import type { Post } from "./group-activity";

type Context = { owner: ThemedUser; viewerId: string };

/** Lo que va después del nombre: "agregó un regalo a su lista". */
export function describePost(post: Post, { owner, viewerId }: Context): string {
  if (post.kind === "person") return "se sumó a Giftiva";
  if (post.kind === "likes") {
    const amount = post.likes.length;
    return amount === 1
      ? "sumó algo que le gusta"
      : `sumó ${amount} cosas que le gustan`;
  }
  if (post.actorId === post.ownerId) return "agregó un regalo a su lista";
  return post.ownerId === viewerId
    ? "anotó un regalo en tu lista"
    : `anotó un regalo para ${owner.name}`;
}
