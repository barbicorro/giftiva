import { AuthCard } from "../components/auth-card";
import { LoginForm } from "../components/login-form";

export function LoginView() {
  return (
    <AuthCard title="Giftiva" note="Lo que nos gustaría que nos regalen.">
      <LoginForm />
      <p className="mt-5 text-center text-sm text-ink-soft">
        ¿No tenés cuenta? Pedile un link a alguien que ya esté.
      </p>
    </AuthCard>
  );
}
