-- AMIGOS (2026-12-04). Pegar ENTERO en Supabase > SQL Editor > New query > Run.
-- Se puede ejecutar más de una vez sin romper nada.

-- 1) Perfil público: apodo y etapa de cada jugador (NO la partida).
create table if not exists public.profiles (
  user_id uuid primary key references auth.users(id) on delete cascade,
  nick text not null,
  stage int not null default 1,
  updated_at timestamptz not null default now(),
  constraint nick_ok check (nick ~ '^[A-Za-z0-9_ ÁÉÍÓÚÜÑáéíóúüñ]{3,16}$' and nick = btrim(nick))
);
create unique index if not exists profiles_nick_uq on public.profiles (lower(nick));
alter table public.profiles enable row level security;
drop policy if exists "perfiles: leer" on public.profiles;
drop policy if exists "perfiles: crear el mio" on public.profiles;
drop policy if exists "perfiles: cambiar el mio" on public.profiles;
drop policy if exists "perfiles: borrar el mio" on public.profiles;
create policy "perfiles: leer" on public.profiles for select to authenticated using (true);
create policy "perfiles: crear el mio" on public.profiles for insert to authenticated with check (user_id = auth.uid());
create policy "perfiles: cambiar el mio" on public.profiles for update to authenticated using (user_id = auth.uid()) with check (user_id = auth.uid());
create policy "perfiles: borrar el mio" on public.profiles for delete to authenticated using (user_id = auth.uid());

-- 2) Amistades: a pide, b acepta. status = 'pending' o 'ok'.
create table if not exists public.friends (
  a uuid not null references auth.users(id) on delete cascade,
  b uuid not null references auth.users(id) on delete cascade,
  status text not null default 'pending' check (status in ('pending','ok')),
  created_at timestamptz not null default now(),
  primary key (a, b),
  check (a <> b)
);
alter table public.friends enable row level security;
drop policy if exists "amigos: ver las mias" on public.friends;
drop policy if exists "amigos: pedir" on public.friends;
drop policy if exists "amigos: aceptar" on public.friends;
drop policy if exists "amigos: borrar" on public.friends;
create policy "amigos: ver las mias" on public.friends for select to authenticated using (a = auth.uid() or b = auth.uid());
create policy "amigos: pedir" on public.friends for insert to authenticated with check (a = auth.uid() and status = 'pending');
create policy "amigos: aceptar" on public.friends for update to authenticated using (b = auth.uid()) with check (b = auth.uid() and status = 'ok');
create policy "amigos: borrar" on public.friends for delete to authenticated using (a = auth.uid() or b = auth.uid());

-- 3) Permisos de acceso a las tablas (sin esto, la API puede dar «permission denied»). Las reglas de arriba (RLS) siguen limitando quién ve qué.
grant usage on schema public to authenticated;
grant select, insert, update, delete on public.profiles to authenticated;
grant select, insert, update, delete on public.friends to authenticated;
