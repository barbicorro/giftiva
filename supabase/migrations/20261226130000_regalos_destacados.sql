-- Los regalos que el dueño de una lista destaca.
-- Se ejecuta una sola vez, después de 20261226120000_cumpleanos_y_eventos.sql.

begin;

-- Sin permiso para cambiarla directamente: quien anotó un regalo en una lista
-- ajena lo puede editar, pero no destacar.
alter table public.gifts
  add column is_featured boolean not null default false;

-- Solo el dueño, hasta 6 y nunca una sorpresa, que no puede ver. Devuelve el
-- regalo, o nada si no se pudo.
create function public.feature_gift(gift uuid, featured boolean)
returns table (id uuid)
language sql security definer set search_path = ''
as $$
  update public.gifts
  set is_featured = featured
  where gifts.id = gift
    and owner_id = auth.uid()
    and not is_surprise
    and (
      not featured
      or (
        select count(*) from public.gifts as others
        where others.owner_id = auth.uid()
          and others.is_featured
          and not others.is_surprise
          and others.id <> gift
      ) < 6
    )
  returning gifts.id
$$;
revoke execute on function public.feature_gift(uuid, boolean) from public, anon;
grant execute on function public.feature_gift(uuid, boolean) to authenticated;

commit;
