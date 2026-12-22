import type { Theme } from "@/shared/theme/theme";

import type { User } from "../domain/user.entity";

export type ThemedUser = User & { theme: Theme };
