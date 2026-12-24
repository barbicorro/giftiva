import type { ReactNode } from "react";

import { cx } from "@/shared/styles/cx";
import { Button } from "@/shared/ui/actions/button.component";
import type { ButtonStyle } from "@/shared/ui/actions/button.component";

import { FormError } from "./form-error.component";

type FormActionsProps = Pick<ButtonStyle, "size"> & {
  /** Un botón o un link, según a dónde lleva cancelar. */
  cancel: ReactNode;
  error: string | null;
  isPending: boolean;
  disabled?: boolean;
  /** Cómo se acomodan los botones en una pantalla grande. */
  className?: string;
};

/** Cancelar y guardar, con el error arriba. Va al final de todo formulario. */
export function FormActions(props: FormActionsProps) {
  const { cancel, error, isPending, disabled, size, className } = props;

  return (
    <div className="flex flex-col gap-3">
      <FormError message={error} />
      <div className={cx("grid grid-cols-2 gap-3 sm:flex", className)}>
        {cancel}
        <Button type="submit" size={size} disabled={disabled ?? isPending}>
          {isPending ? "Guardando…" : "Guardar"}
        </Button>
      </div>
    </div>
  );
}
