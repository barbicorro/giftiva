import { formatPrice } from "../format-price";

type GiftSummaryProps = { price: number | null; reason: string | null };

/** Lo que se cuenta de un regalo debajo de su nombre. */
export function GiftSummary({ price, reason }: GiftSummaryProps) {
  return (
    <>
      {price !== null && (
        <p className="mt-1 text-lg leading-snug font-bold">
          {formatPrice(price)}
        </p>
      )}
      {reason && (
        <p className="mt-0.5 whitespace-pre-line text-ink-soft wrap-anywhere">
          {reason}
        </p>
      )}
    </>
  );
}
