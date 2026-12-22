-- Precio opcional de cada regalo, y quién creó cada categoría.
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

-- Todos usan todas las categorías, y cada una la cambia solo quien la creó.
-- Las que no tienen autor quedan fijas.
alter table public.categories
  add column created_by uuid default auth.uid()
    references public.people (id) on delete set null;
create index categories_created_by_idx on public.categories (created_by);

drop policy "categorias de todos" on public.categories;
create policy "ver categorias" on public.categories
  for select to authenticated using (true);
create policy "crear categorias" on public.categories
  for insert to authenticated with check (created_by = (select auth.uid()));
create policy "editar categorias propias" on public.categories
  for update to authenticated
  using (created_by = (select auth.uid()))
  with check (created_by = (select auth.uid()));
create policy "borrar categorias propias" on public.categories
  for delete to authenticated using (created_by = (select auth.uid()));

commit;
