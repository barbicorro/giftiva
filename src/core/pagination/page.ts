/** Desde dónde seguir. El id desempata lo que se guardó en el mismo momento. */
export type Cursor = { createdAt: string; id: string };

export type Page<T> = { items: T[]; next: Cursor | null };

/** Se pide uno de más: dice si hay otra página, sin contar todo. */
export const limitFor = (pageSize: number) => pageSize + 1;

export function toPage<T extends Cursor>(
  found: T[],
  pageSize: number,
): Page<T> {
  const items = found.slice(0, pageSize);
  const last = items.at(-1);
  const hasMore = found.length > pageSize && last !== undefined;
  return {
    items,
    next: hasMore ? { createdAt: last.createdAt, id: last.id } : null,
  };
}

/** Lo que lee `parseCursor` del otro lado. */
export const cursorParams = (cursor: Cursor | null): Record<string, string> =>
  cursor ? { before: cursor.createdAt, beforeId: cursor.id } : {};
