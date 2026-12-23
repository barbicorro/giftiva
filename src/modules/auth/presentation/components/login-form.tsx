import { RedirectForm } from "@/shared/ui/forms/redirect-form";

import { signInAction } from "../actions/auth.actions";
import { EmailField, PasswordField } from "./auth-fields";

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
