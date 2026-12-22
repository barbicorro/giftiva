import Link from "next/link";
import { redirect } from "next/navigation";

import { AboutCard } from "@/components/about-card";
import { GiftList } from "@/components/gift-list";
import { LikeList } from "@/components/like-list";
import { ListCover } from "@/components/list-cover";
import { SizeCard } from "@/components/size-card";
import { getLists, getPeople } from "@/lib/data";
import { summaryOf } from "@/lib/summary";
import { createServerSupabase } from "@/lib/supabase/server";
import { themeOf, themeStyle } from "@/lib/theme";

export default async function HomePage({ searchParams }: PageProps<"/">) {
  const db = await createServerSupabase();
  const { data: session } = await db.auth.getClaims();
  if (!session) redirect("/login");

  const { persona } = await searchParams;
  const people = (await getPeople(db)).map((person, position) => ({
    ...person,
    theme: themeOf(person.color, position),
  }));
  const me = people.find((person) => person.id === session.claims.sub);
  if (!me) throw new Error("La cuenta no tiene una persona asociada.");

  const selected = people.find((person) => person.id === persona) ?? me;
  const isMine = selected.id === me.id;
  const { gifts, likes } = await getLists(db, selected.id);

  const listedGifts = gifts.map((gift) => {
    const author =
      gift.added_by === selected.id
        ? undefined
        : people.find((person) => person.id === gift.added_by);
    return {
      ...gift,
      canEdit: isMine || gift.added_by === me.id,
      note: author
        ? {
            text:
              author.id === me.id
                ? "Lo anotaste vos"
                : `Lo anotó ${author.name}`,
            color: author.theme.paper,
            background: author.theme.soft,
          }
        : null,
    };
  });

  return (
    <div style={themeStyle(selected.theme)}>
      <meta name="theme-color" content={selected.theme.paper} />
      <header className="on-paper bg-(--paper) pt-[calc(0.75rem+env(safe-area-inset-top))] pb-3.5 text-white">
        <div className="mx-auto w-full max-w-5xl px-5 lg:px-6">
          <div className="flex min-h-11 items-center justify-between">
            <p className="font-display text-2xl leading-none">Giftiva</p>
            <Link
              href="/configuracion"
              aria-label="Configuración"
              className="-mr-2.5 grid size-11 place-items-center"
            >
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                className="size-6"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
              >
                <path d="M3 7h8M19 7h2M3 17h2M13 17h8" />
                <circle cx="15" cy="7" r="3.2" />
                <circle cx="9" cy="17" r="3.2" />
              </svg>
            </Link>
          </div>

          {people.length > 1 && (
            <nav
              aria-label="Personas"
              className="mt-2 flex gap-1.5 overflow-x-auto rounded-2xl bg-(--paper-dark) p-1 lg:max-w-105"
            >
              {people.map((person) => (
                <Link
                  key={person.id}
                  href={`/?persona=${person.id}`}
                  aria-current={person.id === selected.id ? "page" : undefined}
                  className="flex min-h-11 flex-[1_0_auto] items-center justify-center gap-2 rounded-xl px-4 font-bold -outline-offset-4 aria-[current]:bg-white aria-[current]:text-ink aria-[current]:outline-ink"
                >
                  <span
                    aria-hidden="true"
                    className="size-4.5 flex-none rounded-[0.3125rem] ring-2 ring-white"
                    style={{ background: person.theme.paper }}
                  />
                  <span className="max-w-40 truncate">{person.name}</span>
                </Link>
              ))}
            </nav>
          )}
        </div>
      </header>

      <main key={selected.id}>
        <ListCover
          theme={selected.theme}
          intro={isMine ? "Tu lista," : "La lista de"}
          name={selected.name}
          summary={summaryOf(gifts.length, likes.length)}
        />
        <div className="mx-auto w-full max-w-5xl lg:grid lg:grid-cols-[24rem_1fr] lg:items-start lg:gap-12 lg:px-6 lg:py-12">
          <section
            aria-labelledby="gustos"
            className="bg-(--paper-soft) px-5 pt-7 pb-8 sm:shadow-[0_0_0_100vmax_var(--paper-soft)] sm:[clip-path:inset(0_-100vmax)] lg:rounded-[1.75rem] lg:px-6 lg:shadow-none lg:[clip-path:none]"
          >
            <h2 id="gustos" className="title">
              Gustos
            </h2>
            <LikeList likes={likes} isMine={isMine} />
            <AboutCard about={selected.about} isMine={isMine} />
            <SizeCard person={selected} isMine={isMine} />
          </section>
          <GiftList
            gifts={listedGifts}
            ownerId={selected.id}
            ownerName={selected.name}
            isMine={isMine}
          />
        </div>
      </main>
    </div>
  );
}
