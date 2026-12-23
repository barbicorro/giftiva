"use client";

import { usePeople } from "@/modules/users";
import { cx } from "@/shared/styles/cx";
import { LoadMore } from "@/shared/ui/actions/load-more";
import { EmptyState } from "@/shared/ui/layout/empty-state";
import { PageTitle } from "@/shared/ui/layout/page-title";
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
      <div className="flex items-center justify-between gap-4">
        <PageTitle id="novedades">Novedades</PageTitle>
        <ViewToggle />
      </div>
      {posts.length === 0 && (
        <EmptyState>
          Acá vas a ver lo que agreguen tus gifters. Invitá a alguien para
          empezar.
        </EmptyState>
      )}
      <ul
        className={cx(
          "mt-6 empty:hidden",
          mode === "cards"
            ? "grid grid-cols-[repeat(auto-fill,minmax(min(100%,15rem),1fr))] gap-x-6 gap-y-10"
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
