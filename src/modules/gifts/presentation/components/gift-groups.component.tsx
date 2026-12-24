import type { ComponentProps } from "react";

import { Section } from "@/shared/ui/layout/section.component";
import { Stack } from "@/shared/ui/layout/stack.component";

import { GiftList } from "./gift-list.component";

/** Los destacados van primero, con su título. Sin ninguno es una sola lista. */
export function GiftGroups({
  gifts,
  ...list
}: ComponentProps<typeof GiftList>) {
  const featured = gifts.filter(({ isFeatured }) => isFeatured);
  const others = gifts.filter(({ isFeatured }) => !isFeatured);
  if (featured.length === 0) return <GiftList {...list} gifts={others} />;

  return (
    <Stack>
      <Section as="h3" title="Destacados">
        <GiftList {...list} gifts={featured} />
      </Section>
      {others.length > 0 && (
        <Section as="h3" title="Más ideas">
          <GiftList {...list} gifts={others} />
        </Section>
      )}
    </Stack>
  );
}
