"use client";

import { Pencil } from "lucide-react";

import { personPath } from "@/modules/users";
import { Photo } from "@/shared/ui/display/photo.component";
import { MenuAction } from "@/shared/ui/overlays/menu-item.component";
import { MoreMenu } from "@/shared/ui/overlays/more-menu.component";

import type { CalendarEvent } from "../../domain/event.entity";
import type { DateItem } from "../dates-from";
import { DateRow } from "./date-row.component";
import { EventGuests } from "./event-guests.component";
import { EventMenu } from "./event-menu.component";
import { HostGiftLink } from "./host-gift-link.component";

type RowProps = {
  viewerId: string;
  onEdit: (event: CalendarEvent) => void;
};

type DateListProps = RowProps & { items: DateItem[] };

export function DateList({ items, ...row }: DateListProps) {
  return (
    <ul className="divide-y divide-line/30">
      {items.map((item) => (
        <DateListRow key={item.id} item={item} {...row} />
      ))}
    </ul>
  );
}

function DateListRow({ item, ...row }: RowProps & { item: DateItem }) {
  if (item.kind === "birthday") {
    return <DateRow item={item} href={personPath(item.person.id)} />;
  }
  const { event } = item;

  return (
    <DateRow item={item} action={<EventAction event={event} {...row} />}>
      {event.description && (
        <p className="mt-1 whitespace-pre-line wrap-anywhere">
          {event.description}
        </p>
      )}
      {event.photoPath && (
        <Photo
          path={event.photoPath}
          alt=""
          className="mt-3 aspect-3/2 w-full max-w-sm rounded-card"
        />
      )}
      <EventGuests event={event} viewerId={row.viewerId} />
      {event.ownerId !== row.viewerId && (
        <HostGiftLink hostId={event.ownerId} />
      )}
    </DateRow>
  );
}

function EventAction(props: RowProps & { event: CalendarEvent }) {
  const { event, viewerId, onEdit } = props;
  if (event.ownerId !== viewerId) return <EventMenu event={event} />;

  return (
    <MoreMenu label={`Opciones de ${event.name}`}>
      <MenuAction icon={Pencil} onClick={() => onEdit(event)}>
        Editar
      </MenuAction>
    </MoreMenu>
  );
}
