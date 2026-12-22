import { ROUTES } from "@/shared/lib/routes";
import { ButtonLink } from "@/shared/ui/button-link";
import { StatusScreen } from "@/shared/ui/status-screen";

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
