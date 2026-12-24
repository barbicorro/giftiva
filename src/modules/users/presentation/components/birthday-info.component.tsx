import type { MonthDay } from "@/core/calendar/calendar-date";
import { formatMonthDay } from "@/shared/time/format-day";
import { InfoBlock } from "@/shared/ui/layout/info-block.component";

import { BIRTHDAY_PATH } from "../../users.routes";
import { ProfileEditLink } from "./profile-edit-link.component";

type BirthdayInfoProps = { birthday: MonthDay | null; isMine: boolean };

export function BirthdayInfo({ birthday, isMine }: BirthdayInfoProps) {
  if (!birthday && !isMine) return null;

  const edit = isMine && (
    <ProfileEditLink
      href={BIRTHDAY_PATH}
      subject="cumpleaños"
      isFilled={birthday !== null}
    />
  );

  return (
    <InfoBlock title="Cumpleaños" action={edit}>
      {birthday ? (
        <p>{formatMonthDay(birthday)}</p>
      ) : (
        <p className="text-ink-soft">Para que tus gifters sepan cuándo es.</p>
      )}
    </InfoBlock>
  );
}
