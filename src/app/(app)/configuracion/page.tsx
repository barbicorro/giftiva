import { SettingsView } from "@/modules/users";

import { requireViewer } from "../../_server/require-viewer";

export default async function SettingsPage() {
  const { viewerId } = await requireViewer();
  return <SettingsView viewerId={viewerId} />;
}
