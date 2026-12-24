import { APP_INTRO } from "@/shared/brand";
import { WrappedCard } from "@/shared/ui/layout/wrapped-card.component";

import { invitedLoginPath, LOGIN_PATH } from "../../auth.routes";
import { SignUpForm } from "../components/sign-up-form.component";
import { SwitchLink } from "../components/switch-link.component";

const invitedBy = (name: string) => `${name} te invitó a ver su lista`;

type SignUpViewProps = {
  invitation: { code: string; inviterName: string } | null;
};

export function SignUpView({ invitation }: SignUpViewProps) {
  return (
    <WrappedCard
      intro={invitation ? invitedBy(invitation.inviterName) : APP_INTRO}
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
