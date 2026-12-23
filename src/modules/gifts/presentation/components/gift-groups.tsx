import type { ComponentProps } from "react";

import { Title } from "@/shared/ui/layout/title";

import { GiftList } from "./gift-list";

/** Los destacados van primero, con su título. Sin ninguno es una sola lista. */
export function GiftGroups({
  gifts,
  ...list
}: ComponentProps<typeof GiftList>) {
  const featured = gifts.filter(({ isFeatured }) => isFeatured);
  const others = gifts.filter(({ isFeatured }) => !isFeatured);
  if (featured.length === 0) return <GiftList {...list} gifts={others} />;

  return (
    <>
      <GroupTitle>Destacados</GroupTitle>
      <GiftList {...list} gifts={featured} />
      {others.length > 0 && (
        <>
          <GroupTitle>Más ideas</GroupTitle>
          <GiftList {...list} gifts={others} />
        </>
      )}
    </>
  );
}

function GroupTitle({ children }: { children: string }) {
  return (
    <Title as="h3" className="mb-heading not-first-of-type:mt-section">
      {children}
    </Title>
  );
}
