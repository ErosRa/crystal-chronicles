-- INFORME PARA REVISAR TRAMPAS (2026-12-04). Pegar ENTERO en Supabase > SQL Editor > Create a new snippet > Run. Se puede ejecutar más de una vez.
-- Necesita supabase_antitrampas.sql y supabase_ranking.sql (tabla ranking_recortes). Crea la vista `v_informe`: UNA fila con UNA celda («informe») que junta todo lo sospechoso de los últimos días.
-- Uso: Table Editor > v_informe > clic en la celda > copiar > pegárselo a Claude y pedirle «revisa el informe». Los jugadores no pueden verla.

create or replace view public.v_informe as
select jsonb_pretty(jsonb_build_object(
  'generado', now(),
  'cuentas', (select jsonb_build_object('total', count(*), 'nuevas_7d', count(*) filter (where created_at > now() - interval '7 days' and not exento), 'bloqueadas', count(*) filter (where banned)) from public.profiles),
  'cuentas_nuevas_con_etapa_alta', (select coalesce(jsonb_agg(jsonb_build_object('jugador', nick, 'creada', created_at, 'mejor_etapa', best, 'etapa', stage, 'bloqueado', banned) order by best desc), '[]'::jsonb)
      from public.profiles where not exento and created_at > now() - interval '7 days' and best >= 20),
  'actividad_24h', (select coalesce(jsonb_agg(x order by (x->>'anuncios')::int desc), '[]'::jsonb) from (
      select jsonb_build_object('jugador', p.nick, 'bloqueado', p.banned, 'exento', p.exento,
             'anuncios', count(*) filter (where g.action = 'list'), 'compras', count(*) filter (where g.action = 'buy'),
             'oro_cobrado', coalesce(sum((g.detail->>'gold')::bigint) filter (where g.action = 'collect'), 0)) x
      from public.market_log g join public.profiles p on p.user_id = g.user_id
      where g.at > now() - interval '24 hours' and g.action in ('list', 'buy', 'collect') group by p.nick, p.banned, p.exento limit 25) t),
  'parejas_que_comercian_mucho_7d', (select coalesce(jsonb_agg(jsonb_build_object('vendedor', seller_nick, 'comprador', buyer_nick, 'ventas', n, 'oro_total', oro) order by n desc), '[]'::jsonb) from (
      select seller_nick, buyer_nick, count(*) n, sum(price) oro from public.market_listings
      where status = 'sold' and sold_at > now() - interval '7 days' group by seller_nick, buyer_nick having count(*) >= 3 order by count(*) desc limit 20) t),
  'ventas_de_mayor_precio_7d', (select coalesce(jsonb_agg(jsonb_build_object('vendedor', seller_nick, 'comprador', buyer_nick, 'tipo', kind, 'objeto', key, 'cantidad', qty, 'precio', price, 'cuando', sold_at) order by price desc), '[]'::jsonb) from (
      select * from public.market_listings where status = 'sold' and price > 0 and sold_at > now() - interval '7 days' order by price desc limit 15) t),
  'regalos_o_ventas_privadas_7d', (select coalesce(jsonb_agg(jsonb_build_object('de', seller_nick, 'para', buyer_nick, 'regalos', n, 'oro_total', oro) order by n desc), '[]'::jsonb) from (
      select seller_nick, buyer_nick, count(*) n, sum(price) oro from public.market_listings
      where status = 'sold' and dest is not null and sold_at > now() - interval '7 days' group by seller_nick, buyer_nick order by count(*) desc limit 15) t),
  'anuncios_reportados', (select coalesce(jsonb_agg(jsonb_build_object('anuncio', l.id, 'vendedor', l.seller_nick, 'objeto', l.key, 'precio', l.price, 'estado', l.status, 'reportes', n) order by n desc), '[]'::jsonb) from (
      select listing_id, count(*) n from public.market_reports group by listing_id order by count(*) desc limit 15) r join public.market_listings l on l.id = r.listing_id),
  'intentos_imposibles_7d', (select coalesce(jsonb_agg(jsonb_build_object('jugador', p.nick, 'bloqueado', p.banned, 'ban_motivo', p.ban_motivo, 'intentos', n, 'graves', graves, 'ultimo', ult) order by n desc), '[]'::jsonb) from (
      select user_id, count(*) n, count(*) filter (where grave) graves, max(at) ult from public.market_intentos where at > now() - interval '7 days' group by user_id order by count(*) desc limit 20) i join public.profiles p on p.user_id = i.user_id),
  'oro_retenido', (select coalesce(jsonb_agg(jsonb_build_object('jugador', p.nick, 'oro', oro, 'proximo_pago', prox) order by oro desc), '[]'::jsonb) from (
      select user_id, sum(gold) oro, min(release_at) prox from public.market_pending group by user_id order by sum(gold) desc limit 15) m join public.profiles p on p.user_id = m.user_id),
  'subidas_demasiado_rapidas_7d (el servidor recortó la etapa o el poder que enviaron)', (select coalesce(jsonb_agg(jsonb_build_object('jugador', p.nick, 'bloqueado', p.banned, 'exento', p.exento, 'cuenta_creada', p.created_at, 'recortes_etapa', et, 'recortes_poder', po, 'mayor_salto_pedido_etapa', me, 'mayor_salto_pedido_poder', mp, 'ultimo', ult) order by et + po desc), '[]'::jsonb) from (
      select user_id, count(*) filter (where tipo = 'etapa') et, count(*) filter (where tipo = 'poder') po,
             max(pedido - anterior) filter (where tipo = 'etapa') me, max(pedido - anterior) filter (where tipo = 'poder') mp, max(at) ult
      from public.ranking_recortes where at > now() - interval '7 days' group by user_id order by count(*) desc limit 20) r join public.profiles p on p.user_id = r.user_id),
  'bloqueados_ahora', (select coalesce(jsonb_agg(jsonb_build_object('jugador', nick, 'motivo', ban_motivo)), '[]'::jsonb) from public.profiles where banned)
)) as informe;

revoke all on public.v_informe from anon, authenticated;
