import { WrappedCard } from "@/shared/ui/layout/wrapped-card";

import { invitedLoginPath, LOGIN_PATH } from "../../auth.routes";
import { SignUpForm } from "../components/sign-up-form";
import { SwitchLink } from "../components/switch-link";

const WELCOME = {
  title: "Empezá tu lista de deseos.",
  note: "Agregá tus favoritos y compartilos con tus gifters.",
};

const invitedBy = (name: string) => ({
  title: `${name} te invitó.`,
  note: "Creá tu cuenta para ver su lista y armar la tuya.",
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
