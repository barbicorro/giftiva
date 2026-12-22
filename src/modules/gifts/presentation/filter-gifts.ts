import { normalizeText } from "@/shared/search/normalize-text";

import type { Gift } from "../domain/gift.entity";

type Criteria = { search: string; categoryIds: string[] };

/** Sin texto ni categorías elegidas se ven todos. */
export function filterGifts(
  gifts: Gift[],
  { search, categoryIds }: Criteria,
): Gift[] {
  const text = normalizeText(search);

  return gifts.filter(({ name, reason, categoryId }) => {
    const inCategory =
      categoryIds.length === 0 ||
      (categoryId !== null && categoryIds.includes(categoryId));
    return (
      inCategory && normalizeText(`${name} ${reason ?? ""}`).includes(text)
    );
  });
}
