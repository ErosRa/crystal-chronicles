-- MERCADO ENTRE JUGADORES (2026-12-04). Pegar ENTERO en Supabase > SQL Editor > Create a new snippet > Run.
-- Necesita `profiles` y `friends` (supabase_amigos.sql). Se puede ejecutar más de una vez sin romper nada.
-- Diseño en docs/mercado.md. Los jugadores NO escriben en estas tablas: todo pasa por las funciones de abajo (en una sola operación,
-- así nadie puede comprar lo mismo dos veces). Comisión: 10 % de cada venta (sale del juego). El mercado se abre al superar al jefe de la etapa 30 (`profiles.best` >= 30).

-- Etapa más alta superada de cada jugador (la sube el juego sola); el mercado la usa para abrirse.
alter table public.profiles add column if not exists best int not null default 0;

create table if not exists public.market_listings (
  id bigint generated always as identity primary key,
  seller uuid not null references auth.users(id) on delete cascade,
  seller_nick text not null,
  kind text not null check (kind in ('item','mat','eq','gem')),   -- objeto, material, equipo, gema
  key text not null check (char_length(key) between 1 and 60),    -- id del objeto/material, plantilla de la pieza o magia de la gema
  qty int not null check (qty between 1 and 9999),
  payload jsonb,                                                   -- equipo: {t,l,s}; gema: {m}
  price bigint not null check (price between 0 and 999999999999),  -- precio TOTAL en oro (0 solo para regalos a un amigo)
  dest uuid references auth.users(id) on delete cascade,           -- si no es null, solo lo puede comprar/recoger esa persona (venta privada o regalo)
  status text not null default 'active' check (status in ('active','sold','cancelled')),
  buyer uuid references auth.users(id) on delete set null,
  buyer_nick text,
  created_at timestamptz not null default now(),
  sold_at timestamptz,
  check (price > 0 or dest is not null)
);
create index if not exists market_active_idx on public.market_listings (status, id desc);
create index if not exists market_seller_idx on public.market_listings (seller, id desc);

create table if not exists public.market_wallet (
  user_id uuid primary key references auth.users(id) on delete cascade,
  gold bigint not null default 0
);

create table if not exists public.market_log (
  id bigint generated always as identity primary key,
  at timestamptz not null default now(),
  user_id uuid,
  action text not null,
  listing_id bigint,
  detail jsonb
);

alter table public.market_listings enable row level security;
alter table public.market_wallet enable row level security;
alter table public.market_log enable row level security;
revoke all on public.market_listings, public.market_wallet, public.market_log from anon, authenticated;
grant select on public.market_listings, public.market_wallet to authenticated;

drop policy if exists "mercado: ver anuncios" on public.market_listings;
drop policy if exists "mercado: ver mi oro" on public.market_wallet;
create policy "mercado: ver anuncios" on public.market_listings for select to authenticated
  using ((status = 'active' and (dest is null or dest = auth.uid())) or seller = auth.uid() or buyer = auth.uid());
create policy "mercado: ver mi oro" on public.market_wallet for select to authenticated using (user_id = auth.uid());
-- market_log: sin reglas = nadie la lee desde el juego; solo tú desde el panel.

-- PONER A LA VENTA. El juego quita el objeto de la partida ANTES de llamar; si esta función falla, se lo devuelve.
create or replace function public.market_list(p_kind text, p_key text, p_qty int, p_payload jsonb, p_price bigint, p_dest uuid)
returns bigint language plpgsql security definer set search_path = public as $$
declare me uuid := auth.uid(); nick text; bst int; n int; nid bigint;
begin
  if me is null then raise exception 'Entra con tu cuenta'; end if;
  select p.nick, p.best into nick, bst from public.profiles p where p.user_id = me;
  if nick is null then raise exception 'Necesitas un apodo (pestaña Amigos)'; end if;
  if coalesce(bst, 0) < 30 then raise exception 'El mercado se abre al superar al jefe de la etapa 30'; end if;
  if p_dest is not null then
    if p_dest = me then raise exception 'No puedes dirigirlo a ti mismo'; end if;
    if not exists (select 1 from public.friends f where f.status = 'ok' and ((f.a = me and f.b = p_dest) or (f.a = p_dest and f.b = me))) then
      raise exception 'Solo puedes dirigirlo a un amigo'; end if;
  end if;
  select count(*) into n from public.market_listings where seller = me and status = 'active';
  if n >= 40 then raise exception 'Ya tienes 40 anuncios activos'; end if;
  insert into public.market_listings (seller, seller_nick, kind, key, qty, payload, price, dest)
    values (me, nick, p_kind, p_key, p_qty, p_payload, p_price, p_dest) returning id into nid;
  insert into public.market_log (user_id, action, listing_id, detail) values (me, 'list', nid, jsonb_build_object('kind', p_kind, 'key', p_key, 'qty', p_qty, 'price', p_price, 'dest', p_dest));
  return nid;
end $$;

-- COMPRAR. Marca el anuncio como vendido y apunta el oro (menos el 10 %) al vendedor. Devuelve lo comprado.
-- El juego comprueba que tengas el oro antes de llamar y te lo descuenta después.
create or replace function public.market_buy(p_id bigint)
returns table (kind text, key text, qty int, payload jsonb, price bigint) language plpgsql security definer set search_path = public as $$
declare me uuid := auth.uid(); l public.market_listings; nick text; bst int; cobra bigint;
begin
  if me is null then raise exception 'Entra con tu cuenta'; end if;
  select * into l from public.market_listings where id = p_id for update;
  if not found or l.status <> 'active' then raise exception 'Ya no está disponible'; end if;
  if l.seller = me then raise exception 'Es tu propio anuncio'; end if;
  if l.dest is not null and l.dest <> me then raise exception 'Ya no está disponible'; end if;
  select p.nick, p.best into nick, bst from public.profiles p where p.user_id = me;
  if coalesce(bst, 0) < 30 then raise exception 'El mercado se abre al superar al jefe de la etapa 30'; end if;
  update public.market_listings set status = 'sold', buyer = me, buyer_nick = nick, sold_at = now() where id = p_id;
  cobra := (l.price * 90) / 100;
  if cobra > 0 then
    insert into public.market_wallet (user_id, gold) values (l.seller, cobra)
      on conflict (user_id) do update set gold = public.market_wallet.gold + excluded.gold;
  end if;
  insert into public.market_log (user_id, action, listing_id, detail) values (me, 'buy', p_id, jsonb_build_object('seller', l.seller, 'price', l.price, 'cobra', cobra));
  return query select l.kind, l.key, l.qty, l.payload, l.price;
end $$;

-- RETIRAR un anuncio propio que sigue activo. Devuelve el objeto para ponerlo otra vez en la partida.
create or replace function public.market_cancel(p_id bigint)
returns table (kind text, key text, qty int, payload jsonb) language plpgsql security definer set search_path = public as $$
declare me uuid := auth.uid(); l public.market_listings;
begin
  if me is null then raise exception 'Entra con tu cuenta'; end if;
  select * into l from public.market_listings where id = p_id for update;
  if not found or l.seller <> me or l.status <> 'active' then raise exception 'Ya no se puede retirar'; end if;
  update public.market_listings set status = 'cancelled' where id = p_id;
  insert into public.market_log (user_id, action, listing_id, detail) values (me, 'cancel', p_id, null);
  return query select l.kind, l.key, l.qty, l.payload;
end $$;

-- COBRAR todo el oro de tus ventas.
create or replace function public.market_collect() returns bigint language plpgsql security definer set search_path = public as $$
declare me uuid := auth.uid(); g bigint;
begin
  if me is null then raise exception 'Entra con tu cuenta'; end if;
  select gold into g from public.market_wallet where user_id = me for update;
  if coalesce(g, 0) <= 0 then return 0; end if;
  update public.market_wallet set gold = 0 where user_id = me;
  insert into public.market_log (user_id, action, detail) values (me, 'collect', jsonb_build_object('gold', g));
  return g;
end $$;

revoke all on function public.market_list(text, text, int, jsonb, bigint, uuid), public.market_buy(bigint), public.market_cancel(bigint), public.market_collect() from public, anon;
grant execute on function public.market_list(text, text, int, jsonb, bigint, uuid), public.market_buy(bigint), public.market_cancel(bigint), public.market_collect() to authenticated;

-- Limpieza opcional de anuncios viejos ya vendidos o retirados:
--   delete from public.market_listings where status <> 'active' and created_at < now() - interval '30 days';
