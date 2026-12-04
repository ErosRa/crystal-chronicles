# Tutoriales: lista ordenada (qué sale, cuándo y si es forzado)

> **ESTILO DE TUTORIALES (decisión del usuario, 2026-12-04):** los tutoriales deben llevar POCA LETRA y ser INTERACTIVOS: que el jugador aprenda tocando (iluminar lo que hay que pulsar, capa gris con hueco, cartel corto «👆 Toca aquí») y no leyendo ventanas largas. Máximo una o dos frases por paso. Los de este tipo (invocar, poción, habilidad del compañero, barra de etapas, bucle) le han gustado mucho: son el modelo. Los tutoriales antiguos que son solo texto, cuando se toquen, convertirlos a este estilo. Ver la receta al final de este archivo.

Índice rápido (2026-12-04, pedido del usuario: «esto tendrías que saberlo, no comprobarlo»). El detalle técnico está en `docs/interfaz.md` (secciones «Tutoriales guiados», «ORDEN DE LOS TUTORIALES GUIADOS DEL PRINCIPIO»). Al añadir o cambiar un tutorial, actualizar ESTA lista.

FORZADO = pantalla en gris (`#hfx`), combate parado y solo se puede tocar lo señalado. GUIADO = el botón del menú brilla y sale «👆 Toca aquí», pero se puede ignorar.

## Principio (partida nueva, en este orden)
1. Crítico — en el primer ataque de Kuro; el combate espera al toque. Forzado (el aro espera).
2. Carta del personaje — ventana de 6 pasos (`cardTut`), después del crítico. Ventana normal.
3. Poción — Kuro recibe un golpe; carta → Objeto → Poción → él. FORZADO.
4. Invocar — sin compañero y con 3 cristales; solo se puede ir a Invocar y pulsar «Invocar». FORZADO.
5. Habilidad del compañero — carta del compañero → Habilidades → su habilidad (la 1.ª invocación es siempre Valerius, que ya trae su Ataque final). FORZADO.

## Después de superar la etapa 5 (primer punto de control)
1. Ventana «¡Punto de control!» (`cpTut`): qué es y para qué sirve. Ventana normal (solo se cierra con su botón).
2. Guía Farmeo (`guide("farm")`): brilla Fabricar → Farmeo y sale la ventana «¡Farmeo!». GUIADO (no forzado).
3. Guía de la barra de etapas (`guide("map")`): «deslízala y toca la etapa 1 para viajar». FORZADO (2026-12-04, pedido del usuario): pantalla en gris con hueco solo en la barra y combate parado. El Farmeo (paso 2) se queda solo GUIADO a propósito (el usuario dijo que se ve claro así).
4. Tutorial del BUCLE (`S.tutLp`; se arma al viajar tocando el mapa, 2026-12-04, pedido del usuario): FORZADO. «Repetir etapa» → la tarjeta solo deja «Escoger etapas en el mapa» → tocar las etapas 1, 2 y 3 → «Listo». Queda el bucle 1-2-3 en marcha. Solo se activa en una etapa libre (≤ último punto de control) y fuera de incursiones.
Las guías van en una cola (`S.gq`): si hay otra pendiente delante (p. ej. Habilidades), esperan su turno.

## Resto (por progreso)
- Nv 5 de Kuro: Habilidades → desbloquear Tajo sangrante (nodo → «Desbloquear el camino»). FORZADO. No se fuerza lanzarla con Kuro.
- Primer botín → Mochila (`bag`). GUIADO.
- Primera pieza de Orin → Mochila, equipar y subir de nivel (`eqp`, `tutEq`, `tutUp`). GUIADO.
- Primera mascota → Mascotas (`pet`). GUIADO.
- Etapa 10 superada → Incursiones (`inc`, `tutIncB`). GUIADO.
- Orin (primera charla) → NPCs (`orin`). GUIADO. Llegar al Clan → NPCs con Daren (`daren`). GUIADO.
- Primera esquirla (`esq`), primera gema → Magias (`gem`), primer Acero del Clan (`acero`), Mercado tras el jefe 30 (`mkt`). GUIADOS.
- Veneno (`psnTut`): ventana normal la primera vez que envenenan a alguien.
- Todos se pueden repetir desde Más → Tutorial.

## CÓMO HACER BIEN UN TUTORIAL FORZADO (receta, 2026-12-04)
Sacada de todo lo que costó acertar con la invocación forzada, la habilidad del compañero, el desbloqueo de Kuro, la barra de etapas y el bucle. Detalle del código en `docs/interfaz.md`. Sigue estos pasos y no habrá que ir a tientas:

1. **Una bandera en `S`** para el progreso (`tutHeal`, `tutCs`, `tutSk`, `tutLp`…): valor por defecto en `fresh()`, fusionada en `load()`, y en `load()` darla por hecha (2) a quien ya pasó ese punto, para que las partidas viejas no vean el tutorial.
2. **Una función `xxOn()`** que dice «este tutorial está activo ahora» (como `fgOn`, `lpOn`, `ukOn`). Súmala a `ukOn()`: eso PARA el combate (`tutPause`) y activa la capa gris. Pon en ella TODAS las condiciones de seguridad (que no estés en una incursión, que la etapa se pueda jugar…) para que nunca se quede el juego atascado.
3. **Marcar lo que hay que tocar** con las clases `tuth ht` (borde amarillo parpadeante). `healClear()` las quita todas en cada vuelta de `healTick`, así que el paso (`lpStep` es el modelo) las vuelve a poner en cada vuelta. Un cartel «👇 Toca aquí» con `fHint(elemento, texto)`; si taparía texto, `fHint(el,txt,1)` lo pone debajo.
4. **La capa gris** (`#hfx`, `hfxUpdate`): añade tu elemento a la lista `els`. La capa es SOLO visual (`pointer-events:none`). El bloqueo lo hace el escuchador en fase de captura de `game.js`: corta `pointerdown`/`mousedown`/`click` fuera de lo que esté en la lista. NO bloquear `touchstart` ni usar `preventDefault`: en el móvil se pierde el deslizar con el dedo.
5. **Que se vea solo**: llama a `fScr(elemento, clave)`: la pantalla se desplaza suave hasta centrar el elemento si no se ve (y vuelve a hacerlo si el jugador lo saca de pantalla). Nunca dejes un botón fuera de la vista.
6. **Tarjetas (`.ovl`)**: con una tarjeta abierta la capa gris se apaga (la tarjeta ya oscurece). Dentro de la tarjeta, ilumina SOLO la opción buena con `tuth ht` y esconde (`<div hidden>`) o ignora las demás; ignora los toques fuera de la tarjeta. Cuidado: que no se quede el cartel viejo flotando encima (pasó con «Repetir etapa»).
7. **Solo se fuerza donde se puede completar**: si el paso está en otra pestaña (Batalla, Farmeo…) no se fuerza hasta que el jugador esté en ella (`fgOn` exige `!hdn()`); si no, la pantalla se queda gris sin salida.
8. **El bucle `healTick` no se apaga nunca** (cada 250 ms): los tutoriales de después lo necesitan. Un tutorial acaba cuando su bandera pasa a 2 o cuando se completa la acción (por eso la comprobación de fin va dentro de `healTick`).
9. **Los menús con brillo (`.gd`)** solo se dejan como «hueco» en los tutoriales que sí los usan (invocar, desbloqueo de Kuro), no en los demás.
10. **Probar siempre en móvil**: 420 px de ancho y, si hay algo abajo, una pantalla BAJA (520 px de alto), con toques simulados (`hasTouch`, `Input.dispatchTouchEvent`), no solo clics de ratón: el ratón pasa por huecos donde el dedo no. Probar también el deslizado de la página y de la barra de etapas.
11. **Apuntarlo**: la fila en la lista de arriba (qué sale, cuándo, forzado o guiado) y el detalle en `docs/interfaz.md`.

