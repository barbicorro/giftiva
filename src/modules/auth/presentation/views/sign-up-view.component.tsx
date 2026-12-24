import { WrappedCard } from "@/shared/ui/layout/wrapped-card.component";

import { invitedLoginPath, LOGIN_PATH } from "../../auth.routes";
import { SignUpForm } from "../components/sign-up-form.component";
import { SwitchLink } from "../components/switch-link.component";

const WELCOME = {
  title: "Empezá tu lista de deseos.",
  note: "Compartila con tus gifters.",
};

const invitedBy = (name: string) => ({
  title: `${name} te invitó.`,
  note: "Creá tu cuenta para ver su lista.",
});

type SignUpViewProps = {
  invitation: { code: string; inviterName: string } | null;
};

export function SignUpView({ invitation }: SignUpViewProps) {
  return (
    <WrappedCard
      {...(invitation ? invitedBy(invitation.inviterName) : WELCOME)}
    >
      <SignUpForm invitation={invitation?.code ?? null} />
      <SwitchLink
        question="¿Ya tenés cuenta?"
        label="Entrar"
        href={invitation ? invitedLoginPath(invitation.code) : LOGIN_PATH}
      />
    </WrappedCard>
  );
}
