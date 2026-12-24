"use client";

import { useState } from "react";

import { useFriends } from "@/modules/users";
import { Checkbox } from "@/shared/ui/forms/checkbox.component";
import {
  CountedTextarea,
  Field,
  Input,
} from "@/shared/ui/forms/field.component";
import { PhotoPicker } from "@/shared/ui/forms/photo-picker.component";
import { Sheet } from "@/shared/ui/overlays/sheet.component";

import {
  type CalendarEvent,
  EVENT_DATE_MAX,
  EVENT_DATE_MIN,
  EVENT_DESCRIPTION_MAX_LENGTH,
  EVENT_NAME_MAX_LENGTH,
} from "../../domain/event.entity";
import { useDeleteEvent } from "../hooks/use-delete-event";
import { useSaveEvent } from "../hooks/use-save-event";
import { GuestsField } from "./guests-field.component";

type EventFormProps = {
  viewerId: string;
  event: CalendarEvent | null;
  onClose: () => void;
};

export function EventForm({ viewerId, event, onClose }: EventFormProps) {
  const friends = useFriends(viewerId);
  const save = useSaveEvent(event?.id ?? null);
  const remove = useDeleteEvent();
  const [guestIds, setGuestIds] = useState(event?.guestIds ?? []);
  const removal = event
    ? { id: event.id, mutation: remove, item: event.name, label: "Borrar" }
    : undefined;

  return (
    <Sheet
      title={event ? "Editar evento" : "Nuevo evento"}
      save={save}
      removal={removal}
      onClose={onClose}
    >
      <EventFields event={event} />
      <GuestsField friends={friends} ids={guestIds} onChange={setGuestIds} />
    </Sheet>
  );
}

function EventFields({ event }: { event: CalendarEvent | null }) {
  return (
    <>
      <Field label="¿Qué es?">
        <Input
          name="name"
          required
          maxLength={EVENT_NAME_MAX_LENGTH}
          autoComplete="off"
          placeholder="Navidad"
          defaultValue={event?.name}
          data-autofocus
        />
      </Field>
      <Field label="Fecha">
        <Input
          type="date"
          name="date"
          required
          min={EVENT_DATE_MIN}
          max={EVENT_DATE_MAX}
          defaultValue={event?.date}
        />
      </Field>
      <Field label="Descripción" optional>
        <CountedTextarea
          name="description"
          rows={2}
          maxLength={EVENT_DESCRIPTION_MAX_LENGTH}
          placeholder="Cena en lo de Ana, cada uno lleva algo."
          defaultValue={event?.description ?? ""}
        />
      </Field>
      <Checkbox
        name="is_yearly"
        label="Se repite todos los años"
        hint="Como Navidad o un aniversario."
        defaultChecked={event?.isYearly}
      />
      <PhotoPicker
        name="photo"
        label="Foto"
        currentPath={event?.photoPath ?? null}
        shape="square"
      />
    </>
  );
}
