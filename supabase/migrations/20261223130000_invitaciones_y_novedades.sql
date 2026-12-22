-- Invitaciones por link y novedades del grupo.
-- Se ejecuta una sola vez, después de 20261223120000_fotos_categorias_e_iconos.sql.

begin;

-- Nadie lee ni escribe esta tabla directo: solo las funciones de abajo.
create table public.invitations (
  -- El código no se guarda: con una copia de la base nadie puede entrar.
  code_hash bytea primary key,
  created_by uuid not null references public.people (id) on delete cascade,
  created_at timestamptz not null default now(),
  expires_at timestamptz not null default now() + interval '7 days',
  used_at timestamptz
);
create index invitations_created_by_idx on public.invitations (created_by);
revoke all on public.invitations from anon, authenticated;
alter table public.invitations enable row level security;

create function public.hash_invitation(code text) returns bytea
language sql immutable strict set search_path = ''
as $$ select sha256(convert_to(code, 'UTF8')) $$;
revoke execute on function public.hash_invitation(text)
  from public, anon, authenticated;

create function public.create_invitation() returns text
language plpgsql security definer set search_path = ''
as $$
declare
  code text := replace(gen_random_uuid()::text || gen_random_uuid()::text, '-', '');
begin
  insert into public.invitations (code_hash, created_by)
  values (public.hash_invitation(code), auth.uid());
  return code;
end;
$$;
revoke execute on function public.create_invitation() from public, anon;
grant execute on function public.create_invitation() to authenticated;

-- Sin sesión, y solo con el código completo, dice quién invita.
create function public.find_invitation(code text)
returns table (inviter_name text)
language sql stable security definer set search_path = ''
as $$
  select people.name
  from public.invitations
  join public.people on people.id = invitations.created_by
  where code_hash = public.hash_invitation(code)
    and used_at is null
    and expires_at > now()
$$;
revoke execute on function public.find_invitation(text) from public;
grant execute on function public.find_invitation(text) to anon, authenticated;

-- Toda cuenta nueva gasta una invitación, venga de donde venga. La primera de
-- todas no la necesita, porque todavía no hay nadie que invite.
create or replace function public.create_person() returns trigger
language plpgsql security definer set search_path = ''
as $$
begin
  if exists (select from public.people) then
    update public.invitations set used_at = now()
    where code_hash = public.hash_invitation(new.raw_user_meta_data ->> 'invitation')
      and used_at is null
      and expires_at > now();
    if not found then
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
  return new;
end;
$$;

-- El nombre también se cambia desde la app.
grant update (name) on public.people to authenticated;

-- `security_invoker`: respeta los permisos de quien mira.
create view public.activity with (security_invoker = true) as
  select id, 'gift' as kind, added_by as actor_id, owner_id, name as title,
    reason, photo_path, category_id, null::text as icon, created_at
  from public.gifts where added_by is not null
  union all
  select id, 'like', owner_id, owner_id, label, null, null, null, icon, created_at
  from public.likes
  union all
  select id, 'person', id, id, name, null, null, null, null, created_at
  from public.people;
revoke all on public.activity from anon, authenticated;
grant select on public.activity to authenticated;

commit;
