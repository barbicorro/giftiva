"use client";

import { personPath } from "@/modules/users";
import { ButtonLink } from "@/shared/ui/actions/button-link.component";
import { Section } from "@/shared/ui/layout/section.component";
import { Title } from "@/shared/ui/layout/title.component";

import { DATES_PATH } from "../../events.routes";
import { DateRow } from "../components/date-row.component";
import { EventMark } from "../components/event-mark.component";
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
    <Section as="h2" title="Próximos eventos">
      {near.length === 0 && <NothingNear />}
      <ul className="empty:hidden">
        {near.map((item) => (
          <DateRow key={item.id} item={item} href={pathOf(item)} hasThumbnail />
        ))}
      </ul>
      <ButtonLink href={DATES_PATH} variant="secondary" className="mt-4 w-full">
        Ver todos
      </ButtonLink>
    </Section>
  );
}

function NothingNear() {
  return (
    <div className="flex items-center gap-4">
      <EventMark photoPath={null} />
      <div>
        <Title as="p" variant="subtitle">
          No hay nada cerca
        </Title>
        <p className="text-ink-soft">
          Los próximos {NEAR_DAYS} días están libres.
        </p>
      </div>
    </div>
  );
}
