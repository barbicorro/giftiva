import { EntityIcon } from "@/shared/ui/display/entity-icon.component";
import type { Option } from "@/shared/ui/forms/option-row.component";

import type { Category } from "../domain/category.entity";

export const toOption = ({ id, name, icon }: Category): Option => ({
  value: id,
  label: name,
  icon: icon && <EntityIcon icon={icon} />,
});
