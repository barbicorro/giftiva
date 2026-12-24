import { createClient } from "@supabase/supabase-js";

import { EVENTS, GIFTS, PASSWORD, PEOPLE, PRODUCTS } from "../../app/world.js";
import { drawPhotos } from "../art/drawings.js";

const DAY = 86_400_000;

const dayFromNow = (days) =>
  new Date(Date.now() + days * DAY).toLocaleDateString("en-CA", {
    timeZone: "America/Argentina/Buenos_Aires",
  });

/** Toda respuesta de Supabase pasa por acá: un error corta la grabación. */
async function need(query) {
  const { data, error } = await query;
  if (error) throw new Error(error.message);
  return data;
}

/**
 * Crea cuentas nuevas en cada grabación. Como nadie ve a quien no es su amigo,
 * lo que quedó de otra vez no aparece y la base no hace falta vaciarla.
 */
export async function createWorld(browser, { url, key }) {
  const photos = await drawPhotos(browser, {
    ...Object.fromEntries(
      Object.entries(PEOPLE).map(([id, { art, color }]) => [
        id,
        { kind: "person", art, color },
      ]),
    ),
    ...PRODUCTS,
  });
  const run = Date.now();
  const people = {};
  const upload = async (db, folder, by, photo) => {
    const path = `${folder}/${by}/${crypto.randomUUID()}.jpg`;
    await need(
      db.storage.from("images").upload(path, photos[photo], {
        contentType: "image/jpeg",
      }),
    );
    return path;
  };

  for (const [id, person] of Object.entries(PEOPLE)) {
    const db = createClient(url, key, { auth: { persistSession: false } });
    const host = people.ana?.db;
    const invitation = host && (await need(host.rpc("create_invitation")));
    const email = `${id}-${run}@example.com`;
    const { user } = await need(
      db.auth.signUp({
        email,
        password: PASSWORD,
        options: { data: { name: person.name, invitation } },
      }),
    );
    people[id] = {
      id: user.id,
      email,
      password: PASSWORD,
      db,
      photo: photos[id],
    };
  }
  // Ana invitó a todos. Falta que se hagan amigos entre ellos.
  const guests = Object.keys(people).filter((id) => id !== "ana");
  for (const [index, id] of guests.entries())
    for (const other of guests.slice(index + 1)) {
      const code = await need(people[id].db.rpc("create_invitation"));
      await need(people[other].db.rpc("accept_invitation", { code }));
    }

  for (const [id, { profile, birthdayIn, likes }] of Object.entries(PEOPLE)) {
    const { id: userId, db } = people[id];
    const birthday = `2000${dayFromNow(birthdayIn).slice(4)}`;
    const avatar_path = await upload(db, userId, userId, id);
    await need(
      db
        .from("people")
        .update({ ...profile, birthday, avatar_path })
        .eq("id", userId),
    );
    await need(
      db
        .from("likes")
        .insert(
          likes.map(([label, icon]) => ({ owner_id: userId, label, icon })),
        ),
    );
  }
  const categories = await need(people.ana.db.from("categories").select());
  for (const [owner, by, photo, name, price, category] of GIFTS) {
    const { db, id } = people[by];
    await need(
      db.from("gifts").insert({
        owner_id: people[owner].id,
        name,
        price,
        category_id: categories.find((one) => one.name === category).id,
        photo_path: await upload(db, people[owner].id, id, photo),
      }),
    );
  }
  for (const { owner, name, inDays, guests: invited } of EVENTS)
    await need(
      people[owner].db.from("events").insert({
        name,
        date: dayFromNow(inDays),
        guest_ids: invited.map((id) => people[id].id),
      }),
    );
  return { people, photos };
}
