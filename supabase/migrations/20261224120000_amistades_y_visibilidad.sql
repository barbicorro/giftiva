-- Amistades y quién ve cada regalo.
-- Se ejecuta una sola vez, después de 20261223140000_precio.sql.

begin;

-- Nadie lee ni escribe esta tabla directo: solo las funciones de abajo.
create table public.friendships (
  person_a uuid not null references public.people (id) on delete cascade,
  person_b uuid not null references public.people (id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (person_a, person_b),
  -- Un solo orden posible, así cada amistad se guarda una sola vez.
  check (person_a < person_b)
);
create index friendships_person_b_idx on public.friendships (person_b);
revoke all on public.friendships from anon, authenticated;
alter table public.friendships enable row level security;

-- Hasta ahora todos se veían entre sí, y así tiene que seguir.
insert into public.friendships (person_a, person_b)
select a.id, b.id from public.people a join public.people b on a.id < b.id;

create function public.add_friendship(one uuid, other uuid) returns void
language sql set search_path = ''
as $$
  insert into public.friendships (person_a, person_b)
  values (least(one, other), greatest(one, other))
  on conflict do nothing
$$;
revoke execute on function public.add_friendship(uuid, uuid)
  from public, anon, authenticated;

-- Devuelve la persona, o nada si no eran amigos.
create function public.remove_friend(friend uuid) returns table (id uuid)
language sql security definer set search_path = ''
as $$
  delete from public.friendships
  where person_a = least(auth.uid(), friend)
    and person_b = greatest(auth.uid(), friend)
  returning friend
$$;
revoke execute on function public.remove_friend(uuid) from public, anon;
grant execute on function public.remove_friend(uuid) to authenticated;

-- Quien mira y sus amigos. Todos los permisos de lectura salen de acá.
create function public.visible_people() returns setof uuid
language sql stable security definer set search_path = ''
as $$
  select auth.uid()
  union all
  select person_b from public.friendships where person_a = auth.uid()
  union all
  select person_a from public.friendships where person_b = auth.uid()
$$;
revoke execute on function public.visible_people() from public, anon;
grant execute on function public.visible_people() to authenticated;

-- Los amigos de alguien que también lo son de quien mira. Con quien mira,
-- devuelve a todos sus amigos.
create function public.common_friends(person uuid) returns setof uuid
language sql stable security definer set search_path = ''
as $$
  select friend from (
    select person_b as friend from public.friendships where person_a = person
    union all
    select person_a from public.friendships where person_b = person
  ) as friends
  where person in (select public.visible_people())
    and friend in (select public.visible_people())
    and friend <> auth.uid()
$$;
revoke execute on function public.common_friends(uuid) from public, anon;
grant execute on function public.common_friends(uuid) to authenticated;

alter table public.gifts
  add column visibility text not null default 'friends'
    check (visibility in ('friends', 'chosen', 'private')),
  -- A quiénes eligió quien lo anotó. Solo vale con 'chosen'.
  add column viewer_ids uuid[] not null default '{}',
  -- El dueño de la lista no la ve. En la lista propia no tiene sentido.
  add column is_surprise boolean not null default false
    check (not is_surprise or added_by is distinct from owner_id);
grant update (visibility, viewer_ids, is_surprise)
  on public.gifts to authenticated;

drop policy "ver personas" on public.people;
create policy "ver amigos" on public.people
  for select to authenticated
  using (id in (select public.visible_people()));

drop policy "ver gustos" on public.likes;
create policy "ver gustos de amigos" on public.likes
  for select to authenticated
  using (owner_id in (select public.visible_people()));

-- Quien lo anotó siempre lo ve, y el dueño también si no es una sorpresa. Los
-- demás, según lo que diga `visibility`.
drop policy "ver regalos" on public.gifts;
create policy "ver regalos de amigos" on public.gifts
  for select to authenticated using (
    owner_id in (select public.visible_people())
    and case (select auth.uid())
      when added_by then true
      when owner_id then not is_surprise
      else visibility = 'friends'
        or (visibility = 'chosen' and (select auth.uid()) = any (viewer_ids))
    end
  );

drop policy "anotar regalos" on public.gifts;
create policy "anotar regalos a amigos" on public.gifts
  for insert to authenticated with check (
    added_by = (select auth.uid())
    and owner_id in (select public.visible_people())
  );

-- También acá: un cambio que no lee ninguna columna no pasa por la política de
-- lectura, y con él el dueño podría destapar sus sorpresas.
drop policy "editar regalos propios o anotados" on public.gifts;
create policy "editar regalos propios o anotados" on public.gifts
  for update to authenticated using (
    owner_id in (select public.visible_people())
    and (
      added_by = (select auth.uid())
      or (owner_id = (select auth.uid()) and not is_surprise)
    )
  );
drop policy "borrar regalos propios o anotados" on public.gifts;
create policy "borrar regalos propios o anotados" on public.gifts
  for delete to authenticated using (
    owner_id in (select public.visible_people())
    and (
      added_by = (select auth.uid())
      or (owner_id = (select auth.uid()) and not is_surprise)
    )
  );

-- `security definer`: cuenta también los usos que quien mira no puede ver. Sin
-- esto, una foto privada parecería sin uso y cualquiera podría borrarla.
create or replace function public.is_image_used(path text) returns boolean
language sql stable security definer set search_path = ''
as $$
  select exists (select from public.people where avatar_path = path)
    or exists (select from public.gifts where photo_path = path)
    or exists (select from public.likes where icon = 'image:' || path)
$$;

-- Igual que la anterior, pero con los permisos de quien mira.
create function public.is_image_visible(path text) returns boolean
language sql stable set search_path = ''
as $$
  select exists (select from public.people where avatar_path = path)
    or exists (select from public.gifts where photo_path = path)
    or exists (select from public.likes where icon = 'image:' || path)
$$;
revoke execute on function public.is_image_visible(text) from public, anon;
grant execute on function public.is_image_visible(text) to authenticated;

-- Las que nadie usa también se ven: Storage solo borra lo que se puede leer.
drop policy "ver imagenes" on storage.objects;
create policy "ver imagenes de amigos" on storage.objects
  for select to authenticated using (
    bucket_id = 'images'
    and split_part(name, '/', 1)
      in (select person::text from public.visible_people() as person)
    and (public.is_image_visible(name) or not public.is_image_used(name))
  );

drop policy "subir imagenes a mi nombre" on storage.objects;
create policy "subir imagenes a listas de amigos" on storage.objects
  for insert to authenticated with check (
    bucket_id = 'images'
    and public.is_image_path(name)
    and split_part(name, '/', 1)
      in (select person::text from public.visible_people() as person)
    and split_part(name, '/', 2) = (select auth.uid())::text
  );

-- Ahora también dice el id, para saber si ya son amigos.
drop function public.find_invitation(text);
create function public.find_invitation(code text)
returns table (inviter_id uuid, inviter_name text)
language sql stable security definer set search_path = ''
as $$
  select people.id, people.name
  from public.invitations
  join public.people on people.id = invitations.created_by
  where code_hash = public.hash_invitation(code)
    and used_at is null
    and expires_at > now()
$$;
revoke execute on function public.find_invitation(text) from public;
grant execute on function public.find_invitation(text) to anon, authenticated;

-- Gasta la invitación y devuelve quién invitó, o null si no sirve.
create function public.use_invitation(code text) returns uuid
language sql set search_path = ''
as $$
  update public.invitations set used_at = now()
  where code_hash = public.hash_invitation(code)
    and used_at is null
    and expires_at > now()
    and created_by is distinct from auth.uid()
  returning created_by
$$;
revoke execute on function public.use_invitation(text)
  from public, anon, authenticated;

-- Para quien ya tiene cuenta. Devuelve quién invitó, o null si no sirve.
create function public.accept_invitation(code text) returns uuid
language plpgsql security definer set search_path = ''
as $$
declare
  inviter uuid := public.use_invitation(code);
begin
  if inviter is not null then
    perform public.add_friendship(auth.uid(), inviter);
  end if;
  return inviter;
end;
$$;
revoke execute on function public.accept_invitation(text) from public, anon;
grant execute on function public.accept_invitation(text) to authenticated;

-- Toda cuenta nueva gasta una invitación y queda como amiga de quien invitó.
-- La primera de todas no la necesita, porque todavía no hay nadie que invite.
create or replace function public.create_person() returns trigger
language plpgsql security definer set search_path = ''
as $$
declare
  inviter uuid;
begin
  if exists (select from public.people) then
    inviter := public.use_invitation(new.raw_user_meta_data ->> 'invitation');
    if inviter is null then
      raise exception 'invitation_required';
    end if;
  end if;

  insert into public.people (id, name)
  values (
    new.id,
    coalesce(
      nullif(left(btrim(new.raw_user_meta_data ->> 'name'), 60), ''),
      'Sin nombre'
    )
  );
  if inviter is not null then
    perform public.add_friendship(new.id, inviter);
  end if;
  return new;
end;
$$;

-- Lo que anotó alguien que no es amigo de quien mira no aparece en novedades.
create or replace view public.activity with (security_invoker = true) as
  select id, 'gift' as kind, added_by as actor_id, owner_id, name as title,
    reason, photo_path, category_id, null::text as icon, created_at, price,
    is_surprise
  from public.gifts where added_by in (select public.visible_people())
  union all
  select id, 'like', owner_id, owner_id, label, null, null, null, icon,
    created_at, null, false
  from public.likes
  union all
  select id, 'person', id, id, name, null, null, null, null, created_at, null,
    false
  from public.people;

commit;
