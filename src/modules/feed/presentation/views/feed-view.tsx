"use client";

import { usePeople } from "@/modules/users";
import { cx } from "@/shared/styles/cx";
import { Button } from "@/shared/ui/actions/button";
import { EmptyState } from "@/shared/ui/layout/empty-state";
import { PageTitle } from "@/shared/ui/layout/page-title";

import { FeedPost } from "../components/feed-post";
import { useFeed } from "../hooks/use-feed";

export function FeedView({ viewerId }: { viewerId: string }) {
  const people = usePeople();
  const { posts, hasMore, isLoadingMore, loadMore } = useFeed();

  return (
    <section aria-labelledby="novedades">
      <PageTitle id="novedades">Novedades</PageTitle>
      {posts.length === 0 && (
        <EmptyState>
          Acá vas a ver lo que agreguen tus amigos. Invitá a alguien para
          empezar.
        </EmptyState>
      )}
      <ul className="mt-6 grid grid-flow-dense gap-x-6 gap-y-10 empty:hidden sm:grid-cols-2">
        {posts.map((post) => (
          <li
            key={post.id}
            // Lo que no tiene foto ocupa toda la fila, para no dejar un hueco.
            className={cx("min-w-0", post.kind !== "gift" && "sm:col-span-2")}
          >
            <FeedPost post={post} people={people} viewerId={viewerId} />
          </li>
        ))}
      </ul>
      {hasMore && (
        <Button
          variant="secondary"
          className="mt-5 w-full"
          disabled={isLoadingMore}
          onClick={loadMore}
        >
          {isLoadingMore ? "Cargando…" : "Ver más"}
        </Button>
      )}
    </section>
  );
}
