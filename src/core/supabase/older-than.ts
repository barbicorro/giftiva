import type { Cursor } from "@/core/pagination/page";

/** Para `.or()`, con lo más nuevo primero y el id como desempate. */
export const olderThan = (
  { date, id }: Cursor,
  column = "created_at",
): string => `${column}.lt."${date}",and(${column}.eq."${date}",id.lt.${id})`;
