import type { SupabaseClient } from "@supabase/supabase-js";

import type { Database } from "./database.types";

type Public = Database["public"];
type Functions = Public["Functions"];

/** Los tipos generados no dicen qué argumentos aceptan null. */
type NullableArgs = {
  receive_gift: Omit<Functions["receive_gift"], "Args"> & {
    Args: { gift: string; received: string | null };
  };
};

type Schema = Omit<Database, "public"> & {
  public: Omit<Public, "Functions"> & {
    Functions: Omit<Functions, keyof NullableArgs> & NullableArgs;
  };
};

/** El cliente de Supabase, que conoce las tablas y las funciones de la base. */
export type Db = SupabaseClient<Schema>;
