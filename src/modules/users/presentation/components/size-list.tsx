import { ButtonLink } from "@/shared/ui/actions/button-link";
import { InfoBlock } from "@/shared/ui/layout/info-block";

import { type Sizes, SIZES } from "../../domain/sizes";
import { SIZES_PATH } from "../../users.routes";

type SizeListProps = { sizes: Sizes; isMine: boolean };

export function SizeList({ sizes, isMine }: SizeListProps) {
  const filled = SIZES.filter(({ key }) => sizes[key]);
  if (filled.length === 0 && !isMine) return null;

  const edit = isMine && (
    <ButtonLink
      variant="ghost"
      href={SIZES_PATH}
      aria-label={filled.length > 0 ? "Editar talles" : "Agregar talles"}
    >
      {filled.length > 0 ? "Editar" : "Agregar"}
    </ButtonLink>
  );

  return (
    <InfoBlock title="Talles" action={edit}>
      {filled.length === 0 && (
        <p className="text-ink-soft">Para que la ropa te quede bien.</p>
      )}
      <dl className="flex flex-wrap gap-x-8 gap-y-3 empty:hidden">
        {filled.map(({ key, label }) => (
          <div key={key}>
            <dt className="text-sm text-ink-soft">{label}</dt>
            <dd className="text-xl leading-tight font-bold wrap-anywhere">
              {sizes[key]}
            </dd>
          </div>
        ))}
      </dl>
    </InfoBlock>
  );
}
