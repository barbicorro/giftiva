import { cache } from "react";

import { createUsersModule } from "@/modules/users/users.module";

import { requireViewer } from "./require-viewer";

export const loadPeople = cache(async () => {
  const { db } = await requireViewer();
  return createUsersModule(db).listUsers();
});
