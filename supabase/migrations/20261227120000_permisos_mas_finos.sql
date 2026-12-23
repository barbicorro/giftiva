-- Cierra lo que un gifter podía ver o cambiar de más.
-- Se ejecuta una sola vez, después de 20261226140000_lo_regalo_yo.sql.

begin;

-- El permiso era sobre la tabla entera, y con él se podía anotar un regalo ya
-- destacado o con otra fecha en una lista ajena.
revoke insert on public.gifts from authenticated;
grant insert (owner_id, name, url, reason, price, photo_path, category_id,
  visibility, viewer_ids, is_surprise) on public.gifts to authenticated;

-- Quién lo regala se ve solo entre amigos. Si no, el dueño lo averigua con otra
-- cuenta, y dos personas que no se conocen se ven el identificador.
drop policy "ver quien regala, menos el dueño" on public.gift_claims;
create policy "ver quien regala, entre amigos" on public.gift_claims
  for select to authenticated using (
    person_id = (select auth.uid())
    or (
      person_id in (select public.visible_people())
      and exists (
        select from public.gifts
        where gifts.id = gift_id and gifts.owner_id <> (select auth.uid())
      )
    )
  );

-- Igual que antes, pero sin depender de ver quién lo regala.
create or replace view public.activity with (security_invoker = true) as
  select id, 'gift' as kind, added_by as actor_id, owner_id, name as title,
    reason, photo_path, category_id, null::text as icon, created_at,
    case when owner_id = (select auth.uid())
      or not public.is_claimed(gifts)
      or public.claimed_by(gifts) = (select auth.uid())
    then price end as price,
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

-- Quien deja de ver un regalo tampoco lo puede soltar: queda libre solo.
create function public.release_hidden_claim() returns trigger
language plpgsql security definer set search_path = ''
as $$
begin
  delete from public.gift_claims
  where gift_id = new.id
    and person_id is distinct from new.added_by
    and new.visibility <> 'friends'
    and not (new.visibility = 'chosen' and person_id = any (new.viewer_ids));
  return null;
end
$$;
revoke execute on function public.release_hidden_claim()
  from public, anon, authenticated;
create trigger gift_hidden_releases_claim
  after update of visibility, viewer_ids on public.gifts
  for each row execute function public.release_hidden_claim();

-- Una sorpresa destacada no se cuenta en el máximo, y al destaparla lo pasaba.
create function public.unfeature_surprise() returns trigger
language plpgsql set search_path = ''
as $$
begin
  new.is_featured = false;
  return new;
end
$$;
revoke execute on function public.unfeature_surprise()
  from public, anon, authenticated;
create trigger surprise_is_not_featured
  before update of is_surprise on public.gifts
  for each row when (new.is_surprise and new.is_featured)
  execute function public.unfeature_surprise();
update public.gifts set is_featured = false where is_surprise and is_featured;

-- Cada foto que se muestra pregunta qué regalo la usa.
create index gifts_photo_path_idx on public.gifts (photo_path)
  where photo_path is not null;

commit;
