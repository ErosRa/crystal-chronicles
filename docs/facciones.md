# Facciones: los tres reinos (propuesta y decisiones; SIN empezar a programar)

Pendiente nº 20 de `docs/pendientes.md`. Lore en `docs/lore/` (`lugares/reino_musaashi.md`, `dega.md`, `reino_demonios.md`; `pueblos/musaashi.md`, `deganos.md`, `demonios.md`). Propuesto el 2026-12-04.

## Decisiones del usuario (2026-12-04)
- TAMAÑO: «B» = pasiva de reino + emblema + REPUTACIÓN con rangos + TIENDA y EQUIPO del reino + ranking por reino. (La opción C, campañas propias de cada reino y habilidades propias, queda para más adelante; la «guerra de reinos» semanal, para cuando haya más jugadores.)
- CUÁNDO SE ELIGE: el usuario NO quiso ni «tras el jefe 50» ni «al llegar al Clan»: pidió CREAR UNA CAMPAÑA PRINCIPAL que lleve al jugador hasta escoger la facción. FALTA diseñarla (qué etapas cubre, qué NPCs, qué escenas, qué pruebas por reino, dónde acaba y cómo se escoge). Proponérsela antes de programar.
- CAMPAÑA FUERA DE LAS ETAPAS (2026-12-04, rechazó meter los 3 reinos en las etapas 31-50: demasiados jefes en 20 etapas y esa parte ya es del Clan Musaäshi): será una MISIÓN ESPECIAL dentro de Batalla, con pestaña propia (NO se llamará «incursión»), que se desbloquea a partir de cierto momento, donde se pasa por las 3 facciones luchando y al terminar se escoge reino. Reutilizaría el motor de las incursiones (`INC`, `curFoe`, enemigos de nivel fijo; ver `docs/equipo.md` «INCURSIONES») pero guardando el avance. Propuesta de diseño en la conversación del 2026-12-04. DECIDIDO el 2026-12-04: nombre provisional «La Senda de los Tres Reinos»; se desbloquea al vencer al jefe de la etapa 30; los tres capítulos (Norte, Sur, Montaña) se hacen en ORDEN LIBRE y el capítulo final se abre al terminar los tres; avance guardado, sin entradas diarias ni límite; poder recomendado en cada capítulo; escenas con diálogo; cada capítulo da una pieza única y reputación inicial; el final termina con la ceremonia de elección de reino. MAPA DE YUGA (pedido del usuario, 2026-12-04): la Senda se elegirá tocando cada reino en un MAPA DE YUGA; el usuario enviará la imagen del mapa (cuando llegue: ver `docs/arte.md` para colocarla y hacer zonas táctiles sobre cada reino; hasta entonces, tres tarjetas provisionales). POR DECIDIR: jefe final (idea: Erik; choca con el plan antiguo de la Serpiente alfa en la etapa 50), cuántos combates por capítulo, jefes de cada reino (ideas: Guardián de las catacumbas, Zarco, un mando de la Sangrienta Degana), qué piezas únicas se dan y el texto de las escenas (leer `docs/lore/indice.md` antes).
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
