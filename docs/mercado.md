# Mercado entre jugadores (PROPUESTA, 2026-12-04, pedida por el usuario: «es importante que se pueda hacer»)
ESTADO (2026-12-04): PRIMERA VERSIÓN HECHA (nivel 1 de seguridad). Decisiones del usuario: se vende TODO menos cristales y personajes (de momento sin mascotas); comisión 10 %; mercado BLOQUEADO hasta superar al jefe de la etapa 30 (antes: etapa mínima 11 solo para vender; cambiado el 2026-12-04 por el usuario); SIN topes de precio (mercado libre; antes se proponían topes, descartados por el usuario); menú propio «Mercado» con la Mochila dentro de «Vender». Código: `docs/supabase_mercado.sql` + bloque «MERCADO» de `game.js` (funciones `mk*`). Los regalos/ventas a un amigo ya salen del mismo sistema (campo `dest`). Pendiente nº 25 de `docs/pendientes.md`.

## Problema de fondo (explicar con sinceridad al usuario)
El juego corre entero en cada dispositivo: el oro y el inventario son de la partida local y el servidor solo guarda una copia. Un mercado necesita que el servidor sepa qué tiene cada uno. Sin eso un tramposo puede editar su partida, fabricarse objetos u oro y venderlos. NO existe forma de hacerlo 100 % seguro sin guardar oro e inventario en el servidor (reescritura grande). Por eso se propone por NIVELES de seguridad.

## Niveles
1. Consigna con límites (primera versión): el objeto SALE de la partida del vendedor al ponerlo a la venta y vive en el servidor; el comprador paga y lo recibe; el oro de la venta queda «por cobrar» en el servidor hasta que el vendedor lo pulsa. Todo lo hacen funciones del servidor (RPC `security definer`, en una transacción, para que no se pueda comprar dos veces). Límites: precio máximo por tipo, máximo de ventas/compras al día proporcional a la etapa, etapa mínima para vender, comisión que se «quema» (sale del juego, para frenar la inflación), registro de TODO (`market_log`) para ver abusos y poder revertir, y poder borrar anuncios o bloquear cuentas desde el panel. No evita al tramposo que invente un objeto ANTES de ponerlo a la venta, pero limita el daño y lo deja a la vista.
2. Más adelante: «oro del mercado» guardado en el servidor, con depósito limitado por día según la etapa.
3. Lo definitivo (no ahora): inventario completo en el servidor.

## Qué se puede vender, por fases
- A: materiales y objetos (se apilan, lo más fácil).
- B: equipo (piezas únicas): el anuncio guarda sus estadísticas; el servidor comprueba que son posibles (rangos máximos por hueco y nivel) para frenar piezas inventadas.
- C: gemas y, quizá, magias. Mascotas: NUNCA se venden (decisión del usuario, 2026-12-04; antes: «valorar aparte»).
- FUERA (recomendado): cristales de invocación y cartas de personaje, para proteger la progresión y una posible tienda futura.

## Piezas de código y tablas (resumen)
Tablas: `market_listings` (id, seller, tipo, carga jsonb, cantidad, precio, estado, destinatario opcional, fecha), `market_wallet` (oro por cobrar de cada vendedor), `market_log` (todo lo que pasa). Funciones: `market_list`, `market_buy`, `market_cancel`, `market_collect`. Pestaña «Mercado» en el grupo «Social». Mismo sistema de RLS y de filtro de palabras (nombre del anuncio no es libre, así que no hace falta).

## Regalos e intercambios = el mismo sistema
Un «anuncio privado» dirigido a un amigo con precio 0 es un REGALO; con precio es una venta directa; dos anuncios cruzados dan el intercambio. Por eso NO hay que hacer un buzón de regalos aparte: el mercado lo cubre.

## Calidad de vida (QoL) prevista
Tocar un objeto de la Mochila → «Vender» con precio sugerido; «Mis anuncios» con retirar a un toque; «Cobrar todo» a un toque y globito cuando hay oro por cobrar (accionable); filtros por tipo y rareza; confirmación Sí/No al comprar si el precio es alto; compartir un objeto en el chat tocándolo (la tarjeta del chat ya existe).

## Orden de trabajo propuesto
0. Base antitrampas (hecha, SQL ejecutado el 2026-12-05 comprobado): versión y fecha en cada subida, rechazar saltos imposibles.
1. Tablas y funciones del servidor (nivel 1).
2. Pestaña Mercado con materiales y objetos.
3. Equipo con validación de estadísticas.
4. Anuncios privados a amigos (regalo/intercambio).
5. Compartir en el chat.

## Decisiones que necesita del usuario
(a) qué se vende al principio; (b) comisión (propuesta 5-10 %); (c) etapa mínima (decidido: se abre al superar al jefe de la etapa 30, para comprar y vender); (d) cristales y personajes fuera; (e) topes de precio.
