import type { MonthDay } from "@/core/calendar/calendar-date";
import { MONTH_NAMES } from "@/shared/time/format-day";
import { Field, Input } from "@/shared/ui/forms/field.component";
import { Select } from "@/shared/ui/forms/select.component";

import { BIRTHDAY_ANCHOR } from "../../users.routes";
import { SettingsGroup } from "./settings-group.component";

const MAX_DAY = 31;

const MONTH_OPTIONS = [
  { value: "", label: "Sin elegir" },
  ...MONTH_NAMES.map((label, position) => ({
    value: String(position + 1),
    label,
  })),
];

export function BirthdaySection({ birthday }: { birthday: MonthDay | null }) {
  return (
    <SettingsGroup id={BIRTHDAY_ANCHOR} title="Cumpleaños">
      <div className="grid grid-cols-[6rem_minmax(0,1fr)] gap-3">
        <Field label="Día">
          <Input
            type="number"
            name="birthday_day"
            inputMode="numeric"
            min={1}
            max={MAX_DAY}
            autoComplete="bday-day"
            defaultValue={birthday?.day}
          />
        </Field>
        <Select
          label="Mes"
          name="birthday_month"
          options={MONTH_OPTIONS}
          defaultValue={String(birthday?.month ?? "")}
        />
      </div>
      <p className="mt-3 text-ink-soft">
        Lo ven tus gifters, para que no se les pase.
      </p>
    </SettingsGroup>
  );
}
