import { RedirectForm } from "@/shared/ui/forms/redirect-form.component";

import { signInAction } from "../actions/auth.actions";
import { EmailField, PasswordField } from "./auth-fields.component";

export function LoginForm({ invitation }: { invitation: string | null }) {
  return (
    <RedirectForm
      action={signInAction.bind(null, invitation)}
      submitLabel="Entrar"
      pendingLabel="Entrando…"
    >
      <EmailField />
      <PasswordField autoComplete="current-password" />
    </RedirectForm>
  );
}
