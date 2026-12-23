"use client";

import { usePeople } from "@/modules/users";
import { cx } from "@/shared/styles/cx";
import { LoadMore } from "@/shared/ui/actions/load-more";
import { EmptyState } from "@/shared/ui/layout/empty-state";
import { TitleBar } from "@/shared/ui/layout/title-bar";
import { CARD_GRID } from "@/shared/view-mode/card-grid";
import { useViewMode } from "@/shared/view-mode/view-mode-provider";
import { ViewToggle } from "@/shared/view-mode/view-toggle";

import { FeedPost } from "../components/feed-post";
import { useFeed } from "../hooks/use-feed";

export function FeedView({ viewerId }: { viewerId: string }) {
  const people = usePeople();
  const { posts, more } = useFeed();
  const { mode } = useViewMode();

  return (
    <section aria-labelledby="novedades">
      <TitleBar
        as="h1"
        id="novedades"
        title="Novedades"
        action={<ViewToggle />}
      />
      {posts.length === 0 && (
        <EmptyState>
          Acá vas a ver lo que agreguen tus gifters. Invitá a alguien para
          empezar.
        </EmptyState>
      )}
      <ul
        className={cx(
          "empty:hidden",
          mode === "cards"
            ? cx("-mb-section", CARD_GRID)
            : "divide-y divide-line/30",
        )}
      >
        {posts.map((post) => (
          <FeedPost
            key={post.id}
            post={post}
            people={people}
            viewerId={viewerId}
            mode={mode}
          />
        ))}
      </ul>
      <LoadMore {...more} />
    </section>
  );
}
