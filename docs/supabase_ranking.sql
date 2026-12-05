-- RANKING (2026-12-04, pendiente nº 27). Pegar ENTERO en Supabase > SQL Editor > Create a new snippet > Run. Se puede ejecutar más de una vez.
-- Necesita supabase_antitrampas.sql y supabase_social.sql. Ejecútalo SIEMPRE DESPUÉS de antitrampas (redefine `profiles_guard`).
-- Dos rankings: etapa más alta (`best`) y poder del equipo (`power`). Salen todos los jugadores con apodo, salvo bloqueados, ocultos (interruptor en el juego) y cuentas nuevas de menos de 24 h (las exentas, siempre).
-- Cualquiera que salga en el ranking deja que los demás vean su equipo y mascotas (decisión del usuario); quien se oculta vuelve a ser visible solo para sus amigos.

alter table public.profiles add column if not exists power bigint not null default 0;
alter table public.profiles add column if not exists best_at timestamptz;
alter table public.profiles add column if not exists power_at timestamptz;
alter table public.profiles add column if not exists best_ref int;
alter table public.profiles add column if not exists power_ref bigint;
alter table public.profiles add column if not exists oculto boolean not null default false;

-- TOPE DE SUBIDA (versión 2). Cada hora se fija un PUNTO DE REFERENCIA (el valor que tenías; best_at/power_at = cuándo). En esa hora el valor no puede pasar de:
--   etapa: referencia + 10 + 15 por cada hora transcurrida.   poder: referencia × (1,3 + 0,2 por hora, máx. 3,3) + 20.
-- Lo que pasa del tope se RECORTA (no se rechaza ni se bloquea a nadie): el valor va alcanzando al real en las siguientes subidas. Bajar siempre se permite.
-- (Versión 1, descartada el mismo día: cada subida sumaba +5 y reiniciaba el contador, así que muchas subidas seguidas se saltaban el tope; y +6 por hora era poco para las primeras etapas.)
-- La PRIMERA vez (valor anterior 0) se acepta tal cual, para no castigar a quien ya traía su partida; las cuentas nuevas con valores altos salen en el informe y no aparecen en el ranking hasta pasadas 24 h.
-- Corregir a mano un valor recortado: Table Editor > profiles > editar `best` o `power` (desde el panel no se aplica el tope).
-- Cada vez que se recorta una subida se apunta aquí (vista v_recortes y sección del informe v_informe): sirve para ver quién sube demasiado deprisa.
create table if not exists public.ranking_recortes (
  id bigint generated always as identity primary key,
  at timestamptz not null default now(),
  user_id uuid not null,
  tipo text not null check (tipo in ('etapa','poder')),
  anterior bigint, pedido bigint, aceptado bigint
);
create index if not exists ranking_recortes_user_idx on public.ranking_recortes (user_id, at desc);
alter table public.ranking_recortes enable row level security;
revoke all on public.ranking_recortes from anon, authenticated;

create or replace function public.profiles_guard() returns trigger language plpgsql security definer set search_path = public as $$
declare h numeric; pid bigint;
begin
  if auth.uid() is not null then
    if tg_op = 'INSERT' then
      new.exento := false; new.banned := false; new.created_at := now(); new.ban_motivo := null; new.best := 0; new.power := 0;
      new.best_at := now(); new.power_at := now(); new.best_ref := 0; new.power_ref := 0;
    else
      new.exento := old.exento; new.banned := old.banned; new.created_at := old.created_at; new.ban_motivo := old.ban_motivo;
      new.best_at := old.best_at; new.power_at := old.power_at; new.best_ref := old.best_ref; new.power_ref := old.power_ref;
      -- etapa
      if old.best_at is null or old.best_ref is null or now() - old.best_at >= interval '1 hour' then
        new.best_ref := old.best; new.best_at := now();
      end if;
      if new.best > old.best and old.best > 0 then
        h := extract(epoch from now() - new.best_at) / 3600;
        pid := new.best;
        new.best := least(new.best, new.best_ref + 10 + floor(h * 15)::int);
        if new.best < old.best then new.best := old.best; end if;
        if new.best < pid then insert into public.ranking_recortes (user_id, tipo, anterior, pedido, aceptado) values (old.user_id, 'etapa', old.best, pid, new.best); end if;
      end if;
      -- poder
      if old.power_at is null or old.power_ref is null or now() - old.power_at >= interval '1 hour' then
        new.power_ref := old.power; new.power_at := now();
      end if;
      if new.power > old.power and old.power > 0 then
        h := least(extract(epoch from now() - new.power_at) / 3600, 10);
        pid := new.power;
        new.power := least(new.power, ceil(new.power_ref * (1.3 + 0.2 * h))::bigint + 20);
        if new.power < old.power then new.power := old.power; end if;
        if new.power < pid then insert into public.ranking_recortes (user_id, tipo, anterior, pedido, aceptado) values (old.user_id, 'poder', old.power, pid, new.power); end if;
      end if;
    end if;
  end if;
  return new;
end $$;

-- ¿Sale este jugador en el ranking?
create or replace function public.ranking_visible(p public.profiles) returns boolean language sql stable as $$
  select not p.banned and not p.oculto and (p.exento or p.created_at < now() - interval '24 hours')
$$;

-- TOP 50 (o solo tú y tus amigos). p_kind: 'best' o 'pow'.
create or replace function public.ranking_top(p_kind text, p_amigos boolean default false)
returns table (pos bigint, user_id uuid, nick text, valor bigint) language plpgsql stable security definer set search_path = public as $$
declare me uuid := auth.uid();
begin
  if me is null then raise exception 'Entra con tu cuenta'; end if;
  return query
  select t.pos, t.user_id, t.nick, t.valor from (
    select row_number() over (order by (case when p_kind = 'pow' then p.power else p.best end) desc, p.created_at asc) as pos, p.user_id, p.nick,
           (case when p_kind = 'pow' then p.power else p.best end)::bigint as valor
    from public.profiles p
    where public.ranking_visible(p) and (case when p_kind = 'pow' then p.power else p.best end) > 0
      and (not p_amigos or p.user_id = me or exists (select 1 from public.friends f where f.status = 'ok' and ((f.a = me and f.b = p.user_id) or (f.b = me and f.a = p.user_id))))
  ) t order by t.pos limit 50;
end $$;

-- TU posición y cuántos hay (pos nulo si estás oculto, bloqueado o en tus primeras 24 h).
create or replace function public.ranking_mi(p_kind text)
returns table (pos bigint, total bigint, valor bigint, oculto boolean) language plpgsql stable security definer set search_path = public as $$
declare me uuid := auth.uid(); v bigint; vis boolean; oc boolean;
begin
  if me is null then raise exception 'Entra con tu cuenta'; end if;
  select (case when p_kind = 'pow' then p.power else p.best end), public.ranking_visible(p), p.oculto into v, vis, oc from public.profiles p where p.user_id = me;
  return query select
    case when vis and coalesce(v, 0) > 0 then 1 + (select count(*) from public.profiles q where public.ranking_visible(q)
      and ((case when p_kind = 'pow' then q.power else q.best end) > v or ((case when p_kind = 'pow' then q.power else q.best end) = v and q.created_at < (select created_at from public.profiles where user_id = me)))) else null end,
    (select count(*) from public.profiles q where public.ranking_visible(q) and (case when p_kind = 'pow' then q.power else q.best end) > 0),
    coalesce(v, 0)::bigint, coalesce(oc, false);
end $$;

revoke all on function public.ranking_top(text, boolean), public.ranking_mi(text) from public, anon;
grant execute on function public.ranking_top(text, boolean), public.ranking_mi(text) to authenticated;
revoke all on function public.ranking_visible(public.profiles) from public, anon;
grant execute on function public.ranking_visible(public.profiles) to authenticated;

-- PERFIL (equipo y mascotas) visible para cualquiera que salga en el ranking, además de para ti y tus amigos.
drop policy if exists "perfil: ver el mio y el de mis amigos" on public.profile_public;
drop policy if exists "perfil: ver el mio, amigos y ranking" on public.profile_public;
create policy "perfil: ver el mio, amigos y ranking" on public.profile_public for select to authenticated using (
  user_id = auth.uid()
  or exists (select 1 from public.friends f where f.status = 'ok' and ((f.a = auth.uid() and f.b = profile_public.user_id) or (f.b = auth.uid() and f.a = profile_public.user_id)))
  or exists (select 1 from public.profiles p where p.user_id = profile_public.user_id and public.ranking_visible(p)));
