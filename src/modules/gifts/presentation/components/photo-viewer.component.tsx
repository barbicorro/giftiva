"use client";

import { X } from "lucide-react";
import type { MouseEvent } from "react";

import { useModalDialog } from "@/shared/hooks/use-modal-dialog";
import { IconButton } from "@/shared/ui/actions/icon-button.component";
import { Photo } from "@/shared/ui/display/photo.component";

type PhotoViewerProps = { path: string; name: string; onClose: () => void };

export function PhotoViewer({ path, name, onClose }: PhotoViewerProps) {
  const { props: dialog } = useModalDialog({ onClose });

  function closeOnBackdrop(event: MouseEvent<HTMLDialogElement>) {
    if (event.target === event.currentTarget) onClose();
  }

  return (
    // oxlint-disable-next-line jsx-a11y/click-events-have-key-events, jsx-a11y/no-noninteractive-element-interactions -- con teclado se cierra con Escape o con el botón
    <dialog
      {...dialog}
      aria-label={`Foto de ${name}`}
      className="m-0 h-dvh max-h-none w-full max-w-none items-center justify-center bg-transparent p-4 backdrop:bg-ink/85 open:flex"
      onClick={closeOnBackdrop}
    >
      <Photo
        path={path}
        alt={name}
        className="max-h-full min-h-0 max-w-full rounded-card object-contain!"
      />
      <IconButton
        label="Cerrar la foto"
        icon={X}
        onClick={onClose}
        className="absolute top-3 right-3 rounded-full bg-white text-ink"
      />
    </dialog>
  );
}
