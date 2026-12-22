"use client";

import { useState } from "react";

import {
  type PresetIcon,
  searchIcons,
} from "@/shared/icon-library/preset-icons";

import { SearchInput } from "./search-input";

type IconSearchProps = {
  selected: string | null;
  onSelect: (name: string) => void;
};

export function IconSearch({ selected, onSelect }: IconSearchProps) {
  const [query, setQuery] = useState("");
  const found = searchIcons(query);

  return (
    <div className="flex flex-col gap-2">
      <SearchInput label="Buscar ícono" value={query} onChange={setQuery} />
      {found.length === 0 && (
        <p className="text-ink-soft">No encontramos ningún ícono.</p>
      )}
      <div className="grid max-h-52 grid-cols-[repeat(auto-fill,minmax(2.75rem,1fr))] gap-1 overflow-y-auto p-1">
        {found.map((preset) => (
          <IconOption
            key={preset.name}
            preset={preset}
            pressed={preset.name === selected}
            onSelect={onSelect}
          />
        ))}
      </div>
    </div>
  );
}

type IconOptionProps = {
  preset: PresetIcon;
  pressed: boolean;
  onSelect: (name: string) => void;
};

function IconOption({
  preset: { name, label, Icon },
  pressed,
  onSelect,
}: IconOptionProps) {
  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      aria-pressed={pressed}
      onClick={() => onSelect(name)}
      className="grid min-h-11 place-items-center rounded-control transition-colors not-aria-pressed:hover:bg-paper-soft aria-pressed:bg-paper aria-pressed:text-white"
    >
      <Icon aria-hidden="true" className="size-6" />
    </button>
  );
}
