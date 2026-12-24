import { RedirectForm } from "@/shared/ui/forms/redirect-form.component";
import { WrappedCard } from "@/shared/ui/layout/wrapped-card.component";

import { acceptInvitationAction } from "../actions/invitations.actions";

type AcceptInvitationViewProps = { code: string; inviterName: string };

/** Para quien abre el link y ya tiene cuenta. */
export function AcceptInvitationView(props: AcceptInvitationViewProps) {
  const { code, inviterName } = props;

  return (
    <WrappedCard intro={`${inviterName} te invitó a compartir listas`}>
      <RedirectForm
        action={acceptInvitationAction.bind(null, code)}
        submitLabel="Aceptar"
        pendingLabel="Aceptando…"
      />
    </WrappedCard>
  );
}
