-- Regalos de a páginas, con el buscador y las categorías resueltos en la base.
-- Se ejecuta una sola vez, después de 20261224130000_patron_del_papel.sql.

begin;

-- Sin mayúsculas ni tildes, igual que src/shared/search/normalize-text.ts.
create function public.normalize_text(value text) returns text
language sql immutable set search_path = ''
as $$
  select lower(regexp_replace(
    normalize(value, NFD), '[\u0300-\u036f]', '', 'g'
  ))
$$;

alter table public.gifts
  add column search_text text generated always as (
    public.normalize_text(name || ' ' || coalesce(reason, ''))
  ) stored;

-- El mismo orden en que se piden las páginas. Reemplaza al índice por dueño.
create index gifts_owner_page_idx
  on public.gifts (owner_id, created_at desc, id desc);
drop index public.gifts_owner_id_idx;

-- Lo que hace falta saber de la lista entera sin traerla. Respeta los permisos
-- de quien mira.
create function public.summarize_gifts(owner uuid)
returns table (total integer, category_ids uuid[])
language sql stable set search_path = ''
as $$
  select
    count(*)::integer,
    coalesce(
      array_agg(distinct category_id) filter (where category_id is not null),
      '{}'
    )
  from public.gifts where owner_id = owner
$$;
revoke execute on function public.summarize_gifts(uuid) from public, anon;
grant execute on function public.summarize_gifts(uuid) to authenticated;

commit;
