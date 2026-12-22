-- Perfil (color, párrafo y talles) y regalos anotados por otra persona.
-- Se ejecuta una sola vez, después de 20261222120000_init.sql.

begin;

-- El color es un nombre de la lista de src/shared/theme/theme.ts. Sin elegir, es null y
-- la app reparte uno distinto a cada persona.
alter table public.people
  add column color text check (color ~ '^[a-z]{1,20}$'),
  add column about text check (char_length(about) <= 1000),
  add column size_top text check (char_length(size_top) <= 20),
  add column size_pants text check (char_length(size_pants) <= 20),
  add column size_shoes text check (char_length(size_shoes) <= 20),
  add column size_ring text check (char_length(size_ring) <= 20);

-- Solo estas columnas: el nombre se sigue cambiando desde el panel.
grant update (color, about, size_top, size_pants, size_shoes, size_ring)
  on public.people to authenticated;
create policy "editar perfil propio" on public.people
  for update to authenticated
  using (id = (select auth.uid()))
  with check (id = (select auth.uid()));

-- Quién anotó cada regalo. Los que ya existen los anotó su dueño.
alter table public.gifts
  add column added_by uuid references public.people (id) on delete set null;
update public.gifts set added_by = owner_id;
alter table public.gifts alter column added_by set default auth.uid();
create index gifts_added_by_idx on public.gifts (added_by);

-- Al editar no se puede cambiar de quién es el regalo ni quién lo anotó.
revoke update on public.gifts from authenticated;
grant update (name, url, reason) on public.gifts to authenticated;

-- Cualquiera anota en cualquier lista, siempre con su nombre. Lo edita y lo
-- borra quien lo anotó o el dueño de la lista.
drop policy "agregar regalos propios" on public.gifts;
drop policy "editar regalos propios" on public.gifts;
drop policy "borrar regalos propios" on public.gifts;

create policy "anotar regalos" on public.gifts
  for insert to authenticated with check (added_by = (select auth.uid()));
create policy "editar regalos propios o anotados" on public.gifts
  for update to authenticated
  using ((select auth.uid()) in (owner_id, added_by))
  with check ((select auth.uid()) in (owner_id, added_by));
create policy "borrar regalos propios o anotados" on public.gifts
  for delete to authenticated
  using ((select auth.uid()) in (owner_id, added_by));

commit;
