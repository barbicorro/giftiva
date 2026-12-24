import { House } from "lucide-react";

import { HOME_PATH } from "@/modules/auth/auth.routes";
import { ButtonLink } from "@/shared/ui/actions/button-link.component";
import { StatusScreen } from "@/shared/ui/layout/status-screen.component";

export default function NotFoundPage() {
  return (
    <StatusScreen
      title="Esta página no existe"
      text="El link puede estar mal o la lista ya no está."
      action={
        <ButtonLink href={HOME_PATH} size="lg">
          <House aria-hidden="true" className="size-5" />
          Ir al inicio
        </ButtonLink>
      }
    />
  );
}
