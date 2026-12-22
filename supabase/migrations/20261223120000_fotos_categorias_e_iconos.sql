-- Foto de perfil, foto de cada regalo, categorías de regalos e íconos.
-- Se ejecuta una sola vez, después de 20261222170000_perfil_y_anotados.sql.

begin;

-- El lugar de una imagen: <dueño de la lista>/<quien la subió>/<id>.<tipo>
create function public.is_image_path(path text) returns boolean
language sql immutable set search_path = ''
as $$
  select path ~ '^([0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}/){2}[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}\.(jpg|png)$'
$$;

-- Un ícono: "preset:<nombre>" de la librería, o "image:<lugar>".
create function public.is_icon(icon text) returns boolean
language sql immutable set search_path = ''
as $$
  select icon ~ '^preset:[a-z0-9-]{1,40}$'
    or (icon like 'image:%' and public.is_image_path(substr(icon, 7)))
$$;

alter table public.people
  add column avatar_path text check (public.is_image_path(avatar_path));
grant update (avatar_path) on public.people to authenticated;

-- Las categorías son de todos: cualquiera las crea, las cambia y las borra.
create table public.categories (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(btrim(name)) between 1 and 40),
  icon text check (public.is_icon(icon)),
  created_at timestamptz not null default now()
);
create unique index categories_name_idx on public.categories (lower(btrim(name)));

revoke all on public.categories from anon, authenticated;
grant select, delete on public.categories to authenticated;
grant insert (name, icon), update (name, icon) on public.categories to authenticated;
alter table public.categories enable row level security;

create policy "categorias de todos" on public.categories
  for all to authenticated using (true) with check (true);

alter table public.gifts
  add column photo_path text check (public.is_image_path(photo_path)),
  add column category_id uuid
    references public.categories (id) on delete set null;
create index gifts_category_id_idx on public.gifts (category_id);
grant update (photo_path, category_id) on public.gifts to authenticated;

alter table public.likes
  add column icon text check (public.is_icon(icon));
grant update (label, icon) on public.likes to authenticated;
create policy "editar gustos propios" on public.likes
  for update to authenticated
  using (owner_id = (select auth.uid()))
  with check (owner_id = (select auth.uid()));

-- Bucket privado: sin sesión no se ve ninguna imagen.
insert into storage.buckets
  (id, name, public, file_size_limit, allowed_mime_types)
values
  ('images', 'images', false, 1048576, array['image/jpeg', 'image/png']);

create policy "ver imagenes" on storage.objects
  for select to authenticated using (bucket_id = 'images');
create policy "subir imagenes a mi nombre" on storage.objects
  for insert to authenticated with check (
    bucket_id = 'images'
    and public.is_image_path(name)
    and split_part(name, '/', 2) = (select auth.uid())::text
  );

create function public.is_image_used(path text) returns boolean
language sql stable set search_path = ''
as $$
  select exists (select from public.people where avatar_path = path)
    or exists (select from public.gifts where photo_path = path)
    or exists (select from public.likes where icon = 'image:' || path)
    or exists (select from public.categories where icon = 'image:' || path)
$$;
revoke execute on function public.is_image_used(text) from public, anon;
grant execute on function public.is_image_used(text) to authenticated;

-- La app borra una imagen después de cambiar la fila que la usaba.
create policy "borrar imagenes sin uso" on storage.objects
  for delete to authenticated using (
    bucket_id = 'images' and not public.is_image_used(name)
  );

commit;
