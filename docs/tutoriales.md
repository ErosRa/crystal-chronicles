# Tutoriales: lista ordenada (qué sale, cuándo y si es forzado)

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
