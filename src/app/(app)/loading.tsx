import { Skeleton } from "@/shared/ui/display/skeleton.component";
import { Page } from "@/shared/ui/layout/page.component";
import { LIST_LAYOUT } from "@/shared/view-mode/list-layout";

const CARDS = ["primera", "segunda", "tercera"];

/** Con la forma de lo que viene: un título y tarjetas con su foto. */
export default function Loading() {
  return (
    <output aria-label="Cargando">
      <Page>
        <Skeleton className="h-9 w-44 rounded-control" />
        <div className={LIST_LAYOUT.cards}>
          {CARDS.map((card) => (
            <div key={card} className="space-y-3 pb-10">
              <Skeleton className="aspect-4/3 rounded-card" />
              <Skeleton className="h-5 w-2/3 rounded-full" />
              <Skeleton className="h-4 w-1/3 rounded-full" />
            </div>
          ))}
        </div>
      </Page>
    </output>
  );
}
