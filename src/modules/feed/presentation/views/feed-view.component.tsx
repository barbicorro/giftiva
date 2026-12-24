"use client";

import { OwnGiftSheet, useGiftCopy } from "@/modules/gifts";
import { usePeople } from "@/modules/users";
import { cx } from "@/shared/styles/cx";
import { LoadMore } from "@/shared/ui/actions/load-more.component";
import { EmptyState } from "@/shared/ui/layout/empty-state.component";
import { Section } from "@/shared/ui/layout/section.component";
import { CARD_GRID } from "@/shared/view-mode/card-grid";
import { useViewMode } from "@/shared/view-mode/view-mode-provider.component";
import { ViewToggle } from "@/shared/view-mode/view-toggle.component";

import { FeedPost } from "../components/feed-post.component";
import { useFeed } from "../hooks/use-feed";

export function FeedView({ viewerId }: { viewerId: string }) {
  const people = usePeople();
  const { posts, more } = useFeed();
  const copy = useGiftCopy();
  const { mode } = useViewMode();

  return (
    <Section as="h1" title="Novedades" action={<ViewToggle />}>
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
            ? cx("-mb-10", CARD_GRID)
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
            onCopy={copy.start}
          />
        ))}
      </ul>
      <LoadMore {...more} />
      {copy.template && (
        <OwnGiftSheet
          viewerId={viewerId}
          template={copy.template}
          onClose={copy.close}
        />
      )}
    </Section>
  );
}
