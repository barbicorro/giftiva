import { Plus } from "lucide-react";

import { CategoryFilter } from "@/modules/categories";
import { Button } from "@/shared/ui/actions/button.component";
import { SearchInput } from "@/shared/ui/forms/search-input.component";

import type { GiftFilter } from "../hooks/use-gift-filter";

type GiftsToolbarProps = {
  filter: GiftFilter;
  /** Sin esto no hay botón para agregar. */
  onAdd?: () => void;
};

/** En el celular el buscador ocupa toda una fila, así se lee lo que se escribe. */
export function GiftsToolbar({ filter, onAdd }: GiftsToolbarProps) {
  return (
    <div className="mb-6 flex flex-wrap gap-3">
      <div className="w-full md:w-auto md:flex-1">
        <SearchInput
          label="Buscar regalos"
          value={filter.search}
          onChange={filter.setSearch}
        />
      </div>
      <div className="min-w-0 flex-1 empty:hidden md:max-w-64">
        <CategoryFilter
          availableIds={filter.availableIds}
          selectedIds={filter.selectedIds}
          onChange={filter.setSelectedIds}
        />
      </div>
      {onAdd && (
        <Button className="min-h-13" onClick={onAdd}>
          <Plus aria-hidden="true" className="size-5" />
          Agregar
        </Button>
      )}
    </div>
  );
}
