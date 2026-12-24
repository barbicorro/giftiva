import { ButtonLink } from "@/shared/ui/actions/button-link.component";

type ProfileEditLinkProps = {
  href: string;
  /** Qué se edita, para un lector de pantalla. */
  subject: string;
  isFilled: boolean;
};

export function ProfileEditLink(props: ProfileEditLinkProps) {
  const { href, subject, isFilled } = props;
  const action = isFilled ? "Editar" : "Agregar";

  return (
    <ButtonLink variant="ghost" href={href} aria-label={`${action} ${subject}`}>
      {action}
    </ButtonLink>
  );
}
