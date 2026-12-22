import type { ThemedUser } from "@/modules/users";
import { Chip } from "@/shared/ui/display/chip";
import { EntityIcon } from "@/shared/ui/display/entity-icon";

import { describePost } from "../describe-post";
import type { LikesPost, Post } from "../group-activity";
import { GiftPost } from "./gift-post";
import { PostHeader } from "./post-header";

type FeedPostProps = { post: Post; people: ThemedUser[]; viewerId: string };

export function FeedPost({ post, people, viewerId }: FeedPostProps) {
  const actor = people.find(({ id }) => id === post.actorId);
  const owner = people.find(({ id }) => id === post.ownerId);
  // Alguien que entró recién puede no estar todavía entre las personas.
  if (!actor || !owner) return null;

  return (
    <article className="flex flex-col gap-3">
      <PostHeader
        actor={actor}
        text={describePost(post, { owner, viewerId })}
        createdAt={post.createdAt}
      />
      {post.kind === "gift" && <GiftPost gift={post} />}
      {post.kind === "likes" && <LikeChips likes={post.likes} />}
    </article>
  );
}

function LikeChips({ likes }: Pick<LikesPost, "likes">) {
  return (
    <ul className="flex flex-wrap gap-2">
      {likes.map(({ id, label, icon }) => (
        <li key={id} className="max-w-full">
          <Chip icon={icon && <EntityIcon icon={icon} />}>{label}</Chip>
        </li>
      ))}
    </ul>
  );
}
