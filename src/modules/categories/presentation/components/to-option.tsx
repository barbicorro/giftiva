import { EntityIcon } from "@/shared/ui/entity-icon";
import type { Option } from "@/shared/ui/option-row";

import type { Category } from "../../domain/category.entity";

export const toOption = ({ id, name, icon }: Category): Option => ({
  value: id,
  label: name,
  icon: icon && <EntityIcon icon={icon} />,
});
