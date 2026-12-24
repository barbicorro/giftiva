import { type FriendGiftHandlers, GiftReactions } from "@/modules/gifts";
import type { ThemedUser } from "@/modules/users";
import { cx } from "@/shared/styles/cx";
import type { ViewMode } from "@/shared/view-mode/view-mode";

import { describePost } from "../describe-post";
import type { Post } from "../group-activity";
import { GiftPost } from "./gift-post";
import { LikesPost } from "./likes-post";
import { PersonPost } from "./person-post";
import { PostHeader } from "./post-header";

const ITEMS: Record<ViewMode, string> = {
  cards: "row-span-4 grid grid-cols-1 grid-rows-subgrid pb-10",
  list: "py-6 first:pt-0",
};

type FeedPostProps = FriendGiftHandlers & {
  post: Post;
  people: ThemedUser[];
  viewerId: string;
  mode: ViewMode;
};

export function FeedPost(props: FeedPostProps) {
  const { post, people, viewerId, mode, onCopy, onClaim } = props;
  const actor = people.find(({ id }) => id === post.actorId);
  const owner = people.find(({ id }) => id === post.ownerId);
  // Alguien que entró recién puede no estar todavía entre las personas.
  if (!actor || !owner) return null;

  const header = (
    <PostHeader
      actor={actor}
      text={describePost(post, { owner, viewerId })}
      createdAt={post.createdAt}
      mode={mode}
    />
  );
  const frame = { mode, header };

  return (
    <li className={cx("min-w-0", ITEMS[mode])}>
      {post.kind === "gift" && (
        <GiftPost
          {...frame}
          gift={post}
          reactions={
            <GiftReactions
              gift={post}
              owner={owner}
              viewerId={viewerId}
              people={people}
              onCopy={onCopy}
              onClaim={onClaim}
            />
          }
        />
      )}
      {post.kind === "likes" && (
        <LikesPost {...frame} post={post} owner={owner} />
      )}
      {post.kind === "person" && <PersonPost {...frame} person={actor} />}
    </li>
  );
}
