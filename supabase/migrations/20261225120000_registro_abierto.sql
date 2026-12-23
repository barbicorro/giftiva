-- Registro sin invitación.
-- Se ejecuta una sola vez, después de 20261224140000_paginado_de_regalos.sql.

begin;

-- Sin invitación, la cuenta empieza sin amigos y no ve nada de nadie. Una que
-- ya no sirve se rechaza, para no crear la cuenta sin la amistad que esperaba.
create or replace function public.create_person() returns trigger
language plpgsql security definer set search_path = ''
as $$
declare
  code text := new.raw_user_meta_data ->> 'invitation';
  inviter uuid := public.use_invitation(code);
begin
  if code is not null and inviter is null then
    raise exception 'invalid_invitation';
  end if;

  insert into public.people (id, name)
  values (
    new.id,
    coalesce(
      nullif(left(btrim(new.raw_user_meta_data ->> 'name'), 60), ''),
      'Sin nombre'
    )
  );
  if inviter is not null then
    perform public.add_friendship(new.id, inviter);
  end if;
  return new;
end;
$$;

commit;
