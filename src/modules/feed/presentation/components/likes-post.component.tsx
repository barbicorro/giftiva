import { Heart } from "lucide-react";
import Link from "next/link";

import { personPath, type ThemedUser } from "@/modules/users";
import { cx } from "@/shared/styles/cx";
import { themeStyle } from "@/shared/theme/theme";
import { EntityIcon } from "@/shared/ui/display/entity-icon.component";
import { Tag } from "@/shared/ui/display/tag.component";

import type { LikesPost as Likes } from "../group-activity";
import {
  PICTURE,
  PostCard,
  type PostFrame,
  TITLE_LINK,
} from "./post-card.component";

const ICONS_MAX = 3;

const list = new Intl.ListFormat("es", { type: "conjunction" });

type LikesPostProps = PostFrame & { post: Likes; owner: ThemedUser };

export function LikesPost({ post, owner, ...frame }: LikesPostProps) {
  return (
    <PostCard
      {...frame}
      picture={
        <LikesPicture likes={post.likes} owner={owner} mode={frame.mode} />
      }
      eyebrow={
        <Tag icon={<Heart aria-hidden="true" className="size-3.5 flex-none" />}>
          Gustos
        </Tag>
      }
      title={
        <Link href={personPath(owner.id)} className={TITLE_LINK}>
          {list.format(post.likes.map(({ label }) => label))}
        </Link>
      }
    />
  );
}

type LikesPictureProps = Pick<Likes, "likes"> &
  Pick<LikesPostProps, "owner" | "mode">;

/** Los íconos sobre el color de la persona. */
function LikesPicture({ likes, owner, mode }: LikesPictureProps) {
  const size = mode === "cards" ? "size-10" : "size-6 sm:size-8";
  const withIcon = likes.filter(({ icon }) => icon).slice(0, ICONS_MAX);

  return (
    <div
      aria-hidden="true"
      style={themeStyle(owner.theme)}
      className={cx(
        PICTURE,
        "flex items-center justify-center bg-paper-soft text-paper",
        mode === "cards" ? "gap-7" : "gap-1.5",
      )}
    >
      {withIcon.map(({ id, icon }) => (
        <EntityIcon key={id} icon={icon} className={size} />
      ))}
      {withIcon.length === 0 && <Heart className={size} />}
    </div>
  );
}
