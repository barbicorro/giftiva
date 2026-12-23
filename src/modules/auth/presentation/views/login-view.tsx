import { WrappedCard } from "@/shared/ui/layout/wrapped-card";

import { LoginForm } from "../components/login-form";

/** Con una invitación, vuelve a ella después de entrar. */
export function LoginView({ invitation }: { invitation: string | null }) {
  return (
    <WrappedCard title="Giftiva" note="Lo que nos gustaría que nos regalen.">
      <LoginForm invitation={invitation} />
      {!invitation && (
        <p className="mt-5 text-center text-sm text-ink-soft">
          ¿No tenés cuenta? Pedile un link a alguien que ya esté.
        </p>
      )}
    </WrappedCard>
  );
}
