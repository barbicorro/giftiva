-- Un gifter avisa que va a regalar algo. El dueño sabe que alguien se lo regala,
-- pero no quién.
-- Se ejecuta una sola vez, después de 20261226130000_regalos_destacados.sql.

begin;

-- En su propia tabla y no en `gifts`, porque esa fila la lee el dueño.
create table public.gift_claims (
  gift_id uuid primary key references public.gifts (id) on delete cascade,
  person_id uuid not null default auth.uid()
    references public.people (id) on delete cascade,
  created_at timestamptz not null default now()
);
create index gift_claims_person_id_idx on public.gift_claims (person_id);

revoke all on public.gift_claims from anon, authenticated;
grant select, delete on public.gift_claims to authenticated;
grant insert (gift_id) on public.gift_claims to authenticated;
alter table public.gift_claims enable row level security;

-- La consulta a `gifts` ya deja afuera lo que quien mira no puede ver.
create policy "ver quien regala, menos el dueño" on public.gift_claims
  for select to authenticated using (
    exists (
      select from public.gifts
      where gifts.id = gift_id and gifts.owner_id <> (select auth.uid())
    )
  );
create policy "avisar que lo regalo yo" on public.gift_claims
  for insert to authenticated with check (
    person_id = (select auth.uid())
    and exists (
      select from public.gifts
      where gifts.id = gift_id and gifts.owner_id <> (select auth.uid())
    )
  );
create policy "arrepentirme" on public.gift_claims
  for delete to authenticated using (person_id = (select auth.uid()));

-- Dos columnas calculadas de `gifts`. La primera no mira los permisos: el dueño
-- se entera de que alguien se lo regala, para que no se lo compre.
create function public.is_claimed(gift public.gifts) returns boolean
language sql stable security definer set search_path = ''
as $$
  select exists (select from public.gift_claims where gift_id = gift.id)
$$;
-- La segunda sí los mira: al dueño no le dice quién.
create function public.claimed_by(gift public.gifts) returns uuid
language sql stable set search_path = ''
as $$
  select person_id from public.gift_claims where gift_id = gift.id
$$;
revoke execute on function
  public.is_claimed(public.gifts), public.claimed_by(public.gifts)
  from public, anon;
grant execute on function
  public.is_claimed(public.gifts), public.claimed_by(public.gifts)
  to authenticated;

-- Quien deja de ser amigo ya no ve la lista: lo que iba a regalar queda libre.
create function public.release_claims_of_former_friend() returns trigger
language plpgsql security definer set search_path = ''
as $$
begin
  delete from public.gift_claims
  using public.gifts
  where gifts.id = gift_claims.gift_id
    and (gift_claims.person_id, gifts.owner_id) in (
      (old.person_a, old.person_b), (old.person_b, old.person_a)
    );
  return null;
end
$$;
revoke execute on function public.release_claims_of_former_friend()
  from public, anon, authenticated;
create trigger friendship_removed_releases_claims
  after delete on public.friendships
  for each row execute function public.release_claims_of_former_friend();

-- El precio de lo que ya regala otra persona no se muestra. El dueño lo sigue
-- viendo, porque para él nadie lo tiene.
create or replace view public.activity with (security_invoker = true) as
  select id, 'gift' as kind, added_by as actor_id, owner_id, name as title,
    reason, photo_path, category_id, null::text as icon, created_at,
    case when not exists (
      select from public.gift_claims
      where gift_id = gifts.id and person_id <> (select auth.uid())
    ) then price end as price,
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
