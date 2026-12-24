"use client";

import { FieldGroup } from "@/shared/ui/forms/field-group.component";

import type { ThemedUser } from "../themed-user";
import { PersonAvatar } from "./person-avatar.component";

type PeopleFieldProps = {
  /** El nombre con que viaja cada id en el formulario. */
  name: string;
  legend: string;
  friends: ThemedUser[];
  ids: string[];
  onChange: (ids: string[]) => void;
};

/** A la vista y no en un desplegable: así se ve de una a quiénes se elige. */
export function PeopleField(props: PeopleFieldProps) {
  const { name, legend, friends, ids, onChange } = props;
  const toggle = (id: string, checked: boolean) =>
    onChange(checked ? [...ids, id] : ids.filter((other) => other !== id));

  return (
    <FieldGroup label={legend} isLabelHidden>
      <UnknownPeople name={name} friends={friends} ids={ids} />
      {friends.length === 0 && (
        <p className="text-ink-soft">Todavía no hay nadie para elegir.</p>
      )}
      <div className="flex max-h-60 flex-wrap gap-2 overflow-y-auto">
        {friends.map((friend) => (
          <PersonOption
            key={friend.id}
            name={name}
            friend={friend}
            checked={ids.includes(friend.id)}
            onToggle={(checked) => toggle(friend.id, checked)}
          />
        ))}
      </div>
    </FieldGroup>
  );
}

/** Ya estaban elegidos y acá no se ven: sin esto, guardar los sacaría. */
function UnknownPeople({
  name,
  friends,
  ids,
}: Pick<PeopleFieldProps, "name" | "friends" | "ids">) {
  return ids
    .filter((id) => friends.every((friend) => friend.id !== id))
    .map((id) => <input key={id} type="hidden" name={name} value={id} />);
}

type PersonOptionProps = {
  name: string;
  friend: ThemedUser;
  checked: boolean;
  onToggle: (checked: boolean) => void;
};

function PersonOption(props: PersonOptionProps) {
  const { name, friend, checked, onToggle } = props;

  return (
    <label className="relative flex min-h-11 max-w-full cursor-pointer items-center gap-2 rounded-full border-2 border-line py-1 pr-4 pl-1.5 font-semibold has-checked:border-paper has-checked:bg-paper-soft has-checked:text-paper has-focus-visible:outline-3 has-focus-visible:outline-ink">
      <input
        type="checkbox"
        name={name}
        value={friend.id}
        checked={checked}
        onChange={(event) => onToggle(event.target.checked)}
        className="sr-only"
      />
      <PersonAvatar person={friend} />
      <span className="truncate">{friend.name}</span>
    </label>
  );
}
