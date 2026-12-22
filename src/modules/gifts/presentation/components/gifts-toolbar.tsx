import { Plus } from "lucide-react";

import { CategoryFilter } from "@/modules/categories";
import { Button } from "@/shared/ui/button";
import { SearchInput } from "@/shared/ui/search-input";

type GiftsToolbarProps = {
  isMine: boolean;
  search: string;
  onSearch: (text: string) => void;
  availableIds: string[];
  selectedIds: string[];
  onFilter: (ids: string[]) => void;
  onAdd: () => void;
};

/** En el celular el buscador ocupa toda una fila, así se lee lo que se escribe. */
export function GiftsToolbar(props: GiftsToolbarProps) {
  const { isMine, search, onSearch, onFilter, onAdd } = props;

  return (
    <div className="mt-4 flex flex-wrap gap-3">
      <div className="w-full md:w-auto md:flex-1">
        <SearchInput
          label="Buscar regalos"
          value={search}
          onChange={onSearch}
        />
      </div>
      <div className="min-w-0 flex-1 empty:hidden md:max-w-64">
        <CategoryFilter
          availableIds={props.availableIds}
          selectedIds={props.selectedIds}
          onChange={onFilter}
        />
      </div>
      <Button className="min-h-13" onClick={onAdd}>
        <Plus aria-hidden="true" className="size-5" />
        {isMine ? "Agregar" : "Anotar"}
      </Button>
    </div>
  );
}
