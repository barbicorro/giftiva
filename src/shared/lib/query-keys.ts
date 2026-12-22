/** Una sola fuente, para que un módulo pueda refrescar lo que muestra otro. */
export const queryKeys = {
  users: () => ["users"] as const,
  /** Los regalos de todas las listas. */
  allGifts: () => ["gifts"] as const,
  gifts: (ownerId: string) => ["gifts", ownerId] as const,
  feed: () => ["feed"] as const,
  categories: () => ["categories"] as const,
  likes: (ownerId: string) => ["likes", ownerId] as const,
};
