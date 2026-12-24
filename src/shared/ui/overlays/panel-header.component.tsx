import { X } from "lucide-react";
import type { ReactNode } from "react";

import { cx } from "@/shared/styles/cx";
import { IconButton } from "@/shared/ui/actions/icon-button.component";

type PanelHeaderProps = {
  /** Un `Title`: cada panel elige su tamaño y su nivel. */
  children: ReactNode;
  disabled?: boolean;
  className?: string;
  onClose: () => void;
};

/** El título y la cruz de lo que sube desde abajo. */
export function PanelHeader(props: PanelHeaderProps) {
  const { children, disabled, className, onClose } = props;

  return (
    <div
      className={cx(
        "flex flex-none items-start justify-between gap-3 px-5 pt-4",
        className,
      )}
    >
      {children}
      <IconButton
        label="Cerrar"
        icon={X}
        className="-mr-2.5"
        onClick={onClose}
        disabled={disabled}
      />
    </div>
  );
}
