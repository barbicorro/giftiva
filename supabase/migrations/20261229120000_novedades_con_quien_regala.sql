-- En novedades se puede avisar "Lo regalo yo", así que hace falta saber si ya
-- lo regala alguien, y quién.
-- Se ejecuta una sola vez, después de 20261228120000_novedades_con_link_y_precio.sql.

begin;

-- Igual que antes, con dos columnas más al final. Al dueño no le dice quién.
create or replace view public.activity with (security_invoker = true) as
  select id, 'gift' as kind, added_by as actor_id, owner_id, name as title,
    reason, photo_path, category_id, null::text as icon, created_at,
    case when owner_id = (select auth.uid())
      or not public.is_claimed(gifts)
      or public.claimed_by(gifts) = (select auth.uid())
    then price end as price,
    is_surprise, price is not null as has_price, url,
    public.is_claimed(gifts) as is_claimed,
    public.claimed_by(gifts) as claimed_by
  from public.gifts where added_by in (select public.visible_people())
  union all
  select id, 'like', owner_id, owner_id, label, null, null, null, icon,
    created_at, null, false, false, null, false, null
  from public.likes
  union all
  select id, 'person', id, id, name, null, null, null, null, created_at, null,
    false, false, null, false, null
  from public.people;

commit;

-- Fuera de la transacción, para que la API vea las columnas nuevas enseguida.
notify pgrst, 'reload schema';
