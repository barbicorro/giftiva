"use client";

import { type ReactNode, useActionState } from "react";

import { Button } from "@/shared/ui/actions/button.component";

import { FormError } from "./form-error.component";

type RedirectFormProps = {
  /** Devuelve el error, o cambia de página. */
  action: (previous: string | null, form: FormData) => Promise<string | null>;
  submitLabel: string;
  pendingLabel: string;
  children?: ReactNode;
};

/** Para lo que termina en otra página. Para guardar y quedarse está `Sheet`. */
export function RedirectForm(props: RedirectFormProps) {
  const { submitLabel, pendingLabel, children } = props;
  const [error, action, pending] = useActionState(props.action, null);

  return (
    <form action={action} className="flex flex-col gap-3">
      {children}
      <FormError message={error} />
      <Button type="submit" size="lg" disabled={pending}>
        {pending ? pendingLabel : submitLabel}
      </Button>
    </form>
  );
}
