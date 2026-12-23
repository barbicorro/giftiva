import { Page } from "@/shared/ui/layout/page";
import { WithAside } from "@/shared/ui/layout/with-aside";

export default function Loading() {
  return (
    <output aria-label="Cargando" className="motion-safe:animate-pulse">
      <Page>
        <WithAside aside={<div className="h-60 rounded-panel bg-paper-soft" />}>
          <div className="h-96 rounded-panel bg-paper-soft" />
        </WithAside>
      </Page>
    </output>
  );
}
