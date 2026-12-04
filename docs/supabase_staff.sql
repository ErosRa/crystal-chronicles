-- ETIQUETA DE DESARROLLADOR (2026-12-04). Pegar en Supabase > SQL Editor > Create a new snippet > Run.
-- Quien esté en esta tabla sale en el chat (y en la lista de amigos) con una etiqueta «🛠️ Desarrollador».
-- Va ligada a la CUENTA (user_id), no al dispositivo: sale igual en el móvil y en el ordenador. Los jugadores solo pueden LEERLA;
-- añadir o quitar a alguien solo se puede desde este panel, así que nadie se la puede poner a sí mismo.

create table if not exists public.staff (
  user_id uuid primary key references auth.users(id) on delete cascade,
  titulo text not null default 'Desarrollador'
);
alter table public.staff enable row level security;
drop policy if exists "staff: leer" on public.staff;
create policy "staff: leer" on public.staff for select to authenticated using (true);
grant select on public.staff to authenticated;

-- AHORA, para ponerte la etiqueta a ti: cambia TU_APODO por tu apodo del juego (tal cual lo escribiste) y ejecuta SOLO esta línea:
--   insert into public.staff (user_id) select user_id from public.profiles where lower(nick) = lower('TU_APODO') on conflict do nothing;
-- (Si tienes dos cuentas, por ejemplo Discord y Google, repítelo con el apodo de cada una.)
-- Para quitarla: delete from public.staff where user_id = (select user_id from public.profiles where lower(nick) = lower('TU_APODO'));
