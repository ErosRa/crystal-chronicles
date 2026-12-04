# Facciones: los tres reinos (propuesta y decisiones; SIN empezar a programar)

Pendiente nº 20 de `docs/pendientes.md`. Lore en `docs/lore/` (`lugares/reino_musaashi.md`, `dega.md`, `reino_demonios.md`; `pueblos/musaashi.md`, `deganos.md`, `demonios.md`). Propuesto el 2026-12-04.

## Decisiones del usuario (2026-12-04)
- TAMAÑO: «B» = pasiva de reino + emblema + REPUTACIÓN con rangos + TIENDA y EQUIPO del reino + ranking por reino. (La opción C, campañas propias de cada reino y habilidades propias, queda para más adelante; la «guerra de reinos» semanal, para cuando haya más jugadores.)
- CUÁNDO SE ELIGE: el usuario NO quiso ni «tras el jefe 50» ni «al llegar al Clan»: pidió CREAR UNA CAMPAÑA PRINCIPAL que lleve al jugador hasta escoger la facción. FALTA diseñarla (qué etapas cubre, qué NPCs, qué escenas, qué pruebas por reino, dónde acaba y cómo se escoge). Proponérsela antes de programar.
- CAMBIAR DE REINO: sí, CON COSTE (cristales y perder la reputación del reino anterior). Cantidad por decidir.

## Propuesta base (aprobada en tamaño B; detalles por afinar)
- PASIVA de reino, pequeña (≈5-10 %), con estadísticas que ya existen: Musaäshi = crítico y esquiva (Reflejos); Dega = vida, defensa y sanación; Demonios = ataque y daño crítico. Hay que copiarla al simulador y pasar `node tools/equilibrio/comprobar.js`.
- REPUTACIÓN con rangos (se gana con etapas, jefes y misiones del reino); cada rango desbloquea cosas.
- TIENDA y EQUIPO del reino: un NPC por reino vende (oro y materiales) un conjunto propio. Esas piezas NO se pueden vender en el mercado (la facción es identidad); hay que dejarlas fuera de `market_keys` (ver `tools/claves_mercado.js` y CLAUDE.md, «OBJETOS NUEVOS Y MERCADO»).
- EMBLEMA junto al apodo (chat, amigos, ranking): requiere guardar el reino en `profiles` (columna nueva + SQL que pegará el usuario) y respetar los topes antitrampas.
- ONLINE: ranking por reino reutilizando `ranking_top` con un filtro.
- QoL: tarjetas grandes para elegir tocando (con confirmación Sí/No), barra de reputación visible, recompensas listas con brillo, pestaña «Reino» (Social o NPCs) con tienda, rango y ranking a un toque. Iconos nuevos: emoji provisional apuntado en `docs/arte.md`.
- Mantener la dificultad pensada (ver `docs/equilibrio.md`); no romper el equilibrio con las pasivas.

## Pendiente de decidir
Campaña principal (lo más importante), cantidad del coste de cambiar de reino, nombre y contenido de cada rango, qué vende cada tienda, dónde vive la pestaña «Reino».
