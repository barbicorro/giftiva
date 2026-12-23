"use client";

import { personPath } from "@/modules/users";
import { ButtonLink } from "@/shared/ui/actions/button-link";
import { SectionHeading } from "@/shared/ui/layout/section-heading";

import { DATES_PATH } from "../../events.routes";
import { DateRow } from "../components/date-row";
import type { DateItem } from "../dates-from";
import { useDates } from "../hooks/use-dates";

const NEAR_DAYS = 60;
const SHOWN_MAX = 3;

const pathOf = (item: DateItem): string =>
  item.kind === "birthday" ? personPath(item.person.id) : DATES_PATH;

/** Un adelanto de las fechas, para el inicio. */
export function NearDatesView({ viewerId }: { viewerId: string }) {
  const near = useDates(viewerId)
    .upcoming.filter(({ daysLeft }) => daysLeft <= NEAR_DAYS)
    .slice(0, SHOWN_MAX);

  return (
    <section aria-labelledby="fechas">
      <SectionHeading id="fechas" title="Próximos eventos" />
      {near.length === 0 && (
        <p className="mt-1 text-ink-soft">No hay nada cerca.</p>
      )}
      <ul className="empty:hidden">
        {near.map((item) => (
          <DateRow key={item.id} item={item} href={pathOf(item)} hasThumbnail />
        ))}
      </ul>
      <ButtonLink href={DATES_PATH} variant="ghost" className="-ml-4">
        Ver todos
      </ButtonLink>
    </section>
  );
}
