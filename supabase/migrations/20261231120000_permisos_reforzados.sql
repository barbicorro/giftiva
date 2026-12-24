-- Cierra lo que encontró la revisión de seguridad del 2026-12-24.
-- Se ejecuta una sola vez, después de 20261230120000_regalos_pasados.sql.

begin;

-- El dueño averiguaba quién le regala algo: ocultaba el regalo a sus gifters de
-- a uno, y cuando el aviso se soltaba sabía quién era. Ahora, si el cambio es
-- suyo, el aviso queda y no le dice nada.
create or replace function public.release_hidden_claim() returns trigger
language plpgsql security definer set search_path = ''
as $$
begin
  if auth.uid() = new.owner_id then
    return null;
  end if;
  delete from public.gift_claims
  where gift_id = new.id
    and person_id is distinct from new.added_by
    and new.visibility <> 'friends'
    and not (new.visibility = 'chosen' and person_id = any (new.viewer_ids));
  return null;
end
$$;

-- El permiso era sobre la tabla entera, y con otra fecha un gusto quedaba
-- siempre primero en las novedades de los demás.
revoke insert on public.likes from authenticated;
grant insert (owner_id, label, icon) on public.likes to authenticated;
update public.likes set created_at = now() where created_at > now();

-- Cada imagen va en la carpeta de su lista, como ya pasa con los eventos. Si no,
-- quien conoce la dirección de una foto ajena la pone en algo suyo y la sigue
-- viendo aunque después se la oculten.
alter table public.gifts add constraint gifts_photo_folder
  check (split_part(photo_path, '/', 1) = owner_id::text);
alter table public.people add constraint people_avatar_folder
  check (split_part(avatar_path, '/', 1) = id::text);
alter table public.likes add constraint likes_icon_folder
  check (
    icon not like 'image:%'
    or split_part(substr(icon, 7), '/', 1) = owner_id::text
  );

-- Le contestaba a cualquiera que supiera el identificador de un regalo.
create or replace function public.is_claimed(gift public.gifts) returns boolean
language sql stable security definer set search_path = ''
as $$
  select exists (
    select from public.gift_claims
    join public.gifts on gifts.id = gift_claims.gift_id
    where gift_claims.gift_id = gift.id
      and gifts.owner_id in (select public.visible_people())
  )
$$;

-- Dos pedidos a la vez contaban lo mismo y pasaban el máximo. Ahora esperan su
-- turno. La cuenta va en otra instrucción, así ve lo que dejó el anterior.
create or replace function public.feature_gift(gift uuid, featured boolean)
returns table (id uuid)
language plpgsql security definer set search_path = ''
as $$
#variable_conflict use_column
begin
  perform pg_advisory_xact_lock(hashtextextended(auth.uid()::text, 0));
  return query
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
    returning gifts.id;
end
$$;

commit;
