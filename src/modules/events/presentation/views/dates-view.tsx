"use client";

import { CalendarPlus } from "lucide-react";
import { useState } from "react";

import { Button } from "@/shared/ui/actions/button";
import { EmptyState } from "@/shared/ui/layout/empty-state";
import { PageTitle } from "@/shared/ui/layout/page-title";
import { SectionHeading } from "@/shared/ui/layout/section-heading";

import type { CalendarEvent } from "../../domain/event.entity";
import { DateList } from "../components/date-list";
import { EventForm } from "../components/event-form";
import { useDates } from "../hooks/use-dates";

/** Sin evento es uno nuevo. */
type Editing = { event: CalendarEvent | null };

export function DatesView({ viewerId }: { viewerId: string }) {
  const { upcoming, past } = useDates(viewerId);
  const [editing, setEditing] = useState<Editing | null>(null);
  const list = {
    viewerId,
    onEdit: (event: CalendarEvent) => setEditing({ event }),
  };

  return (
    <div className="page-width page-height max-w-3xl">
      <div className="mb-heading flex flex-wrap items-center justify-between gap-x-4 gap-y-3">
        <PageTitle>Próximos eventos</PageTitle>
        <Button onClick={() => setEditing({ event: null })}>
          <CalendarPlus aria-hidden="true" className="size-5" />
          Crear evento
        </Button>
      </div>
      {upcoming.length === 0 && (
        <EmptyState>
          Acá vas a ver los cumpleaños de tus gifters y los eventos que
          compartan.
        </EmptyState>
      )}
      {upcoming.length > 0 && <DateList items={upcoming} {...list} />}
      {past.length > 0 && (
        <section aria-labelledby="pasadas" className="mt-section">
          <SectionHeading id="pasadas" title="Ya pasaron" />
          <DateList items={past} {...list} />
        </section>
      )}
      {editing && (
        <EventForm
          viewerId={viewerId}
          event={editing.event}
          onClose={() => setEditing(null)}
        />
      )}
    </div>
  );
}
