-- Cumpleaños de cada persona y eventos con participantes.
-- Se ejecuta una sola vez, después de 20261225120000_registro_abierto.sql.

begin;

-- Solo importan el día y el mes. El año es siempre 2000, que es bisiesto, así
-- el 29 de febrero entra y nadie cuenta su edad.
alter table public.people
  add column birthday date check (extract(year from birthday) = 2000);
grant update (birthday) on public.people to authenticated;

create table public.events (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null default auth.uid()
    references public.people (id) on delete cascade,
  name text not null check (char_length(btrim(name)) between 1 and 60),
  description text check (char_length(description) <= 200),
  date date not null check (date between '2000-01-01' and '2100-12-31'),
  is_yearly boolean not null default false,
  -- Quiénes participan, además de quien lo creó.
  guest_ids uuid[] not null default '{}' check (cardinality(guest_ids) <= 100),
  -- En la carpeta de quien lo creó, así nadie usa la foto de otra persona.
  photo_path text check (
    public.is_image_path(photo_path)
    and split_part(photo_path, '/', 1) = owner_id::text
  ),
  created_at timestamptz not null default now()
);
create index events_owner_id_idx on public.events (owner_id);

-- Las columnas van una por una: nadie crea un evento a nombre de otra persona
-- ni se lo pasa.
revoke all on public.events from anon, authenticated;
grant select, delete on public.events to authenticated;
grant insert (name, description, date, is_yearly, guest_ids, photo_path),
  update (name, description, date, is_yearly, guest_ids, photo_path)
  on public.events to authenticated;
alter table public.events enable row level security;

-- Participar no alcanza: también hay que seguir siendo amigo de quien lo creó.
create policy "ver eventos propios o donde participo" on public.events
  for select to authenticated using (
    owner_id = (select auth.uid())
    or (
      (select auth.uid()) = any (guest_ids)
      and owner_id in (select public.visible_people())
    )
  );
create policy "crear eventos propios" on public.events
  for insert to authenticated with check (owner_id = (select auth.uid()));
create policy "editar eventos propios" on public.events
  for update to authenticated
  using (owner_id = (select auth.uid()))
  with check (owner_id = (select auth.uid()));
create policy "borrar eventos propios" on public.events
  for delete to authenticated using (owner_id = (select auth.uid()));

-- Quien participa no puede editar el evento, pero sí salirse. Devuelve el
-- evento, o nada si no participaba.
create function public.leave_event(event uuid) returns table (id uuid)
language sql security definer set search_path = ''
as $$
  update public.events
  set guest_ids = array_remove(guest_ids, auth.uid())
  where events.id = event and auth.uid() = any (guest_ids)
  returning events.id
$$;
revoke execute on function public.leave_event(uuid) from public, anon;
grant execute on function public.leave_event(uuid) to authenticated;

-- Quien deja de ser amigo sale de los eventos del otro. Al borrar una cuenta
-- también se borran sus amistades, así que cubre los dos casos.
create function public.remove_former_friend_from_events() returns trigger
language plpgsql security definer set search_path = ''
as $$
begin
  update public.events
  set guest_ids = array_remove(array_remove(guest_ids, old.person_a), old.person_b)
  where owner_id in (old.person_a, old.person_b)
    and guest_ids && array[old.person_a, old.person_b];
  return null;
end
$$;
revoke execute on function public.remove_former_friend_from_events()
  from public, anon, authenticated;
create trigger friendship_removed after delete on public.friendships
  for each row execute function public.remove_former_friend_from_events();

-- Las mismas dos funciones de antes, que ahora también miran los eventos.
create or replace function public.is_image_used(path text) returns boolean
language sql stable security definer set search_path = ''
as $$
  select exists (select from public.people where avatar_path = path)
    or exists (select from public.gifts where photo_path = path)
    or exists (select from public.likes where icon = 'image:' || path)
    or exists (select from public.events where photo_path = path)
$$;
create or replace function public.is_image_visible(path text) returns boolean
language sql stable set search_path = ''
as $$
  select exists (select from public.people where avatar_path = path)
    or exists (select from public.gifts where photo_path = path)
    or exists (select from public.likes where icon = 'image:' || path)
    or exists (select from public.events where photo_path = path)
$$;

commit;
