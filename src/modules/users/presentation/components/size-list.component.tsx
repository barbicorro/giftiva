import { InfoBlock } from "@/shared/ui/layout/info-block.component";

import { type Sizes, SIZES } from "../../domain/sizes";
import { SIZES_PATH } from "../../users.routes";
import { ProfileEditLink } from "./profile-edit-link.component";

type SizeListProps = { sizes: Sizes; isMine: boolean };

export function SizeList({ sizes, isMine }: SizeListProps) {
  const filled = SIZES.filter(({ key }) => sizes[key]);
  if (filled.length === 0 && !isMine) return null;

  const edit = isMine && (
    <ProfileEditLink
      href={SIZES_PATH}
      subject="talles"
      isFilled={filled.length > 0}
    />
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
