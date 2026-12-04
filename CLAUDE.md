# Sombra de Ángel: Réquiem (antes «Crystal Chronicles Idle»)

Juego idle/RPG por turnos para navegador, en español, pensado para jugarse también en el móvil.
NOMBRE (decisión del usuario, 2026-11-30): «Sombra de Ángel: Réquiem» (Sombra de Ángel es el título de su libro). Se cambió porque «Crystal Chronicles» es parte de *Final Fantasy Crystal Chronicles* (Square Enix) y podía dar problemas de marca. Por dentro se conservan a propósito la clave de guardado `crystal-chronicles` (cambiarla borraría las partidas) y el archivo `dist/Crystal_Chronicles_Idle.html`. El repositorio se renombró a `sombra-de-angel-requiem` el 2026-11-30 (antes `crystal-chronicles`; el enlace viejo de Pages dejó de funcionar). Logo en `src/assets/img/logo_sombra_requiem.webp` (pantalla de inicio, ver `docs/interfaz.md`).
Empezó como un único HTML hecho en el chat de claude.ai (proyecto "Juego") y se separó en archivos el 2026-11-27.

## Cómo hablar con el usuario
- El usuario NO es programador y entiende muy poco de informática. Hablarle siempre en lenguaje sencillo, sin jerga.
- Si hay que usar un término técnico (PR, rama, commit, fusionar, caché, push...), explicarlo en una frase con una comparación cotidiana la primera vez, y ayudarle a ir aprendiendo poco a poco.
- Explicar qué se ha hecho y por qué, y qué tiene que hacer él (si algo), paso a paso. Ante varias opciones, decir cuál recomiendas y qué significa cada una.

## Dónde está el detalle (leer SOLO el que toque la tarea)
Este archivo se lee en cada mensaje: mantenerlo CORTO. El detalle técnico vive en `docs/`:
- `docs/interfaz.md` (incluye MEDIDAS APROBADAS para tarjetas flotantes: usarlas en cualquier tarjeta nueva) – menú de pestañas agrupado, menús bloqueados, tutoriales guiados, pestañas Estadísticas/Partida/Tutorial/Pruebas, iconos de estado.
- `docs/combate.md` – combate por turnos, comandos, habilidades y su árbol, animación de habilidades, bendición de Lyra, velocidad x2, etapas y ataque final de Valerius, capas de efectos.
- `docs/progresion.md` – guardado (`S`), personajes y nombre del protagonista, zonas, NPCs/Daren, puntos de control, viajar, anti-trampa, AFK, invocación, equipo de combate, farmeo, mascotas, niveles, experiencia y dificultad.
- `docs/equipo.md` – estadísticas y piezas únicas, materiales, drops y Taller, inventario por apartados, magias y gemas.
- `docs/orin.md` – Orin el Errante: apariciones, misiones, tienda, secreto.
- `docs/tutoriales.md` – lista ORDENADA de todos los tutoriales (qué sale, cuándo, si es forzado o solo guiado). Consultarla antes de contestar «qué tutorial sale cuándo»; mantenerla al día. Al final trae la RECETA para hacer un tutorial forzado nuevo (leerla antes de crear uno).
- `docs/pendientes.md` – lista de pendientes (solo abrirla cuando toque, ver abajo).
- `docs/equilibrio.md` – simulador (`tools/equilibrio`), objetivos y cambios de equilibrio, pendientes.
- `docs/lore/indice.md` – lore del libro del usuario, YA troceado en carpetas. SOLO si la tarea es de historia, nombres, diálogos, jefes o zonas: leer el índice (corto) y abrir solo el archivo que toque. NO leerlo para tareas de código, equilibrio, interfaz o arte. Repo público: solo resúmenes, nunca capítulos enteros.
- `docs/lore.md` – resumen corto del lore + el texto original de la Selva de los Antiguos (la zona 1 del juego).
- `docs/facciones.md` – facciones (los 3 reinos): decisiones del usuario y lo que falta por diseñar (campaña principal).
- `docs/mercado.md` – propuesta del mercado entre jugadores (sin empezar; decisiones pendientes del usuario).
- `docs/arte.md` – enemigos animados, recortar personajes, colocación y tamaño en la arena, Lyra/Valerius, y cómo le gustan las animaciones al usuario.
REGLA: al añadir o cambiar un sistema, apuntar el detalle en el `docs/*.md` que toque (o crear uno nuevo y listarlo aquí), NO en este archivo. Aquí solo van reglas generales y decisiones del usuario que afecten a todo.

## Reglas y decisiones del usuario que siempre aplican
- MONEDA (2026-11-30): la moneda se llama «oro» (nombre PROVISIONAL, el usuario ya pensará otro) porque «Gil» es de Final Fantasy. Solo cambia el texto visible: por dentro sigue `S.gil` y el id `gil`.
- DIFICULTAD (decisión del usuario, 2026-11-30): el juego está pensado para 3 personajes desde la etapa 11; desde el Clan (31+) debe ser bastante difícil para obligar a farmear y fabricar equipo, que es lo que lo compensa. Ver `docs/equilibrio.md`.
- LAS MAZMORRAS ESTÁN APARCADAS: no proponerlas ni empezarlas hasta que el usuario lo diga.
- NO existe sistema de mejoras globales por gil (Armería/Armaduras/Saqueo): no volver a añadirlo.
- Ningún personaje se balancea arriba y abajo en reposo (parecen flotar). Animación de reposo con fotogramas sí, con los pies fijos.
- CALIDAD DE VIDA / QoL (orden del usuario, 2026-12-01): en cada sistema nuevo o cambiado, dejar de base TODA la calidad de vida posible y valorar más: que lo habitual se haga a un toque, tocando directamente el elemento (carta, dibujo) en vez de recorrer menús o botones de texto, con confirmación Sí/No solo si se puede tocar sin querer. Ejemplos ya hechos: menú de farmeo táctil, tocar la carta «Farmeando» para traer al protagonista, pestaña propia de Magias. Al proponer un sistema, incluir en la propuesta su QoL.
- NOMBRES VISIBLES (corrección del usuario, 2026-12-01): en notas y al hablar con el usuario usar SIEMPRE el nombre que se ve en el juego (campo `[0]` de `EQ`, `MAT`, `ITEMS`…), NO el id interno de la receta ni un nombre viejo. Ejemplo: la katana legendaria se llama «Rompecráneos» (id interno `filo_bestia`; antes «Filo de la Bestia»). NO ir a revisar el código para comprobar nombres (sería lento, orden del usuario): si no estoy seguro del nombre visible, nombrar la cosa sin nombre propio («la katana legendaria») o preguntarle; y si el nombre sale de leer código que ya estoy tocando, usar el campo visible y no el id.
- ICONOS NUEVOS (orden del usuario, 2026-12-01): todo icono nuevo (habilidad, objeto, material, magia, estado, nodo…) usa un emoji PROVISIONAL y se apunta EN EL MOMENTO en `docs/arte.md` («ICONOS NUEVOS PENDIENTES», con su emoji provisional). Cuando haya 32 pendientes AVISAR al usuario (él lo fijó en 32 el 2026-12-01) y darle el prompt para Gemini. Mientras llegan las 3 hojas del plan («ICONOS PROPIOS»), seguir igual.
- TUTORIALES (decisión del usuario, 2026-12-04): con POCA LETRA y muy INTERACTIVOS (iluminar lo que hay que tocar, capa gris con hueco, cartel corto), como los de invocar, poción, habilidad del compañero, barra de etapas y bucle. Receta en `docs/tutoriales.md`.
- TARJETAS FLOTANTES (orden del usuario, 2026-12-04): TODA ventanita o tarjeta nueva que se abra se cierra TAMBIÉN pulsando fuera (además de la ✕). Solo las importantes (tutoriales, cinemáticas, avisos que no se deben perder) se cierran únicamente con su botón. Detalle en `docs/interfaz.md`.
- OBJETOS NUEVOS Y MERCADO (2026-12-04): el servidor solo deja vender en el mercado lo que está en la tabla `market_keys`. Al añadir piezas, materiales, objetos o magias nuevas: `node tools/claves_mercado.js` y pedir al usuario que pegue `docs/supabase_claves_mercado.sql` en Supabase (si no, saldrá «Ese objeto no se puede vender»). Si cambian los niveles por rareza (`RLV`) o las estadísticas extra (`NST`), lo mismo. Ver `docs/progresion.md` («ANTITRAMPAS»).
- Quitar lo viejo del todo (código e imágenes) cuando algo nuevo lo sustituye.
- SIMULADOR (orden del usuario, 2026-11-30): NO ejecutarlo en cada cambio (tarda demasiado). Calcular a ojo o con cuentas sencillas. Solo se ejecuta cuando él lo pida, o si Claude lo cree necesario, se lo PROPONE y él acepta. Sí copiar a `tools/equilibrio` los cambios de fórmulas y números en el mismo momento (antes: además se volvía a pasar siempre). Ver `docs/equilibrio.md`. EL SIMULADOR SIEMPRE AL DÍA Y EXACTAMENTE IGUAL QUE EL JUEGO (orden del usuario, 2026-12-02): tras tocar números, tablas, habilidades, árbol o reglas, copiarlo al simulador y pasar `node tools/equilibrio/comprobar.js` (compara con el `game.js` real; debe decir OK).
- NOTAS AL DÍA (orden del usuario, 2026-11-29): cada vez que cambies el código, corrige EN EL MISMO MOMENTO la nota de `docs/*.md` que lo describa para que coincida con el código. Si el cambio sustituye algo anterior, deja apuntado en la nota cómo estaba antes y por qué se cambió («antes: …; cambiado el AAAA-MM-DD porque …»). Si una nota y el código no coinciden, manda el código: corregir la nota.
- Estado `S`: al añadir campos, darles valor por defecto en `fresh()` y fusionarlos en `load()` para no romper partidas viejas.
- Código de combate/efectos: usar SIEMPRE `ST(...)` en vez de `setTimeout`, `A(...)` para animar y `GT()` en vez de `Date.now()` (velocidad x2; ver `docs/combate.md`).
- NO poner `z-index`/`opacity`/`transform`/`filter` al contenedor `.fx` (rompe `mix-blend-mode` y salen cajas negras; ver `docs/combate.md`).
- `stBreak` repite la fórmula de `st()`: si cambias una, cambia la otra.
- Recortar imágenes de IA (fondo blanco): usar SIEMPRE el método probado de `tools/recortar.py` (personajes) o `tools/hoja_enemigo.py` (enemigos), y LEER ANTES `docs/arte.md` (pasos, revisión sobre fondo azul y oscuro, nombre nuevo).
- ANIMACIONES CON EFECTOS (orden del usuario, 2026-11-30): en cada enemigo/jefe nuevo NO basta con poner los fotogramas: pensar también en efectos y feedback (golpe con peso, aura en jefes, reposo lento y sin balanceo lateral, y efectos de movimiento: estela/rastro, polvo, líneas de velocidad, aro de luz al hacer dash…). Cada enemigo tiene que tener SU propia personalidad: la carga con temblor es solo una opción (la usa la Bestia), NO es obligatoria; hay otras (salto, zarpazo, embestida, escupir, pisotón…). Tomar como ejemplo la Bestia invocada, las habilidades del protagonista y el ataque final de Valerius. Nunca fundir fotogramas (marea). Receta en `docs/arte.md` («RECETA PARA ANIMACIONES NUEVAS»).
- ENEMIGOS QUE SALTAN/EMBISTEN (2026-11-30): ponerles `fit`:20 en `EN` para que NO se pasen del aliado ni se salgan por el borde izquierdo de la arena (en el móvil la arena es más estrecha; le pasó al lobo alfa). Probar siempre en móvil (420 px) con 2 aliados. Ver `docs/arte.md` («RECETA PARA ANIMACIONES NUEVAS», punto 8).
- VERSIÓN Y DERECHOS DE AUTOR (orden del usuario, 2026-11-30): el juego tiene derechos de autor (© 2026 ErosRa, todos los derechos reservados, NO comercializable sin permiso; archivo `LICENSE` y pestaña «Novedades» en Más; antes «Acerca de», renombrada el 2026-12-01). Pestaña «Novedades» (`p-about`) = `aboutInit()` en game.js con `VERNOTES` (la versión sale de `VER` del script de la pantalla de inicio de index.html: «Alfa 0.4», acceso anticipado; antes «Alfa 0.3.2», «Alfa 0.3.1», «Alfa 0.3», «Alfa 0.2.5», «Alfa 0.2.1», «Alfa 0.2» y «Alfa 0.1»). CADA VEZ que el usuario diga que hacemos una VERSIÓN NUEVA: subir `VER` (index.html) y añadir ARRIBA de `VERNOTES` un bloque con sus últimos cambios (en lenguaje sencillo). AVISO AUTOMÁTICO (pedido del usuario, 2026-12-01): al subir `VER` la pestaña «Novedades» y su grupo «Más» BRILLAN solos hasta que el jugador abre las notas (`S.verSeen` frente a `VERSION`, en `render`); en partida nueva no brillan. No hay que hacer nada más.
- MASCOTAS (decisión del usuario, 2026-11-30): cada enemigo nuevo con imágenes buenas se mete TAMBIÉN como mascota, en su posición (por orden de etapas, en `PKEYS`). Si es más de ATAQUE (como el lobo): pasiva de ataque (`p:"a"`, `g:"aaha"`); si es más DEFENSIVO (como el jabalí): pasiva de vida (`p:"h"`, `g:"hhah"`). Pasiva `pb` 6 % los normales, 10 % los jefes (+2 por ★). De momento NO se toca el simulador por las mascotas nuevas (orden del usuario: se reajustarán más adelante). Ver `docs/progresion.md`.
- Imágenes de IA: personajes sobre fondo BLANCO, efectos de luz sobre NEGRO; decir con sinceridad si una hoja sirve antes de implementarla (ver `docs/arte.md`).

## Estructura
- `src/index.html` – HTML de la interfaz (menú agrupado: Batalla, Personajes (Estadísticas, Habilidades, Magias, Mascotas), Fabricar (Farmeo, Taller), Mochila, Obtener (Colección, Invocar), NPCs, Más (Partida, Tutoriales, Pruebas); ver `docs/interfaz.md`). El menú es una barra fija abajo en móvil y una columna a la izquierda en pantallas anchas (CSS al final de `style.css`).
- `src/style.css` – estilos (estética JRPG azul con fuentes Cinzel/VT323).
- `src/sprites.js` – tablas globales de imágenes: `VIMG` (Valerius), `VX` (golpes de Valerius), `LY` (Lyra), `LN` (Leon), `FW` (farmeo: `f` talar, `m` minar, `tree`). Solo rutas a `assets/img/`.
- `src/game.js` – toda la lógica, dentro de un IIFE. El fondo de zona está en `ZBG`.
- `src/assets/img/` – sprites y fondos usados por el juego.
- `Efectos/` – hojas ORIGINALES de efectos hechas con Gemini (p. ej. `Hielo_hoja.jpg`), de donde se recortan las imágenes de `src/assets/img/fx_*`. No las carga el juego.
- `Leon/`, `Lyra/`, `Valerius/`, `Escenarios/` – arte original de partida (no lo carga el juego directamente).
- `backup/` – HTML original antes de separar. No tocar.
- `dist/Crystal_Chronicles_Idle.html` – versión de un solo archivo, GENERADA. No editar a mano.
- `docs/` – notas técnicas por tema (ver arriba).

## Comandos
- Probar: `powershell -ExecutionPolicy Bypass -File serve.ps1` → http://localhost:8080/ (en Claude Code: preview "juego").
- Generar el HTML único: `powershell -ExecutionPolicy Bypass -File build.ps1` → `dist/`. Solo si el usuario pide el archivo único; para jugar no hace falta.
- Las imágenes NO llevan `?v=N`: si se cambia una imagen existente, guardarla con un NOMBRE NUEVO (p. ej. `valerius_idle3.png`) y actualizar la ruta; si no, los móviles siguen mostrando la vieja en caché.
- `build.ps1` sustituye cada `assets/img/<nombre>.<png|jpg|webp|gif>` por un data URI, así que las imágenes nuevas deben referenciarse con esa ruta exacta.
- `index.html` carga `style.css?v=N`, `sprites.js?v=N` y `game.js?v=N`: al cambiar esos archivos, subir N en los tres para que los móviles no se queden con la versión vieja en caché (GitHub Pages cachea 10 min y algunos navegadores más). `build.ps1` quita el `?v=N` al incrustar.
- `.ps1` con acentos: guardar en UTF-8 con BOM (PowerShell 5.1).

## Móvil y nube
- Repositorio: https://github.com/ErosRa/sombra-de-angel-requiem (público, rama `main`).
- Web jugable (GitHub Pages, se actualiza sola al llegar cambios a `main`): https://erosra.github.io/sombra-de-angel-requiem/ — el `index.html` de la raíz redirige a `src/`.
- El usuario trabaja a menudo desde el móvil en sesiones de Claude Code en la nube (Linux, sin PowerShell):
  - Editar solo `src/`. No hace falta ejecutar `build.ps1`: Pages sirve `src/` directamente.
  - Probar con `python3 -m http.server 8080 -d src`.
  - Al terminar un cambio, llevarlo a `main` SIEMPRE y directamente, sin preguntar antes (orden explícita del usuario, repetida el 2026-11-28): fusionar la rama de trabajo en `main` y subirla. Después INFORMAR siempre de si el cambio ya está en `main` o no (dicho claro y al principio de la respuesta; no preguntar, solo informar).
  - LISTA DE PENDIENTES: vive en `docs/pendientes.md` (movida allí el 2026-12-02 para que `CLAUDE.md` pese menos en cada mensaje; antes estaba aquí). Abrirla SOLO cuando el usuario la pida, al terminar una tarea (para tacharla) o al apuntar una idea nueva.
  - MANTENER LA LISTA AL DÍA (orden del usuario, 2026-11-30): al terminar algo de la lista, BORRARLO de ella en el mismo momento (para que no parezca que falta); si surge una idea o tarea nueva, AÑADIRLA a la lista en el mismo momento. NUMERACIÓN SEGUIDA (orden del usuario, 2026-12-02): al borrar uno (hecho o desechado), renumerar los demás sin saltos; los nuevos van al final. Ya hechos y fuera de la lista: checkpoints, magias equipables y esquiva perfecta (Reflejos), mascotas, animación de muerte (personajes arrodillados), cartel de derrota. NO recitarle la lista tras cada cambio (orden del usuario, 2026-11-30): solo mostrársela cuando él la pida.
  - No explicarle que Pages tarda en publicar: ya lo sabe y normalmente son segundos. No repetir ese aviso ni lo de cerrar y reabrir la pestaña.
- En el PC: `git pull` antes de empezar para traer lo hecho desde el móvil. Al terminar un cambio en el PC, probarlo en el preview "juego" y PREGUNTAR antes de hacer commit y push a `main` (al revés que en la nube).
- El usuario solo juega en GitHub Pages. El artefacto de claude.ai ya no se mantiene: no regenerarlo ni publicarlo.
- Cada sitio (PC local, Pages) guarda su propia partida en localStorage.

## Convenciones
- Todo el texto del juego en español.
- Código compacto estilo ES5 (`var`, funciones cortas): mantener el mismo estilo.
- Debe funcionar en pantallas táctiles de móvil (pointer events, `viewport-fit=cover`).
