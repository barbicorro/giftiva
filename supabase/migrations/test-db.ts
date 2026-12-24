import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

import { PGlite } from "@electric-sql/pglite";

export const A = "00000000-0000-0000-0000-00000000000a";
export const B = "00000000-0000-0000-0000-00000000000b";
export const C = "00000000-0000-0000-0000-00000000000c";

/** Todas, en el orden en que se ejecutan: el nombre empieza con la fecha. */
export const MIGRATIONS = readdirSync(__dirname)
  .filter((file) => file.endsWith(".sql"))
  .toSorted();

// Lo mínimo de Supabase que las migraciones necesitan. Los permisos imitan los
// de Supabase, que le da todo a los dos roles y deja que RLS decida.
const SUPABASE_SHIM = `
  create role anon;
  create role authenticated;
  create schema auth;
  create schema storage;
  grant usage on schema auth, public, storage to anon, authenticated;
  alter default privileges in schema public
    grant all on tables to anon, authenticated;
  create table auth.users (
    id uuid primary key,
    email text,
    raw_user_meta_data jsonb
  );
  create function auth.uid() returns uuid language sql stable as $$
    select nullif(current_setting('test.uid', true), '')::uuid
  $$;
  create table storage.buckets (
    id text primary key,
    name text not null,
    public boolean default false,
    file_size_limit bigint,
    allowed_mime_types text[]
  );
  create table storage.objects (
    bucket_id text references storage.buckets (id),
    name text
  );
  alter table storage.objects enable row level security;
  grant all on storage.buckets, storage.objects to anon, authenticated;
`;

export async function startDb(): Promise<PGlite> {
  const db = new PGlite();
  await db.exec(SUPABASE_SHIM);
  return db;
}

export const migrate = (db: PGlite, file: string) =>
  db.exec(readFileSync(join(__dirname, file), "utf8"));

export function queryAs<T>(
  db: PGlite,
  role: "anon" | "authenticated",
  uid: string,
  sql: string,
  params: unknown[] = [],
): Promise<T[]> {
  return db.transaction(async (tx) => {
    await tx.query("select set_config('test.uid', $1, true)", [uid]);
    await tx.exec(`set local role ${role}`);
    return (await tx.query<T>(sql, params)).rows;
  });
}

/** Para que la próxima cuenta sea amiga de Ana. */
export async function invite(db: PGlite, code: string): Promise<void> {
  const { rows } = await db.query<{ ready: boolean }>(
    "select to_regclass('public.invitations') is not null as ready",
  );
  if (!rows[0].ready) return;
  await db.query(
    "insert into public.invitations (code_hash, created_by) values (public.hash_invitation($1), $2)",
    [code, A],
  );
}

/** Deja dos personas, Ana (A) y B, con un regalo y un gusto cada una. */
export async function seed(db: PGlite): Promise<void> {
  await db.exec("delete from auth.users");
  await db.query(
    `insert into auth.users values ($1, 'a@example.com', '{"name":"Ana"}')`,
    [A],
  );
  await invite(db, "seed");
  await db.query(
    `insert into auth.users values ($1, 'b@example.com', '{"invitation":"seed"}')`,
    [B],
  );
  await db.query(
    "insert into public.gifts (owner_id, added_by, name) values ($1, $1, 'De A'), ($2, $2, 'De B')",
    [A, B],
  );
  await db.query(
    "insert into public.likes (owner_id, label) values ($1, 'Leer'), ($2, 'Marvel')",
    [A, B],
  );
}
