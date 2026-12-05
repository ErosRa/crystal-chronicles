-- ANTITRAMPAS (2026-12-04, pendiente nº 23). Pegar ENTERO en Supabase > SQL Editor > Create a new snippet > Run. Se puede ejecutar más de una vez.
-- Necesita haber ejecutado antes: supabase_amigos, supabase_chat, supabase_palabras, supabase_social y supabase_mercado.
-- (Si vuelves a ejecutar este archivo, ejecuta DESPUÉS supabase_ranking.sql: redefine profiles_guard.)
-- Qué hace (detalle en docs/progresion.md, «Antitrampas»):
--   1) Cuentas: columnas created_at, exento y banned en profiles. Las cuentas que YA existen quedan «exentas» (se saltan la espera de 24 h y las retenciones de oro);
--      las que se creen desde ahora, no. Solo tú puedes cambiar exento/banned (desde el panel o este editor): el juego no puede.
--   2) Bloqueo: update public.profiles set banned = true where nick = 'ApodoDelTramposo';  -> no puede usar mercado, chat ni susurros.
--   3) El mercado solo acepta piezas, materiales, objetos y gemas que EXISTEN, con nivel y estadísticas posibles para su rareza.
--   4) Topes (decisión del usuario): 10 anuncios a la vez, 10 anuncios al día y 1 pieza legendaria al día por cuenta.
--   5) Cuenta nueva (no exenta): el mercado se abre a las 24 h de crearla (aunque venga de otro dispositivo con la partida avanzada).
--   6) Retención del oro de las ventas: 6 h (24 h si la cuenta tiene menos de 7 días; 0 si es exenta). En ese margen puedes ver el registro y frenarlo.
--   7) Intentos imposibles: cada pieza/gema inventada que el servidor rechaza se apunta en market_intentos (vista v_intentos). A los 5 «graves» en 24 h la cuenta se BLOQUEA sola
--      (banned = true, ban_motivo = 'auto'); tú la revisas después y la desbloqueas si fue un error. Los desarrolladores (tabla staff) nunca se bloquean solos.
--   8) Reportes: botón «Reportar» en los anuncios (tabla market_reports; solo la lees tú desde el panel).

-- 1) CUENTAS
alter table public.profiles add column if not exists created_at timestamptz not null default now();
alter table public.profiles add column if not exists banned boolean not null default false;
alter table public.profiles add column if not exists ban_motivo text;
do $$ begin
  if not exists (select 1 from information_schema.columns where table_schema = 'public' and table_name = 'profiles' and column_name = 'exento') then
    alter table public.profiles add column exento boolean not null default false;
    update public.profiles set exento = true;   -- las cuentas de ahora quedan exentas (solo esta primera vez)
  end if;
end $$;

-- El juego no puede tocar estas columnas (desde el panel o este editor, auth.uid() es nulo y sí se puede).
create or replace function public.profiles_guard() returns trigger language plpgsql as $$
begin
  if auth.uid() is not null then
    if tg_op = 'INSERT' then
      new.exento := false; new.banned := false; new.created_at := now(); new.ban_motivo := null;
    else
      new.exento := old.exento; new.banned := old.banned; new.created_at := old.created_at; new.ban_motivo := old.ban_motivo;
    end if;
  end if;
  return new;
end $$;
drop trigger if exists profiles_guard_tg on public.profiles;
create trigger profiles_guard_tg before insert or update on public.profiles for each row execute function public.profiles_guard();

create or replace function public.es_baneado(u uuid) returns boolean language sql stable security definer set search_path = public as $$
  select coalesce((select p.banned from public.profiles p where p.user_id = u), false)
$$;

-- 2) BLOQUEO en chat y susurros (se vuelven a definir los filtros añadiendo la comprobación).
create or replace function public.chat_filtro() returns trigger language plpgsql as $$
begin
  if public.es_baneado(new.user_id) then raise exception 'Cuenta bloqueada'; end if;
  if public.texto_prohibido(new.msg, true) then raise exception 'Mensaje no permitido'; end if;
  return new;
end $$;
create or replace function public.whisper_filtro() returns trigger language plpgsql as $$
begin
  if public.es_baneado(new.from_id) then raise exception 'Cuenta bloqueada'; end if;
  if exists (select 1 from public.whispers where from_id = new.from_id and created_at > now() - interval '2 seconds') then
    raise exception 'Espera un momento';
  end if;
  if public.texto_prohibido(new.msg, true) then raise exception 'Mensaje no permitido'; end if;
  return new;
end $$;

-- 3) LISTA DE LO QUE EXISTE (sacada del juego). Si añades piezas, materiales, objetos o magias nuevas al juego, hay que volver a generarla (ver docs/progresion.md, «Antitrampas»).
create table if not exists public.market_keys (
  kind text not null check (kind in ('item','mat','eq','gem')),
  key text not null,
  rar int, lmin int, lmax int, nst int,   -- solo equipo: rareza, nivel mínimo y máximo, estadísticas extra máximas
  primary key (kind, key)
);
alter table public.market_keys enable row level security;
revoke all on public.market_keys from anon, authenticated;
insert into public.market_keys (kind, key, rar, lmin, lmax, nst) values 
  ('eq','capucha',0,1,10,0),('eq','casco_hierro',1,11,20,0),('eq','peto_cuero',0,1,10,0),('eq','peto_hierro',1,11,20,0),
  ('eq','pant_cuero',0,1,10,0),('eq','pant_hierro',1,11,20,0),('eq','botas_cuero',0,1,10,0),('eq','botas_hierro',1,11,20,0),
  ('eq','guantes_cuero',0,1,10,0),('eq','guantes_hierro',1,11,20,0),('eq','anillo_cobre',0,1,10,0),('eq','anillo_plata',2,21,30,1),
  ('eq','colgante_cristal',3,31,40,2),('eq','pend_jade',2,21,30,1),('eq','katana_ent',0,1,10,0),('eq','katana_hierro',1,11,20,0),
  ('eq','katana_colmillo',2,21,30,1),('eq','katana_alfa',3,31,40,2),('eq','filo_bestia',4,41,50,3),('eq','baston_ent',0,1,10,0),
  ('eq','baston_roble',1,11,20,0),('eq','baston_colmillo',2,21,30,1),('eq','peto_jabali_alfa',3,31,40,2),('eq','yelmo_jabali_alfa',3,31,40,2),
  ('eq','grebas_clan',2,21,30,1),('eq','botas_clan',2,21,30,1),('eq','guantes_clan',2,21,30,1),('eq','casco_clan',2,21,30,1),
  ('eq','peto_clan',2,21,30,1),('eq','colgante_ambar',2,21,30,1),('eq','baston_alfa',3,31,40,2),('eq','baston_bestia',4,41,50,3),
  ('eq','grebas_jabali_alfa',3,31,40,2),('eq','botas_lobo_alfa',3,31,40,2),('eq','guantes_lobo_alfa',3,31,40,2),('eq','anillo_onix',3,31,40,2),
  ('eq','pend_opalo',3,31,40,2),('eq','q0_arma',0,1,10,0),('eq','q0_casco',0,1,10,0),('eq','q0_peto',0,1,10,0),
  ('eq','q0_piernas',0,1,10,0),('eq','q0_botas',0,1,10,0),('eq','q0_guantes',0,1,10,0),('eq','q0_anillo',0,1,10,0),
  ('eq','q0_colgante',0,1,10,0),('eq','q0_pendientes',0,1,10,0),('eq','q1_arma',0,1,10,0),('eq','q1_casco',0,1,10,0),
  ('eq','q1_peto',0,1,10,0),('eq','q1_piernas',0,1,10,0),('eq','q1_botas',0,1,10,0),('eq','q1_guantes',0,1,10,0),
  ('eq','q1_anillo',0,1,10,0),('eq','q1_colgante',0,1,10,0),('eq','q1_pendientes',0,1,10,0),('eq','q2_arma',1,11,20,0),
  ('eq','q2_casco',1,11,20,0),('eq','q2_peto',1,11,20,0),('eq','q2_piernas',1,11,20,0),('eq','q2_botas',1,11,20,0),
  ('eq','q2_guantes',1,11,20,0),('eq','q2_anillo',1,11,20,0),('eq','q2_colgante',1,11,20,0),('eq','q2_pendientes',1,11,20,0),
  ('eq','q3_arma',1,11,20,0),('eq','q3_casco',1,11,20,0),('eq','q3_peto',1,11,20,0),('eq','q3_piernas',1,11,20,0),
  ('eq','q3_botas',1,11,20,0),('eq','q3_guantes',1,11,20,0),('eq','q3_anillo',1,11,20,0),('eq','q3_colgante',1,11,20,0),
  ('eq','q3_pendientes',1,11,20,0),('eq','q4_arma',2,21,30,1),('eq','q4_casco',2,21,30,1),('eq','q4_peto',2,21,30,1),
  ('eq','q4_piernas',2,21,30,1),('eq','q4_botas',2,21,30,1),('eq','q4_guantes',2,21,30,1),('eq','q4_anillo',2,21,30,1),
  ('eq','q4_colgante',2,21,30,1),('eq','q4_pendientes',2,21,30,1),('eq','q5_arma',2,21,30,1),('eq','q5_casco',2,21,30,1),
  ('eq','q5_peto',2,21,30,1),('eq','q5_piernas',2,21,30,1),('eq','q5_botas',2,21,30,1),('eq','q5_guantes',2,21,30,1),
  ('eq','q5_anillo',2,21,30,1),('eq','q5_colgante',2,21,30,1),('eq','q5_pendientes',2,21,30,1),('eq','f30_arma',1,11,20,0),
  ('eq','f30_casco',1,11,20,0),('eq','f30_peto',1,11,20,0),('eq','f30_piernas',1,11,20,0),('eq','f30_botas',1,11,20,0),
  ('eq','f30_guantes',1,11,20,0),('eq','f30_anillo',1,11,20,0),('eq','f30_colgante',1,11,20,0),('eq','f30_pendientes',1,11,20,0),
  ('eq','yelmo_dragon',4,41,50,3),('eq','coraza_dragon',4,41,50,3),('eq','grebas_dragon',4,41,50,3),('eq','botas_ala',4,41,50,3),
  ('eq','guanteletes_dragon',4,41,50,3),('eq','anillo_caido',4,41,50,3),('eq','colgante_requiem',4,41,50,3),('eq','pend_sombra',4,41,50,3),
  ('eq','dr1_arma',1,11,20,0),('eq','baston_dr1',1,11,20,0),('eq','dr1_casco',1,11,20,0),('eq','dr1_peto',1,11,20,0),
  ('eq','dr1_piernas',1,11,20,0),('eq','dr1_botas',1,11,20,0),('eq','dr1_guantes',1,11,20,0),('eq','dr1_anillo',1,11,20,0),
  ('eq','dr1_colgante',1,11,20,0),('eq','dr1_pendientes',1,11,20,0),('eq','dr2_arma',2,21,30,1),('eq','baston_dr2',2,21,30,1),
  ('eq','dr2_casco',2,21,30,1),('eq','dr2_peto',2,21,30,1),('eq','dr2_piernas',2,21,30,1),('eq','dr2_botas',2,21,30,1),
  ('eq','dr2_guantes',2,21,30,1),('eq','dr2_anillo',2,21,30,1),('eq','dr2_colgante',2,21,30,1),('eq','dr2_pendientes',2,21,30,1),
  ('eq','dr3_arma',3,31,40,2),('eq','baston_dr3',3,31,40,2),('eq','dr3_casco',3,31,40,2),('eq','dr3_peto',3,31,40,2),
  ('eq','dr3_piernas',3,31,40,2),('eq','dr3_botas',3,31,40,2),('eq','dr3_guantes',3,31,40,2),('eq','dr3_anillo',3,31,40,2),
  ('eq','dr3_colgante',3,31,40,2),('eq','dr3_pendientes',3,31,40,2),('mat','wood',null,null,null,null),('mat','ore',null,null,null,null),
  ('mat','colmillo_lobo',null,null,null,null),('mat','piel_lobo',null,null,null,null),('mat','colmillo_jabali',null,null,null,null),('mat','cuero_jabali',null,null,null,null),
  ('mat','ala_murcielago',null,null,null,null),('mat','escama_serpiente',null,null,null,null),('mat','seda_arana',null,null,null,null),('mat','garra_oso',null,null,null,null),
  ('mat','gel_limo',null,null,null,null),('mat','polvora',null,null,null,null),('mat','ectoplasma',null,null,null,null),('mat','piedra_mejora',null,null,null,null),
  ('mat','esquirla',null,null,null,null),('mat','colmillo_alfa',null,null,null,null),('mat','colmillo_jabali_alfa',null,null,null,null),('mat','ala_murcielago_alfa',null,null,null,null),
  ('mat','nucleo_bestia',null,null,null,null),('mat','escama_dragon',null,null,null,null),('mat','nucleo_golem',null,null,null,null),('mat','tentaculo',null,null,null,null),
  ('mat','acero_clan',null,null,null,null),('mat','sello_clan',null,null,null,null),('item','potion',null,null,null,null),('item','ultra',null,null,null,null),
  ('item','panacea',null,null,null,null),('item','elixir',null,null,null,null),('item','antidote',null,null,null,null),('item','phoenix',null,null,null,null),
  ('gem','cura',null,null,null,null),('gem','escudo',null,null,null,null),('gem','relampago',null,null,null,null),('gem','hielo',null,null,null,null),
  ('gem','foco',null,null,null,null),('gem','reflejos',null,null,null,null),('gem','prisa',null,null,null,null)
on conflict (kind, key) do update set rar = excluded.rar, lmin = excluded.lmin, lmax = excluded.lmax, nst = excluded.nst;

-- 4) REPORTES y RETENCIÓN DE ORO
create table if not exists public.market_reports (
  id bigint generated always as identity primary key,
  at timestamptz not null default now(),
  listing_id bigint not null,
  reporter uuid not null,
  reason text,
  unique (listing_id, reporter)
);
alter table public.market_reports enable row level security;
revoke all on public.market_reports from anon, authenticated;

create table if not exists public.market_pending (
  id bigint generated always as identity primary key,
  user_id uuid not null references auth.users(id) on delete cascade,
  gold bigint not null,
  release_at timestamptz not null,
  listing_id bigint
);
create index if not exists market_pending_user_idx on public.market_pending (user_id, release_at);
alter table public.market_pending enable row level security;
revoke all on public.market_pending from anon, authenticated;

-- Pasa al monedero el oro cuyo plazo ya terminó.
create or replace function public.market_flush(u uuid) returns void language plpgsql security definer set search_path = public as $$
declare g bigint;
begin
  select coalesce(sum(gold), 0) into g from public.market_pending where user_id = u and release_at <= now();
  if g > 0 then
    delete from public.market_pending where user_id = u and release_at <= now();
    insert into public.market_wallet (user_id, gold) values (u, g)
      on conflict (user_id) do update set gold = public.market_wallet.gold + excluded.gold;
  end if;
end $$;

-- Lo que puedes cobrar ya, lo que está retenido y cuándo se libera lo siguiente.
create or replace function public.market_wallet_info() returns table (ready bigint, waiting bigint, next_at timestamptz)
language plpgsql security definer set search_path = public as $$
declare me uuid := auth.uid();
begin
  if me is null then raise exception 'Entra con tu cuenta'; end if;
  perform public.market_flush(me);
  return query select coalesce((select w.gold from public.market_wallet w where w.user_id = me), 0)::bigint,
    coalesce((select sum(p.gold) from public.market_pending p where p.user_id = me), 0)::bigint,
    (select min(p.release_at) from public.market_pending p where p.user_id = me);
end $$;

create table if not exists public.market_intentos (
  id bigint generated always as identity primary key,
  at timestamptz not null default now(),
  user_id uuid not null,
  motivo text not null,
  detalle jsonb,
  grave boolean not null default true   -- false = puede ser una lista desfasada (objeto que no está en market_keys): no cuenta para el bloqueo automático
);
create index if not exists market_intentos_user_idx on public.market_intentos (user_id, at desc);
alter table public.market_intentos enable row level security;
revoke all on public.market_intentos from anon, authenticated;

-- Apunta un intento imposible y bloquea la cuenta si ya van 5 graves en 24 h (salvo desarrolladores).
create or replace function public.market_intento(u uuid, p_motivo text, p_detalle jsonb, p_grave boolean) returns void language plpgsql security definer set search_path = public as $$
declare n int;
begin
  insert into public.market_intentos (user_id, motivo, detalle, grave) values (u, p_motivo, p_detalle, p_grave);
  insert into public.market_log (user_id, action, detail) values (u, 'intento', jsonb_build_object('motivo', p_motivo, 'grave', p_grave));
  if p_grave then
    select count(*) into n from public.market_intentos where user_id = u and grave and at > now() - interval '24 hours';
    if n >= 5 and not exists (select 1 from public.staff s where s.user_id = u) then
      update public.profiles set banned = true, ban_motivo = 'auto: ' || n || ' intentos imposibles en el mercado' where user_id = u and not banned;
    end if;
  end if;
end $$;

-- Mercado abierto para ti: etapa 30 superada, cuenta no bloqueada y (si es nueva) 24 h de antigüedad.
create or replace function public.market_puede(u uuid) returns text language plpgsql stable security definer set search_path = public as $$
declare p public.profiles;
begin
  select * into p from public.profiles where user_id = u;
  if not found then return 'Necesitas un apodo (pestaña Amigos)'; end if;
  if p.banned then return 'Tu cuenta está bloqueada'; end if;
  if coalesce(p.best, 0) < 30 then return 'El mercado se abre al superar al jefe de la etapa 30'; end if;
  if not p.exento and p.created_at > now() - interval '24 hours' then return 'Tu cuenta es nueva: el mercado se abre 24 horas después de crearla'; end if;
  return null;
end $$;

-- 5) PONER A LA VENTA (con comprobaciones)
-- Ahora devuelve jsonb ({id} si va bien, {error} si el objeto es imposible) para poder apuntar el intento: un raise exception desharía el apunte.
drop function if exists public.market_list(text, text, int, jsonb, bigint, uuid);
create or replace function public.market_list(p_kind text, p_key text, p_qty int, p_payload jsonb, p_price bigint, p_dest uuid)
returns jsonb language plpgsql security definer set search_path = public as $$
declare me uuid := auth.uid(); nick text; n int; nid bigint; why text; k public.market_keys; lv int; ns int;
begin
  if me is null then raise exception 'Entra con tu cuenta'; end if;
  why := public.market_puede(me);
  if why is not null then raise exception '%', why; end if;
  select p.nick into nick from public.profiles p where p.user_id = me;
  select * into k from public.market_keys where kind = p_kind and key = p_key;
  if not found then perform public.market_intento(me, 'objeto que no existe', jsonb_build_object('kind', p_kind, 'key', p_key), false); return jsonb_build_object('error', 'Ese objeto no se puede vender (si es nuevo, recarga el juego)'); end if;
  if p_kind = 'eq' then
    if p_qty <> 1 or p_payload is null or jsonb_typeof(p_payload) <> 'object' or p_payload->>'t' is distinct from p_key then perform public.market_intento(me, 'pieza mal formada', jsonb_build_object('key', p_key, 'payload', p_payload), true); return jsonb_build_object('error', 'Pieza no válida'); end if;
    begin lv := round((p_payload->>'l')::numeric)::int; exception when others then lv := -1; end;
    if lv < k.lmin or lv > k.lmax then perform public.market_intento(me, 'nivel imposible', jsonb_build_object('key', p_key, 'payload', p_payload), true); return jsonb_build_object('error', 'Pieza no válida (nivel imposible)'); end if;
    if jsonb_typeof(p_payload->'s') <> 'array' then perform public.market_intento(me, 'pieza mal formada', jsonb_build_object('key', p_key, 'payload', p_payload), true); return jsonb_build_object('error', 'Pieza no válida'); end if;
    ns := jsonb_array_length(p_payload->'s');
    if ns > k.nst then perform public.market_intento(me, 'demasiadas estadísticas', jsonb_build_object('key', p_key, 'payload', p_payload), true); return jsonb_build_object('error', 'Pieza no válida (demasiadas estadísticas)'); end if;
  elsif p_kind = 'gem' then
    if p_qty <> 1 or p_payload is null or p_payload->>'m' is distinct from p_key then perform public.market_intento(me, 'gema mal formada', jsonb_build_object('key', p_key, 'payload', p_payload), true); return jsonb_build_object('error', 'Gema no válida'); end if;
  end if;
  if p_dest is not null then
    if p_dest = me then raise exception 'No puedes dirigirlo a ti mismo'; end if;
    if not exists (select 1 from public.friends f where f.status = 'ok' and ((f.a = me and f.b = p_dest) or (f.a = p_dest and f.b = me))) then
      raise exception 'Solo puedes dirigirlo a un amigo'; end if;
  end if;
  select count(*) into n from public.market_listings where seller = me and status = 'active';
  if n >= 10 then raise exception 'Ya tienes 10 anuncios activos: retira o espera a que se vendan'; end if;
  select count(*) into n from public.market_listings where seller = me and created_at > now() - interval '24 hours';
  if n >= 10 then raise exception 'Has llegado al tope de 10 anuncios al día'; end if;
  if p_kind = 'eq' and k.rar >= 4 then
    select count(*) into n from public.market_listings l join public.market_keys mk on mk.kind = l.kind and mk.key = l.key
      where l.seller = me and l.kind = 'eq' and mk.rar >= 4 and l.created_at > now() - interval '24 hours';
    if n >= 1 then raise exception 'Solo puedes poner a la venta 1 pieza legendaria al día'; end if;
  end if;
  insert into public.market_listings (seller, seller_nick, kind, key, qty, payload, price, dest)
    values (me, nick, p_kind, p_key, p_qty, p_payload, p_price, p_dest) returning id into nid;
  insert into public.market_log (user_id, action, listing_id, detail) values (me, 'list', nid, jsonb_build_object('kind', p_kind, 'key', p_key, 'qty', p_qty, 'price', p_price, 'dest', p_dest));
  return jsonb_build_object('id', nid);
end $$;

-- 6) COMPRAR (con bloqueo, espera de cuenta nueva y retención del oro del vendedor)
create or replace function public.market_buy(p_id bigint)
returns table (kind text, key text, qty int, payload jsonb, price bigint) language plpgsql security definer set search_path = public as $$
declare me uuid := auth.uid(); l public.market_listings; nick text; why text; cobra bigint; sp public.profiles; hold interval;
begin
  if me is null then raise exception 'Entra con tu cuenta'; end if;
  why := public.market_puede(me);
  if why is not null then raise exception '%', why; end if;
  select * into l from public.market_listings where id = p_id for update;
  if not found or l.status <> 'active' then raise exception 'Ya no está disponible'; end if;
  if l.seller = me then raise exception 'Es tu propio anuncio'; end if;
  if l.dest is not null and l.dest <> me then raise exception 'Ya no está disponible'; end if;
  select p.nick into nick from public.profiles p where p.user_id = me;
  update public.market_listings set status = 'sold', buyer = me, buyer_nick = nick, sold_at = now() where id = p_id;
  cobra := (l.price * 90) / 100;
  if cobra > 0 then
    select * into sp from public.profiles where user_id = l.seller;
    hold := case when sp.exento then interval '0' when sp.created_at > now() - interval '7 days' then interval '24 hours' else interval '6 hours' end;
    if hold = interval '0' then
      insert into public.market_wallet (user_id, gold) values (l.seller, cobra)
        on conflict (user_id) do update set gold = public.market_wallet.gold + excluded.gold;
    else
      insert into public.market_pending (user_id, gold, release_at, listing_id) values (l.seller, cobra, now() + hold, p_id);
    end if;
  end if;
  insert into public.market_log (user_id, action, listing_id, detail) values (me, 'buy', p_id, jsonb_build_object('seller', l.seller, 'price', l.price, 'cobra', cobra));
  return query select l.kind, l.key, l.qty, l.payload, l.price;
end $$;

-- 7) COBRAR (primero libera lo que ya cumplió su plazo)
create or replace function public.market_collect() returns bigint language plpgsql security definer set search_path = public as $$
declare me uuid := auth.uid(); g bigint;
begin
  if me is null then raise exception 'Entra con tu cuenta'; end if;
  if public.es_baneado(me) then raise exception 'Tu cuenta está bloqueada'; end if;
  perform public.market_flush(me);
  select gold into g from public.market_wallet where user_id = me for update;
  if coalesce(g, 0) <= 0 then return 0; end if;
  update public.market_wallet set gold = 0 where user_id = me;
  insert into public.market_log (user_id, action, detail) values (me, 'collect', jsonb_build_object('gold', g));
  return g;
end $$;

-- 8) REPORTAR un anuncio
create or replace function public.market_report(p_id bigint, p_reason text) returns void language plpgsql security definer set search_path = public as $$
declare me uuid := auth.uid(); l public.market_listings;
begin
  if me is null then raise exception 'Entra con tu cuenta'; end if;
  select * into l from public.market_listings where id = p_id;
  if not found or l.seller = me then raise exception 'No se puede reportar'; end if;
  insert into public.market_reports (listing_id, reporter, reason) values (p_id, me, left(coalesce(p_reason, ''), 200)) on conflict do nothing;
  insert into public.market_log (user_id, action, listing_id, detail) values (me, 'report', p_id, jsonb_build_object('seller', l.seller));
end $$;

revoke all on function public.market_intento(uuid, text, jsonb, boolean) from public, anon, authenticated;
revoke all on function public.market_flush(uuid), public.market_wallet_info(), public.market_puede(uuid), public.es_baneado(uuid), public.market_report(bigint, text) from public, anon;
grant execute on function public.market_wallet_info(), public.market_report(bigint, text) to authenticated;
grant execute on function public.es_baneado(uuid) to authenticated;
revoke all on function public.market_list(text, text, int, jsonb, bigint, uuid), public.market_buy(bigint), public.market_cancel(bigint), public.market_collect() from public, anon;
grant execute on function public.market_list(text, text, int, jsonb, bigint, uuid), public.market_buy(bigint), public.market_cancel(bigint), public.market_collect() to authenticated;

-- CONSULTAS PARA VIGILAR (pégalas sueltas cuando quieras mirar):
--   Anuncios más reportados:  select listing_id, count(*) n from public.market_reports group by 1 order by n desc limit 20;
--   Quién vende más hoy:      select user_id, count(*) from public.market_log where action = 'list' and at > now() - interval '24 hours' group by 1 order by 2 desc limit 20;
--   Quién cobra más hoy:      select user_id, sum((detail->>'gold')::bigint) from public.market_log where action = 'collect' and at > now() - interval '24 hours' group by 1 order by 2 desc limit 20;
--   Oro retenido pendiente:   select user_id, sum(gold), min(release_at) from public.market_pending group by 1 order by 2 desc;
--   Bloquear a alguien:       update public.profiles set banned = true where nick = 'Apodo';
--   Quitar el bloqueo:        update public.profiles set banned = false where nick = 'Apodo';
--   Anular oro retenido de un tramposo:  delete from public.market_pending where user_id = (select user_id from public.profiles where nick = 'Apodo');
