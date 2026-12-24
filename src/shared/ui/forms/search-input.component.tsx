import { Search } from "lucide-react";

import { SEARCH_MAX_LENGTH } from "@/shared/search/normalize-text";

import { Input } from "./field.component";

type SearchInputProps = {
  label: string;
  value: string;
  onChange: (text: string) => void;
};

export function SearchInput({ label, value, onChange }: SearchInputProps) {
  return (
    <div className="relative min-w-0">
      <Search
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-4 size-5 -translate-y-1/2 text-ink-soft"
      />
      <Input
        type="search"
        aria-label={label}
        placeholder={label}
        className="pl-12"
        maxLength={SEARCH_MAX_LENGTH}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        // Enter busca: no tiene que guardar el formulario que lo contiene.
        onKeyDown={(event) => {
          if (event.key !== "Enter") return;
          event.preventDefault();
          // Ya buscó mientras se escribía: cierra el teclado para ver qué encontró.
          event.currentTarget.blur();
        }}
      />
    </div>
  );
}
