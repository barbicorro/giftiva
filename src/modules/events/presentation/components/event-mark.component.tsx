import { CalendarDays } from "lucide-react";

import { Photo } from "@/shared/ui/display/photo.component";

/** La foto del evento, o un ícono si no tiene. */
export function EventMark({ photoPath }: { photoPath: string | null }) {
  if (photoPath) {
    return (
      <Photo
        path={photoPath}
        alt=""
        className="size-16 flex-none rounded-full"
      />
    );
  }
  return (
    <span
      aria-hidden="true"
      className="grid size-16 flex-none place-items-center rounded-full bg-paper-soft text-paper"
    >
      <CalendarDays className="size-7" />
    </span>
  );
}
