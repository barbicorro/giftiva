"use client";

import { PeopleField, type ThemedUser } from "@/modules/users";
import { Button } from "@/shared/ui/actions/button.component";

type GuestsFieldProps = {
  friends: ThemedUser[];
  ids: string[];
  onChange: (ids: string[]) => void;
};

export function GuestsField({ friends, ids, onChange }: GuestsFieldProps) {
  const friendIds = friends.map(({ id }) => id);
  const isEveryone = friendIds.every((id) => ids.includes(id));

  return (
    <div>
      <div className="mb-1.5 flex min-h-11 items-center justify-between gap-3">
        <span aria-hidden="true" className="font-bold">
          Quiénes participan
        </span>
        {friends.length > 1 && (
          <Button
            variant="ghost"
            className="-mr-4"
            onClick={() => onChange(isEveryone ? [] : friendIds)}
          >
            {isEveryone ? "Sacar a todos" : "Elegir a todos"}
          </Button>
        )}
      </div>
      <PeopleField
        name="guest_ids"
        legend="Quiénes participan"
        friends={friends}
        ids={ids}
        onChange={onChange}
      />
      <p className="mt-3 text-ink-soft">
        Lo ven solo quienes participan y vos.
      </p>
    </div>
  );
}
