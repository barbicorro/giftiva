const count = (amount: number, one: string) =>
  `${amount} ${one}${amount === 1 ? "" : "s"}`;

/** Lo que dice la etiqueta debajo del nombre. */
export function summaryOf(gifts: number, likes: number): string {
  if (gifts + likes === 0) return "Lista para empezar";
  return `${count(gifts, "regalo")} y ${count(likes, "gusto")}`;
}
