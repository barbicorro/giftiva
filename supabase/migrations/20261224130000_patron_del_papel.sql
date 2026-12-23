-- El patrón del papel de cada persona, aparte del color.
-- Se ejecuta una sola vez, después de 20261224120000_amistades_y_visibilidad.sql.

begin;

-- Es un nombre de la lista de src/shared/theme/patterns.ts. Sin elegir, es null
-- y la app usa el que viene con el color.
alter table public.people
  add column pattern text check (pattern ~ '^[a-z]{1,20}$');
grant update (pattern) on public.people to authenticated;

commit;
