-- CHAT GENERAL (2026-12-04). Pegar ENTERO en Supabase > SQL Editor > Create a new snippet > Run.
-- Necesita que ya exista la tabla `profiles` (docs/supabase_amigos.sql). Se puede ejecutar más de una vez.

create table if not exists public.chat (
  id bigint generated always as identity primary key,
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  nick text not null,
  msg text not null check (char_length(msg) between 1 and 200),
  created_at timestamptz not null default now()
);
create index if not exists chat_created_idx on public.chat (created_at desc);

alter table public.chat enable row level security;
drop policy if exists "chat: leer" on public.chat;
drop policy if exists "chat: escribir" on public.chat;
drop policy if exists "chat: borrar el mio" on public.chat;
create policy "chat: leer" on public.chat for select to authenticated using (true);
-- Solo se puede escribir con TU apodo de verdad (el de la tabla profiles), no con el de otro.
create policy "chat: escribir" on public.chat for insert to authenticated
  with check (user_id = auth.uid() and nick = (select p.nick from public.profiles p where p.user_id = auth.uid()));
create policy "chat: borrar el mio" on public.chat for delete to authenticated using (user_id = auth.uid());

-- Antispam: un mensaje cada 2 segundos como máximo por jugador.
create or replace function public.chat_limite() returns trigger language plpgsql as $$
begin
  if exists (select 1 from public.chat where user_id = new.user_id and created_at > now() - interval '2 seconds') then
    raise exception 'Espera un momento';
  end if;
  return new;
end $$;
drop trigger if exists chat_limite_tg on public.chat;
create trigger chat_limite_tg before insert on public.chat for each row execute function public.chat_limite();

grant select, insert, delete on public.chat to authenticated;

-- Mensajes en tiempo real (si ya estaba añadida, no hace nada).
do $$ begin
  alter publication supabase_realtime add table public.chat;
exception when duplicate_object then null;
end $$;

-- Para borrar mensajes viejos a mano (opcional): delete from public.chat where created_at < now() - interval '7 days';
