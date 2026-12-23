import { InviteButton } from "@/modules/invitations";
import { PeopleView } from "@/modules/users";

import { requireViewer } from "../../../_server/require-viewer";

export default async function PeoplePage() {
  const { viewerId } = await requireViewer();
  return <PeopleView viewerId={viewerId} action={<InviteButton />} />;
}
