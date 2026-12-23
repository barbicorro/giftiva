import { RedirectForm } from "@/shared/ui/forms/redirect-form";
import { WrappedCard } from "@/shared/ui/layout/wrapped-card";

import { acceptInvitationAction } from "../actions/invitations.actions";

type AcceptInvitationViewProps = { code: string; inviterName: string };

/** Para quien abre el link y ya tiene cuenta. */
export function AcceptInvitationView(props: AcceptInvitationViewProps) {
  const { code, inviterName } = props;

  return (
    <WrappedCard
      title="Giftiva"
      note={`${inviterName} te invitó. Si aceptás, cada uno ve la lista del otro.`}
    >
      <RedirectForm
        action={acceptInvitationAction.bind(null, code)}
        submitLabel="Aceptar"
        pendingLabel="Aceptando…"
      />
    </WrappedCard>
  );
}
