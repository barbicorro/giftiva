import { redirect } from "next/navigation";

import { SettingsForm } from "@/components/settings-form";
import { getLists, getPeople } from "@/lib/data";
import { summaryOf } from "@/lib/summary";
import { createServerSupabase } from "@/lib/supabase/server";
import { themeOf } from "@/lib/theme";

import { signOut } from "../login/actions";

export default async function SettingsPage() {
  const db = await createServerSupabase();
  const { data: session } = await db.auth.getClaims();
  if (!session) redirect("/login");

  const people = await getPeople(db);
  const position = people.findIndex(({ id }) => id === session.claims.sub);
  if (position < 0) throw new Error("La cuenta no tiene una persona asociada.");

  const me = people[position];
  const { gifts, likes } = await getLists(db, me.id);

  return (
    <main>
      <SettingsForm
        person={me}
        themeId={themeOf(me.color, position).id}
        summary={summaryOf(gifts.length, likes.length)}
      />
      <form
        action={signOut}
        className="mx-auto w-full max-w-xl px-5 pb-[calc(2.5rem+env(safe-area-inset-bottom))]"
      >
        <button className="min-h-12 rounded-[0.875rem] border-2 px-5 font-bold">
          Salir de la cuenta
        </button>
      </form>
    </main>
  );
}
