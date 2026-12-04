-- SUSURROS Y PERFIL DE AMIGOS (2026-12-04). Pegar ENTERO en Supabase > SQL Editor > Create a new snippet > Run.
-- Necesita `profiles` y `friends` (supabase_amigos.sql) y, para el filtro de palabras, supabase_palabras.sql. Se puede ejecutar más de una vez.

-- 1) PERFIL PÚBLICO: foto de tus personajes, equipo y mascotas (calculada por el juego, solo para mostrar). La ven SOLO tus amigos y tú.
create table if not exists public.profile_public (
  user_id uuid primary key references auth.users(id) on delete cascade,
  data jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);
alter table public.profile_public enable row level security;
drop policy if exists "perfil: ver el mio y el de mis amigos" on public.profile_public;
drop policy if exists "perfil: crear el mio" on public.profile_public;
drop policy if exists "perfil: cambiar el mio" on public.profile_public;
drop policy if exists "perfil: borrar el mio" on public.profile_public;
create policy "perfil: ver el mio y el de mis amigos" on public.profile_public for select to authenticated using (
  user_id = auth.uid() or exists (select 1 from public.friends f where f.status = 'ok' and ((f.a = auth.uid() and f.b = profile_public.user_id) or (f.b = auth.uid() and f.a = profile_public.user_id))));
create policy "perfil: crear el mio" on public.profile_public for insert to authenticated with check (user_id = auth.uid());
create policy "perfil: cambiar el mio" on public.profile_public for update to authenticated using (user_id = auth.uid()) with check (user_id = auth.uid());
create policy "perfil: borrar el mio" on public.profile_public for delete to authenticated using (user_id = auth.uid());
grant select, insert, update, delete on public.profile_public to authenticated;

-- 2) SUSURROS: mensajes privados entre amigos.
create table if not exists public.whispers (
  id bigint generated always as identity primary key,
  from_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  from_nick text not null,
  to_id uuid not null references auth.users(id) on delete cascade,
  msg text not null check (char_length(msg) between 1 and 200),
  read boolean not null default false,
  created_at timestamptz not null default now()
);
create index if not exists whispers_to_idx on public.whispers (to_id, id desc);
create index if not exists whispers_from_idx on public.whispers (from_id, id desc);
alter table public.whispers enable row level security;
drop policy if exists "susurros: ver los mios" on public.whispers;
drop policy if exists "susurros: enviar a un amigo" on public.whispers;
create policy "susurros: ver los mios" on public.whispers for select to authenticated using (from_id = auth.uid() or to_id = auth.uid());
-- Solo a un AMIGO y con TU apodo de verdad.
create policy "susurros: enviar a un amigo" on public.whispers for insert to authenticated with check (
  from_id = auth.uid()
  and from_nick = (select p.nick from public.profiles p where p.user_id = auth.uid())
  and exists (select 1 from public.friends f where f.status = 'ok' and ((f.a = auth.uid() and f.b = to_id) or (f.b = auth.uid() and f.a = to_id))));
grant select, insert on public.whispers to authenticated;

-- Antispam (1 susurro cada 2 segundos) y palabras prohibidas (usa la misma lista que el chat).
create or replace function public.whisper_filtro() returns trigger language plpgsql as $$
begin
  if exists (select 1 from public.whispers where from_id = new.from_id and created_at > now() - interval '2 seconds') then
    raise exception 'Espera un momento';
  end if;
  if public.texto_prohibido(new.msg, true) then raise exception 'Mensaje no permitido'; end if;
  return new;
end $$;
drop trigger if exists whisper_filtro_tg on public.whispers;
create trigger whisper_filtro_tg before insert on public.whispers for each row execute function public.whisper_filtro();

-- Marcar como leídos los susurros que te mandó un amigo (solo toca los tuyos).
create or replace function public.whisper_read(p_from uuid) returns void language sql security definer set search_path = public as $$
  update public.whispers set read = true where to_id = auth.uid() and from_id = p_from and not read;
$$;
revoke all on function public.whisper_read(uuid) from public, anon;
grant execute on function public.whisper_read(uuid) to authenticated;

-- Susurros en tiempo real (si ya estaba añadida, no hace nada).
do $$ begin
  alter publication supabase_realtime add table public.whispers;
exception when duplicate_object then null;
end $$;

-- Limpieza opcional de susurros viejos: delete from public.whispers where created_at < now() - interval '30 days';
