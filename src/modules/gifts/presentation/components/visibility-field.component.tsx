import { Lock, type LucideIcon, UserCheck, Users } from "lucide-react";

import { Select } from "@/shared/ui/forms/select.component";

import { VISIBILITIES, type Visibility } from "../../domain/gift.entity";

const ICONS: Record<Visibility, LucideIcon> = {
  friends: Users,
  chosen: UserCheck,
  private: Lock,
};

const isVisibility = (value: string): value is Visibility =>
  VISIBILITIES.some((visibility) => visibility === value);

type VisibilityFieldProps = {
  /** Null en la lista propia. */
  ownerName: string | null;
  value: Visibility;
  onChange: (value: Visibility) => void;
};

export function VisibilityField(props: VisibilityFieldProps) {
  const { ownerName, value: selected, onChange } = props;
  const labels: Record<Visibility, string> = {
    friends: ownerName ? `Los gifters de ${ownerName}` : "Todos mis gifters",
    chosen: "Solo los que elija",
    private: "Nadie más",
  };

  const options = VISIBILITIES.map((value) => {
    const Icon = ICONS[value];
    return {
      value,
      label: labels[value],
      icon: <Icon aria-hidden="true" className="size-5 flex-none" />,
    };
  });

  return (
    <Select
      label="Quién lo ve"
      name="visibility"
      options={options}
      defaultValue={selected}
      onChange={(value) => isVisibility(value) && onChange(value)}
    />
  );
}
