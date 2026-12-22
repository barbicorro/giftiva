import { HOME_PATH } from "@/modules/auth/auth.routes";
import { ButtonLink } from "@/shared/ui/actions/button-link";
import { StatusScreen } from "@/shared/ui/layout/status-screen";

export default function NotFoundPage() {
  return (
    <StatusScreen
      title="Esta página no existe"
      text="El link puede estar mal o la lista ya no está."
      action={
        <ButtonLink href={HOME_PATH} size="lg">
          Ir al inicio
        </ButtonLink>
      }
    />
  );
}
