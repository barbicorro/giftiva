import { signInAction } from "../actions/auth.actions";
import { AuthForm, EmailField, PasswordField } from "./auth-form";

export function LoginForm() {
  return (
    <AuthForm
      action={signInAction}
      submitLabel="Entrar"
      pendingLabel="Entrando…"
    >
      <EmailField />
      <PasswordField autoComplete="current-password" />
    </AuthForm>
  );
}
