-- Datos de prueba. Solo corre en la computadora, nunca en el proyecto publicado.
-- Entrar con ana@example.com o beto@example.com, contraseña "giftiva-local".

create function pg_temp.add_user(id uuid, email text, meta jsonb) returns void
language sql as $$
  insert into auth.users (
    instance_id, id, aud, role, email, encrypted_password, email_confirmed_at,
    raw_app_meta_data, raw_user_meta_data, created_at, updated_at,
    confirmation_token, recovery_token, email_change, email_change_token_new
  ) values (
    '00000000-0000-0000-0000-000000000000', id, 'authenticated', 'authenticated',
    email, extensions.crypt('giftiva-local', extensions.gen_salt('bf')), now(),
    '{"provider":"email","providers":["email"]}', meta, now(), now(), '', '', '', ''
  )
$$;

select pg_temp.add_user('00000000-0000-4000-8000-00000000000a', 'ana@example.com', '{"name":"Ana"}');
-- La segunda cuenta necesita una invitación, igual que en la app.
insert into public.invitations (code_hash, created_by)
values (public.hash_invitation('seed'), '00000000-0000-4000-8000-00000000000a');
select pg_temp.add_user('00000000-0000-4000-8000-00000000000b', 'beto@example.com', '{"name":"Beto","invitation":"seed"}');

insert into auth.identities (
  id, user_id, provider_id, provider, identity_data,
  last_sign_in_at, created_at, updated_at
)
select
  gen_random_uuid(), id, id::text, 'email',
  jsonb_build_object('sub', id::text, 'email', email), now(), now(), now()
from auth.users;

insert into public.categories (id, name, icon) values
  ('00000000-0000-4000-8000-0000000000c1', 'Libros', 'preset:book-open'),
  ('00000000-0000-4000-8000-0000000000c2', 'Música', 'preset:headphones');

insert into public.gifts (owner_id, added_by, name, reason, url, category_id) values
  ('00000000-0000-4000-8000-00000000000a', '00000000-0000-4000-8000-00000000000a', 'Auriculares', 'Para el subte', 'https://www.example.com/auriculares', '00000000-0000-4000-8000-0000000000c2'),
  ('00000000-0000-4000-8000-00000000000a', '00000000-0000-4000-8000-00000000000b', 'Libro de cocina', null, null, '00000000-0000-4000-8000-0000000000c1'),
  ('00000000-0000-4000-8000-00000000000b', '00000000-0000-4000-8000-00000000000b', 'Zapatillas', null, null, null);

insert into public.likes (owner_id, label, icon) values
  ('00000000-0000-4000-8000-00000000000a', 'Leer', 'preset:book-open'),
  ('00000000-0000-4000-8000-00000000000a', 'Marvel', null),
  ('00000000-0000-4000-8000-00000000000b', 'Café', 'preset:coffee');
