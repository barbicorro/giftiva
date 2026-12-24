import { formatPrice } from "../format-price";

type GiftPriceProps = {
  price: number | null;
  /** Con precio y `price` en null, está oculto y no se dibuja nada. */
  hasPrice: boolean;
};

export function GiftPrice({ price, hasPrice }: GiftPriceProps) {
  if (price === null && hasPrice) return null;
  const text = price === null ? "Sin precio" : formatPrice(price);
  return (
    <p className="mt-1 text-base leading-snug font-bold text-paper">{text}</p>
  );
}

export function GiftReason({ reason }: { reason: string | null }) {
  if (!reason) return null;
  return (
    <p className="mt-1 text-sm whitespace-pre-line text-ink-soft wrap-anywhere">
      {reason}
    </p>
  );
}

type GiftSummaryProps = GiftPriceProps & { reason: string | null };

/** Lo que se cuenta de un regalo debajo de su nombre. */
export function GiftSummary({ reason, ...price }: GiftSummaryProps) {
  return (
    <>
      <GiftPrice {...price} />
      <GiftReason reason={reason} />
    </>
  );
}
