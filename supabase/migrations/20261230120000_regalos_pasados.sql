-- El dueño marca lo que ya le regalaron o se compró. Sale de sus ideas y queda
-- en su historial.
-- Se ejecuta una sola vez, después de 20261229120000_novedades_con_quien_regala.sql.

begin;

-- Sin permiso para cambiarlas directamente, igual que `is_featured`.
alter table public.gifts
  add column received_as text check (received_as in ('gift', 'purchase')),
  add column received_at timestamptz,
  add check ((received_as is null) = (received_at is null)),
  add check (received_as is null or not is_featured);

-- Solo el dueño, y nunca una sorpresa, que no puede ver. Con null vuelve a las
-- ideas. Devuelve el regalo, o nada si no se pudo.
create function public.receive_gift(gift uuid, received text)
returns table (id uuid)
language sql security definer set search_path = ''
as $$
  update public.gifts
  set received_as = received,
    received_at = case when received is not null then now() end,
    is_featured = is_featured and received is null
  where gifts.id = gift
    and owner_id = auth.uid()
    and not is_surprise
  returning gifts.id
$$;
revoke execute on function public.receive_gift(uuid, text) from public, anon;
grant execute on function public.receive_gift(uuid, text) to authenticated;

-- Lo que ya tiene no se puede avisar como regalo.
alter policy "avisar que lo regalo yo" on public.gift_claims
  with check (
    person_id = (select auth.uid())
    and exists (
      select from public.gifts
      where gifts.id = gift_id
        and gifts.owner_id <> (select auth.uid())
        and gifts.received_as is null
    )
  );

-- Las ideas por un lado y lo recibido por el otro. Las dos primeras columnas se
-- llaman igual que antes, para no romper la versión que está publicada.
drop function public.summarize_gifts(uuid);
create function public.summarize_gifts(owner uuid)
returns table (
  total integer,
  category_ids uuid[],
  received_total integer,
  received_category_ids uuid[]
)
language sql stable set search_path = ''
as $$
  select
    count(*) filter (where received_as is null)::integer,
    coalesce(
      array_agg(distinct category_id)
        filter (where category_id is not null and received_as is null),
      '{}'
    ),
    count(received_as)::integer,
    coalesce(
      array_agg(distinct category_id)
        filter (where category_id is not null and received_as is not null),
      '{}'
    )
  from public.gifts where owner_id = owner
$$;
revoke execute on function public.summarize_gifts(uuid) from public, anon;
grant execute on function public.summarize_gifts(uuid) to authenticated;

-- Igual que antes, con una columna más al final.
create or replace view public.activity with (security_invoker = true) as
  select id, 'gift' as kind, added_by as actor_id, owner_id, name as title,
    reason, photo_path, category_id, null::text as icon, created_at,
    case when owner_id = (select auth.uid())
      or not public.is_claimed(gifts)
      or public.claimed_by(gifts) = (select auth.uid())
    then price end as price,
    is_surprise, price is not null as has_price, url,
    public.is_claimed(gifts) as is_claimed,
    public.claimed_by(gifts) as claimed_by,
    received_as
  from public.gifts where added_by in (select public.visible_people())
  union all
  select id, 'like', owner_id, owner_id, label, null, null, null, icon,
    created_at, null, false, false, null, false, null, null
  from public.likes
  union all
  select id, 'person', id, id, name, null, null, null, null, created_at, null,
    false, false, null, false, null, null
  from public.people;

commit;

-- Fuera de la transacción, para que la API vea los cambios enseguida.
notify pgrst, 'reload schema';
