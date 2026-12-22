import { ArrowUpRight } from "lucide-react";

/** Null si el link no sirve: la base acepta algunos que la app rechaza. */
function storeOf(url: string): string | null {
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return null;
  }
}

type StoreLinkProps = {
  url: string;
  giftName: string;
};

export function StoreLink({ url, giftName }: StoreLinkProps) {
  const store = storeOf(url);
  if (!store) return null;

  return (
    <div>
      <a
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Ver ${giftName} en ${store}`}
        className="inline-flex min-h-11 max-w-full items-center gap-2 font-bold text-paper underline underline-offset-4"
      >
        <span className="truncate">{store}</span>
        <ArrowUpRight aria-hidden="true" className="size-4 flex-none" />
      </a>
    </div>
  );
}
