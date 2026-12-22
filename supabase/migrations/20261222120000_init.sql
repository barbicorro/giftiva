-- Giftiva: personas, regalos y gustos.
-- Toda persona con sesión ve todo. Cada una cambia solo lo suyo.

create table public.people (
  id uuid primary key references auth.users (id) on delete cascade,
  name text not null default 'Sin nombre'
    check (char_length(btrim(name)) between 1 and 60),
  created_at timestamptz not null default now()
);

create table public.gifts (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null default auth.uid()
    references public.people (id) on delete cascade,
  name text not null check (char_length(btrim(name)) between 1 and 120),
  url text check (char_length(url) <= 2000 and url ~* '^https?://'),
  reason text check (char_length(reason) <= 500),
  created_at timestamptz not null default now()
);

create table public.likes (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null default auth.uid()
    references public.people (id) on delete cascade,
  label text not null check (char_length(btrim(label)) between 1 and 60),
  created_at timestamptz not null default now()
);

create index gifts_owner_id_idx on public.gifts (owner_id);
create index likes_owner_id_idx on public.likes (owner_id);

-- Permisos: primero se quita todo, después se da solo lo necesario.
revoke all on public.people, public.gifts, public.likes
  from anon, authenticated;
grant select on public.people to authenticated;
grant select, insert, update, delete on public.gifts to authenticated;
grant select, insert, delete on public.likes to authenticated;

alter table public.people enable row level security;
alter table public.gifts enable row level security;
alter table public.likes enable row level security;

create policy "ver personas" on public.people
  for select to authenticated using (true);

create policy "ver regalos" on public.gifts
  for select to authenticated using (true);
create policy "agregar regalos propios" on public.gifts
  for insert to authenticated with check (owner_id = (select auth.uid()));
create policy "editar regalos propios" on public.gifts
  for update to authenticated
  using (owner_id = (select auth.uid()))
  with check (owner_id = (select auth.uid()));
create policy "borrar regalos propios" on public.gifts
  for delete to authenticated using (owner_id = (select auth.uid()));

create policy "ver gustos" on public.likes
  for select to authenticated using (true);
create policy "agregar gustos propios" on public.likes
  for insert to authenticated with check (owner_id = (select auth.uid()));
create policy "borrar gustos propios" on public.likes
  for delete to authenticated using (owner_id = (select auth.uid()));

-- Cada cuenta nueva crea su persona. El email no se copia nunca.
create function public.create_person() returns trigger
language plpgsql security definer set search_path = ''
as $$
begin
  insert into public.people (id, name)
  values (
    new.id,
    coalesce(
      nullif(left(btrim(new.raw_user_meta_data ->> 'name'), 60), ''),
      'Sin nombre'
    )
  );
  return new;
end;
$$;

revoke execute on function public.create_person()
  from public, anon, authenticated;

create trigger create_person_after_signup
  after insert on auth.users
  for each row execute function public.create_person();

-- Cuentas creadas antes de esta migración.
insert into public.people (id) select id from auth.users;

-- La visita diaria llama a esta función sin sesión. No muestra ningún dato.
create function public.ping() returns integer
language sql stable set search_path = ''
as $$ select 1 $$;

revoke execute on function public.ping() from public;
grant execute on function public.ping() to anon, authenticated;
