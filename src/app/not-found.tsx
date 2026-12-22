import { ROUTES } from "@/core/routes";
import { ButtonLink } from "@/shared/ui/actions/button-link";
import { StatusScreen } from "@/shared/ui/layout/status-screen";

export default function NotFoundPage() {
  return (
    <StatusScreen
      title="Esta página no existe"
      text="El link puede estar mal o la lista ya no está."
      action={
        <ButtonLink href={ROUTES.home} size="lg">
          Ir al inicio
        </ButtonLink>
      }
    />
  );
}
