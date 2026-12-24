"use client";

import { LayoutGrid, List, type LucideIcon } from "lucide-react";

import { IconButton } from "@/shared/ui/actions/icon-button.component";

import { VIEW_MODES, type ViewMode } from "./view-mode";
import { useViewMode } from "./view-mode-provider.component";

const OPTIONS: Record<ViewMode, { label: string; icon: LucideIcon }> = {
  cards: { label: "Ver como tarjetas", icon: LayoutGrid },
  list: { label: "Ver como lista", icon: List },
};

export function ViewToggle() {
  const { mode, choose } = useViewMode();

  return (
    <div className="flex">
      {VIEW_MODES.map((option) => (
        <IconButton
          key={option}
          {...OPTIONS[option]}
          aria-pressed={option === mode}
          className="text-ink-soft aria-pressed:bg-paper-soft aria-pressed:text-paper"
          onClick={() => choose(option)}
        />
      ))}
    </div>
  );
}
