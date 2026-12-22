import type {
  Activity,
  GiftActivity,
  LikeActivity,
  PersonActivity,
} from "../domain/activity.entity";

export type LikesPost = {
  kind: "likes";
  id: string;
  actorId: string;
  ownerId: string;
  createdAt: string;
  likes: LikeActivity[];
};

export type Post = GiftActivity | PersonActivity | LikesPost;

const HOUR_MS = 3_600_000;

const isSameMoment = (newer: string, older: string) =>
  Date.parse(newer) - Date.parse(older) < HOUR_MS;

const continues = (post: LikesPost, item: LikeActivity) =>
  post.actorId === item.actorId && isSameMoment(post.createdAt, item.createdAt);

function newPost(item: LikeActivity): LikesPost {
  const { id, actorId, ownerId, createdAt } = item;
  return { kind: "likes", id, actorId, ownerId, createdAt, likes: [item] };
}

/** Los gustos que alguien suma de corrido van en una sola publicación. */
export function groupActivity(items: Activity[]): Post[] {
  const posts: Post[] = [];
  for (const item of items) {
    const last = posts.at(-1);
    if (item.kind !== "like") posts.push(item);
    else if (last?.kind === "likes" && continues(last, item)) {
      last.likes.push(item);
    } else posts.push(newPost(item));
  }
  return posts;
}
