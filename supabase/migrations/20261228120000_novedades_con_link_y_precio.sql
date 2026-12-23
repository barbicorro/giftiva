-- Novedades abre la tienda de cada regalo, y distingue el que no tiene precio
-- del que lo tiene oculto.
-- Se ejecuta una sola vez, después de 20261227120000_permisos_mas_finos.sql.

begin;

-- Igual que antes, con dos columnas más al final.
create or replace view public.activity with (security_invoker = true) as
  select id, 'gift' as kind, added_by as actor_id, owner_id, name as title,
    reason, photo_path, category_id, null::text as icon, created_at,
    case when owner_id = (select auth.uid())
      or not public.is_claimed(gifts)
      or public.claimed_by(gifts) = (select auth.uid())
    then price end as price,
    is_surprise, price is not null as has_price, url
  from public.gifts where added_by in (select public.visible_people())
  union all
  select id, 'like', owner_id, owner_id, label, null, null, null, icon,
    created_at, null, false, false, null
  from public.likes
  union all
  select id, 'person', id, id, name, null, null, null, null, created_at, null,
    false, false, null
  from public.people;

commit;

-- Fuera de la transacción, para que la API vea la columna nueva enseguida.
notify pgrst, 'reload schema';
