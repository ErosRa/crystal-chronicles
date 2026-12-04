-- VIGILANCIA (2026-12-04). Pegar ENTERO en Supabase > SQL Editor > Create a new snippet > Run. Se puede ejecutar más de una vez.
-- Necesita haber ejecutado antes supabase_antitrampas.sql (la versión con market_intentos). Vistas (v_recortes necesita supabase_ranking.sql): v_recortes, v_cuentas, v_actividad_hoy, v_retenido, v_reportes y v_intentos (intentos imposibles rechazados; los graves bloquean la cuenta a los 5 en 24 h). Crea «vistas» (tablas ya preparadas, con apodos) que luego se abren en Table Editor.
-- Los jugadores NO pueden verlas (se les quita el permiso); solo las ves tú desde el panel.
-- Para bloquear a alguien: Table Editor > profiles > casilla `banned` de su fila.

create or replace view public.v_reportes as
select l.id as anuncio, l.seller_nick as vendedor, l.kind as tipo, l.key as objeto, l.qty as cantidad, l.price as precio, l.status as estado,
       count(r.id) as reportes, max(r.at) as ultimo_reporte
from public.market_reports r join public.market_listings l on l.id = r.listing_id
group by l.id, l.seller_nick, l.kind, l.key, l.qty, l.price, l.status
order by count(r.id) desc, max(r.at) desc;

create or replace view public.v_actividad_hoy as
select p.nick as jugador, p.banned as bloqueado, p.exento,
       count(*) filter (where g.action = 'list') as anuncios_24h,
       count(*) filter (where g.action = 'buy') as compras_24h,
       coalesce(sum((g.detail->>'gold')::bigint) filter (where g.action = 'collect'), 0) as oro_cobrado_24h
from public.market_log g join public.profiles p on p.user_id = g.user_id
where g.at > now() - interval '24 hours'
group by p.nick, p.banned, p.exento
order by anuncios_24h desc, oro_cobrado_24h desc;

create or replace view public.v_retenido as
select p.nick as jugador, sum(m.gold) as oro_retenido, min(m.release_at) as proximo_pago, p.banned as bloqueado
from public.market_pending m join public.profiles p on p.user_id = m.user_id
group by p.nick, p.banned
order by sum(m.gold) desc;

create or replace view public.v_cuentas as
select p.nick as jugador, p.banned as bloqueado, p.exento, p.created_at as creada, p.best as mejor_etapa, p.stage as etapa_actual, p.updated_at as ultima_vez, p.ban_motivo
from public.profiles p
order by p.created_at desc;

create or replace view public.v_intentos as
select p.nick as jugador, p.banned as bloqueado, p.ban_motivo, i.at as cuando, i.motivo, i.grave, i.detalle
from public.market_intentos i join public.profiles p on p.user_id = i.user_id
order by i.at desc;

create or replace view public.v_recortes as
select p.nick as jugador, p.banned as bloqueado, r.at as cuando, r.tipo, r.anterior, r.pedido, r.aceptado, r.pedido - r.anterior as salto_pedido
from public.ranking_recortes r join public.profiles p on p.user_id = r.user_id
order by r.at desc;

revoke all on public.v_recortes, public.v_intentos, public.v_reportes, public.v_actividad_hoy, public.v_retenido, public.v_cuentas from anon, authenticated;
