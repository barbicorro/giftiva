import { redirect } from "next/navigation";

import { getUserId } from "@/core/supabase/get-user-id";
import { createServerSupabase } from "@/core/supabase/server";
import { ExpiredInvitationView, SignUpView } from "@/modules/auth";
import { AcceptInvitationView } from "@/modules/invitations";
import { createInvitationsModule } from "@/modules/invitations/invitations.module";
import { personPath } from "@/modules/users";

import { loadPeople } from "../../_server/load-people";

export default async function InvitationPage({
  params,
}: PageProps<"/invitacion/[codigo]">) {
  const { codigo } = await params;
  const db = await createServerSupabase();
  const invitation = await createInvitationsModule(db).findInvitation(codigo);
  if (!invitation) return <ExpiredInvitationView />;

  const { inviterId, inviterName } = invitation;
  if (!(await getUserId(db))) {
    return <SignUpView code={codigo} inviterName={inviterName} />;
  }

  const people = await loadPeople();
  // Ya son amigos, o es su propio link: la invitación queda para otra persona.
  if (people.some(({ id }) => id === inviterId))
    redirect(personPath(inviterId));
  return <AcceptInvitationView code={codigo} inviterName={inviterName} />;
}
