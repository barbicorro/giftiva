-- Precio opcional de cada regalo.
-- Se ejecuta una sola vez, después de 20261223130000_invitaciones_y_novedades.sql.

begin;

-- En pesos.
alter table public.gifts add column price numeric(12, 2) check (price > 0);
grant update (price) on public.gifts to authenticated;

create or replace view public.activity with (security_invoker = true) as
  select id, 'gift' as kind, added_by as actor_id, owner_id, name as title,
    reason, photo_path, category_id, null::text as icon, created_at, price
  from public.gifts where added_by is not null
  union all
  select id, 'like', owner_id, owner_id, label, null, null, null, icon,
    created_at, null
  from public.likes
  union all
  select id, 'person', id, id, name, null, null, null, null, created_at, null
  from public.people;

commit;
