import { formatPrice } from "../format-price";

type GiftPriceProps = {
  price: number | null;
  /** Lo que se lee si no hay precio. Sin esto no se dibuja nada. */
  fallback?: string;
};

export function GiftPrice({ price, fallback }: GiftPriceProps) {
  const text = price === null ? fallback : formatPrice(price);
  if (!text) return null;
  return <p className="text-xl leading-snug font-bold">{text}</p>;
}

export function GiftReason({ reason }: { reason: string | null }) {
  if (!reason) return null;
  return (
    <p className="mt-0.5 text-sm whitespace-pre-line text-ink-soft wrap-anywhere">
      {reason}
    </p>
  );
}

type GiftSummaryProps = { price: number | null; reason: string | null };

/** Lo que se cuenta de un regalo debajo de su nombre. */
export function GiftSummary({ price, reason }: GiftSummaryProps) {
  return (
    <>
      <GiftPrice price={price} />
      <GiftReason reason={reason} />
    </>
  );
}
