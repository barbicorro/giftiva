"use client";

import { CalendarPlus } from "lucide-react";
import { useState } from "react";

import { Button } from "@/shared/ui/actions/button.component";
import { EmptyState } from "@/shared/ui/layout/empty-state.component";
import { Section } from "@/shared/ui/layout/section.component";

import type { CalendarEvent } from "../../domain/event.entity";
import { DateList } from "../components/date-list.component";
import { EventForm } from "../components/event-form.component";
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
    <>
      <Section
        as="h1"
        title="Próximos eventos"
        action={
          <Button onClick={() => setEditing({ event: null })}>
            <CalendarPlus aria-hidden="true" className="size-5" />
            Crear<span className="sr-only"> evento</span>
          </Button>
        }
      >
        {upcoming.length === 0 && (
          <EmptyState>
            Acá vas a ver los cumpleaños de tus gifters y los eventos que
            compartan.
          </EmptyState>
        )}
        {upcoming.length > 0 && <DateList items={upcoming} {...list} />}
      </Section>
      {past.length > 0 && (
        <Section as="h2" title="Ya pasaron">
          <DateList items={past} {...list} />
        </Section>
      )}
      {editing && (
        <EventForm
          viewerId={viewerId}
          event={editing.event}
          onClose={() => setEditing(null)}
        />
      )}
    </>
  );
}
