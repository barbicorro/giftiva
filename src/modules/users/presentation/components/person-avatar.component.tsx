import type { ComponentProps } from "react";

import { Avatar } from "@/shared/ui/display/avatar.component";

import type { ThemedUser } from "../themed-user";

type PersonAvatarProps = {
  person: ThemedUser;
  size?: ComponentProps<typeof Avatar>["size"];
};

export function PersonAvatar({ person, size }: PersonAvatarProps) {
  return (
    <Avatar
      name={person.name}
      imagePath={person.avatarPath}
      color={person.theme.paper}
      size={size}
    />
  );
}
