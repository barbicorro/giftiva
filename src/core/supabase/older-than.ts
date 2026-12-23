import type { Cursor } from "@/core/pagination/page";

/** Para `.or()`, con lo más nuevo primero y el id como desempate. */
export const olderThan = ({ createdAt, id }: Cursor): string =>
  `created_at.lt."${createdAt}",and(created_at.eq."${createdAt}",id.lt.${id})`;
