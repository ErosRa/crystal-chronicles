-- PALABRAS PROHIBIDAS (2026-12-04). Pegar ENTERO en Supabase > SQL Editor > Create a new snippet > Run.
-- Necesita que ya existan `profiles` (supabase_amigos.sql) y `chat` (supabase_chat.sql). Se puede ejecutar más de una vez.
-- Filtra los MENSAJES DEL CHAT y los APODOS en el servidor (no se puede saltar desde el juego).
-- Para añadir o quitar palabras después: Supabase > Table Editor > banned_words (ver docs/progresion.md, «Palabras prohibidas»).

create table if not exists public.banned_words (
  word text primary key check (word ~ '^[a-z]+$'),            -- minúsculas, sin tildes, sin espacios ni números
  exacta boolean not null default true,                       -- true: solo si sale como palabra entera; false: también si va dentro de otra o separada con espacios/signos
  ambito text not null default 'todo' check (ambito in ('todo','apodo'))  -- 'todo': chat y apodos; 'apodo': solo apodos
);
alter table public.banned_words enable row level security;   -- sin reglas: nadie la lee desde el juego; solo tú desde el panel
revoke all on public.banned_words from anon, authenticated;

-- Texto «limpio» para comparar: minúsculas, sin tildes y con los cambios típicos (0=o, 1=i, 3=e, 4=a, 5=s, 7=t, 8=b, @=a, $=s).
create or replace function public.texto_limpio(t text) returns text language sql immutable as $$
  select translate(lower(coalesce(t,'')), 'áéíóúüñ0134578@$', 'aeiouunoieastbas')
$$;

create or replace function public.texto_prohibido(t text, solo_chat boolean) returns boolean
language plpgsql security definer set search_path = public as $$
declare n text; pal text; junto text; r record;
begin
  n := regexp_replace(public.texto_limpio(t), '(.)\1+', '\1', 'g');          -- «puuuta» -> «puta»
  pal := ' ' || trim(regexp_replace(n, '[^a-z]+', ' ', 'g')) || ' ';          -- palabras sueltas
  junto := regexp_replace(n, '[^a-z]', '', 'g');                               -- todo junto, sin espacios ni signos
  for r in select word, exacta from public.banned_words where (not solo_chat or ambito = 'todo') loop
    if r.exacta then
      if pal like '% ' || regexp_replace(r.word, '(.)\1+', '\1', 'g') || ' %' then return true; end if;
    else
      if junto like '%' || regexp_replace(r.word, '(.)\1+', '\1', 'g') || '%' then return true; end if;
    end if;
  end loop;
  return false;
end $$;

create or replace function public.chat_filtro() returns trigger language plpgsql as $$
begin
  if public.texto_prohibido(new.msg, true) then raise exception 'Mensaje no permitido'; end if;
  return new;
end $$;
drop trigger if exists chat_filtro_tg on public.chat;
create trigger chat_filtro_tg before insert on public.chat for each row execute function public.chat_filtro();

create or replace function public.apodo_filtro() returns trigger language plpgsql as $$
begin
  if tg_op = 'INSERT' or new.nick is distinct from old.nick then
    if public.texto_prohibido(new.nick, false) then raise exception 'Apodo no permitido'; end if;
  end if;
  return new;
end $$;
drop trigger if exists apodo_filtro_tg on public.profiles;
create trigger apodo_filtro_tg before insert or update on public.profiles for each row execute function public.apodo_filtro();

-- LISTA INICIAL (se puede ampliar o recortar a mano). exacta=false solo en las que ninguna palabra normal contiene.
insert into public.banned_words (word, exacta, ambito) values
  -- insultos y palabrotas (español)
  ('mierda', false, 'todo'), ('joder', false, 'todo'), ('gilipollas', false, 'todo'), ('cabron', false, 'todo'),
  ('capullo', false, 'todo'), ('pendejo', false, 'todo'), ('malparido', false, 'todo'), ('hijoputa', false, 'todo'),
  ('hijodeputa', false, 'todo'), ('hijueputa', false, 'todo'), ('imbecil', false, 'todo'), ('idiota', false, 'todo'),
  ('estupido', false, 'todo'), ('subnormal', false, 'todo'), ('maricon', false, 'todo'), ('mamon', true, 'todo'),
  ('puta', true, 'todo'), ('putas', true, 'todo'), ('puto', true, 'todo'), ('putos', true, 'todo'), ('putada', true, 'todo'),
  ('zorra', true, 'todo'), ('culo', true, 'todo'), ('culos', true, 'todo'), ('polla', true, 'todo'), ('pollas', true, 'todo'),
  ('verga', true, 'todo'), ('pija', true, 'todo'), ('pene', true, 'todo'), ('tetas', true, 'todo'), ('follar', true, 'todo'),
  ('follo', true, 'todo'), ('folla', true, 'todo'), ('mamada', true, 'todo'), ('chupala', true, 'todo'), ('hdp', true, 'todo'),
  ('ctm', true, 'todo'), ('ptm', true, 'todo'), ('csm', true, 'todo'), ('mongolo', true, 'todo'), ('mongolico', true, 'todo'),
  -- odio y amenazas
  ('negrata', false, 'todo'), ('sudaca', false, 'todo'), ('nazi', true, 'todo'), ('hitler', true, 'todo'),
  ('suicidate', false, 'todo'), ('violador', true, 'todo'),
  -- inglés
  ('fuck', false, 'todo'), ('shit', false, 'todo'), ('bitch', false, 'todo'), ('nigger', false, 'todo'), ('nigga', false, 'todo'),
  ('faggot', false, 'todo'), ('asshole', false, 'todo'), ('cunt', true, 'todo'), ('dick', true, 'todo'), ('whore', true, 'todo'),
  ('slut', true, 'todo'), ('rape', true, 'todo'),
  -- nombres reservados (solo apodos): para que nadie se haga pasar por quien administra
  ('admin', false, 'apodo'), ('administrador', false, 'apodo'), ('moderador', false, 'apodo'), ('soporte', true, 'apodo'), ('desarrollador', false, 'apodo'), ('dev', true, 'apodo'), ('creador', true, 'apodo')
on conflict (word) do nothing;

-- Para ver si algún apodo que ya existe no cumple las reglas (opcional):
--   select user_id, nick from public.profiles where public.texto_prohibido(nick, false);
