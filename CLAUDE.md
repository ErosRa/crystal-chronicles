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
- `docs/interfaz.md` – menú de pestañas agrupado, menús bloqueados, tutoriales guiados, pestañas Estadísticas/Partida/Tutorial/Pruebas, iconos de estado.
- `docs/combate.md` – combate por turnos, comandos, habilidades y su árbol, animación de habilidades, bendición de Lyra, velocidad x2, etapas y ataque final de Valerius, capas de efectos.
- `docs/progresion.md` – guardado (`S`), personajes y nombre del protagonista, zonas, NPCs/Daren, puntos de control, viajar, anti-trampa, AFK, invocación, equipo de combate, farmeo, mascotas, niveles, experiencia y dificultad.
- `docs/equipo.md` – estadísticas y piezas únicas, materiales, drops y Taller, inventario por apartados, magias y gemas.
- `docs/orin.md` – Orin el Errante: apariciones, misiones, tienda, secreto.
- `docs/equilibrio.md` – simulador (`tools/equilibrio`), objetivos y cambios de equilibrio, pendientes.
- `docs/lore/indice.md` – lore del libro del usuario, YA troceado en carpetas. SOLO si la tarea es de historia, nombres, diálogos, jefes o zonas: leer el índice (corto) y abrir solo el archivo que toque. NO leerlo para tareas de código, equilibrio, interfaz o arte. Repo público: solo resúmenes, nunca capítulos enteros.
- `docs/lore.md` – resumen corto del lore + el texto original de la Selva de los Antiguos (la zona 1 del juego).
- `docs/arte.md` – enemigos animados, recortar personajes, colocación y tamaño en la arena, Lyra/Valerius, y cómo le gustan las animaciones al usuario.
REGLA: al añadir o cambiar un sistema, apuntar el detalle en el `docs/*.md` que toque (o crear uno nuevo y listarlo aquí), NO en este archivo. Aquí solo van reglas generales y decisiones del usuario que afecten a todo.

## Reglas y decisiones del usuario que siempre aplican
- MONEDA (2026-11-30): la moneda se llama «oro» (nombre PROVISIONAL, el usuario ya pensará otro) porque «Gil» es de Final Fantasy. Solo cambia el texto visible: por dentro sigue `S.gil` y el id `gil`.
- DIFICULTAD (decisión del usuario, 2026-11-30): el juego está pensado para 3 personajes desde la etapa 11; desde el Clan (31+) debe ser bastante difícil para obligar a farmear y fabricar equipo, que es lo que lo compensa. Ver `docs/equilibrio.md`.
- LAS MAZMORRAS ESTÁN APARCADAS: no proponerlas ni empezarlas hasta que el usuario lo diga.
- NO existe sistema de mejoras globales por gil (Armería/Armaduras/Saqueo): no volver a añadirlo.
- Ningún personaje se balancea arriba y abajo en reposo (parecen flotar). Animación de reposo con fotogramas sí, con los pies fijos.
- Quitar lo viejo del todo (código e imágenes) cuando algo nuevo lo sustituye.
- SIMULADOR (orden del usuario, 2026-11-30): NO ejecutarlo en cada cambio (tarda demasiado). Calcular a ojo o con cuentas sencillas. Solo se ejecuta cuando él lo pida, o si Claude lo cree necesario, se lo PROPONE y él acepta. Sí copiar a `tools/equilibrio` los cambios de fórmulas y números en el mismo momento (antes: además se volvía a pasar siempre). Ver `docs/equilibrio.md`.
- NOTAS AL DÍA (orden del usuario, 2026-11-29): cada vez que cambies el código, corrige EN EL MISMO MOMENTO la nota de `docs/*.md` que lo describa para que coincida con el código. Si el cambio sustituye algo anterior, deja apuntado en la nota cómo estaba antes y por qué se cambió («antes: …; cambiado el AAAA-MM-DD porque …»). Si una nota y el código no coinciden, manda el código: corregir la nota.
- Estado `S`: al añadir campos, darles valor por defecto en `fresh()` y fusionarlos en `load()` para no romper partidas viejas.
- Código de combate/efectos: usar SIEMPRE `ST(...)` en vez de `setTimeout`, `A(...)` para animar y `GT()` en vez de `Date.now()` (velocidad x2; ver `docs/combate.md`).
- NO poner `z-index`/`opacity`/`transform`/`filter` al contenedor `.fx` (rompe `mix-blend-mode` y salen cajas negras; ver `docs/combate.md`).
- `stBreak` repite la fórmula de `st()`: si cambias una, cambia la otra.
- Recortar imágenes de IA (fondo blanco): usar SIEMPRE el método probado de `tools/recortar.py` (personajes) o `tools/hoja_enemigo.py` (enemigos), y LEER ANTES `docs/arte.md` (pasos, revisión sobre fondo azul y oscuro, nombre nuevo).
- ANIMACIONES CON EFECTOS (orden del usuario, 2026-11-30): en cada enemigo/jefe nuevo NO basta con poner los fotogramas: pensar también en efectos y feedback (golpe con peso, aura en jefes, reposo lento y sin balanceo lateral, y efectos de movimiento: estela/rastro, polvo, líneas de velocidad, aro de luz al hacer dash…). Cada enemigo tiene que tener SU propia personalidad: la carga con temblor es solo una opción (la usa la Bestia), NO es obligatoria; hay otras (salto, zarpazo, embestida, escupir, pisotón…). Tomar como ejemplo la Bestia invocada, las habilidades del protagonista y el ataque final de Valerius. Nunca fundir fotogramas (marea). Receta en `docs/arte.md` («RECETA PARA ANIMACIONES NUEVAS»).
- ENEMIGOS QUE SALTAN/EMBISTEN (2026-11-30): ponerles `fit`:20 en `EN` para que NO se pasen del aliado ni se salgan por el borde izquierdo de la arena (en el móvil la arena es más estrecha; le pasó al lobo alfa). Probar siempre en móvil (420 px) con 2 aliados. Ver `docs/arte.md` («RECETA PARA ANIMACIONES NUEVAS», punto 8).
- VERSIÓN Y DERECHOS DE AUTOR (orden del usuario, 2026-11-30): el juego tiene derechos de autor (© 2026 ErosRa, todos los derechos reservados, NO comercializable sin permiso; archivo `LICENSE` y pestaña «Acerca de» en Más). Pestaña «Acerca de» = `aboutInit()` en game.js con `VERNOTES` (la versión sale de `VER` del script de la pantalla de inicio de index.html: «Alfa 0.2»; antes «Alfa 0.1»). CADA VEZ que el usuario diga que hacemos una VERSIÓN NUEVA: subir `VER` (index.html) y añadir ARRIBA de `VERNOTES` un bloque con sus últimos cambios (en lenguaje sencillo).
- MASCOTAS (decisión del usuario, 2026-11-30): cada enemigo nuevo con imágenes buenas se mete TAMBIÉN como mascota, en su posición (por orden de etapas, en `PKEYS`). Si es más de ATAQUE (como el lobo): pasiva de ataque (`p:"a"`, `g:"aaha"`); si es más DEFENSIVO (como el jabalí): pasiva de vida (`p:"h"`, `g:"hhah"`). Pasiva `pb` 6 % los normales, 10 % los jefes (+2 por ★). De momento NO se toca el simulador por las mascotas nuevas (orden del usuario: se reajustarán más adelante). Ver `docs/progresion.md`.
- Imágenes de IA: personajes sobre fondo BLANCO, efectos de luz sobre NEGRO; decir con sinceridad si una hoja sirve antes de implementarla (ver `docs/arte.md`).

## Estructura
- `src/index.html` – HTML de la interfaz (menú agrupado: Batalla, Personajes (Estadísticas, Habilidades, Mascotas), Fabricar (Farmeo, Taller), Mochila, Obtener (Colección, Invocar), NPCs, Más (Partida, Tutoriales, Pruebas); ver `docs/interfaz.md`). El menú es una barra fija abajo en móvil y una columna a la izquierda en pantallas anchas (CSS al final de `style.css`).
- `src/style.css` – estilos (estética JRPG azul con fuentes Cinzel/VT323).
- `src/sprites.js` – tablas globales de imágenes: `VIMG` (Valerius), `VX` (golpes de Valerius), `LY` (Lyra), `LN` (Leon), `FW` (farmeo: `f` talar, `m` minar, `tree`). Solo rutas a `assets/img/`.
- `src/game.js` – toda la lógica, dentro de un IIFE. El fondo de zona está en `ZBG`.
- `src/assets/img/` – sprites y fondos usados por el juego.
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
  - LISTA DE PENDIENTES (actualizada el 2026-11-30 con las notas del usuario; solo lo que FALTA):
    1. Más imágenes animadas de monstruos (hechos TODOS los de la Selva: lobo, jabalí, lobo alfa, murciélago, serpiente, araña, oso y Bestia invocada; faltan los de las zonas siguientes; ver `docs/arte.md`).
    2. Banda sonora (OST) distinta por lugar.
    3. Más magias: DE MOMENTO NO HACEN FALTA (decisión del usuario, 2026-11-30: «ya hay bastantes, con las que hay está bien»). Hay 6: comunes Escudo de luz, Relámpago, Hielo y Foco; raras Prisa y Reflejos (ver `docs/equipo.md`). Se seguirán añadiendo en un futuro, cuando el usuario lo pida. Las RECETAS de gema están APARCADAS a propósito (decisión del usuario, 2026-11-30): se harán más adelante, probablemente como recompensa de mazmorras; diseño ya acordado en `docs/equipo.md`.
    4. Eventos al viajar: en viajes largos (de una ciudad a otra, varias etapas) hay una pequeña probabilidad de evento, con recompensa. Ejemplos del usuario: te sale un monstruo y te ataca; aparece algo, lo persigues y lo atrapas. Los eventos se irán inventando.
    5. JEFES ALFA DE LOS MONSTRUOS ANTIGUOS (idea del usuario, 2026-11-30): hechos el Lobo alfa (etapa 10) y el Jabalí alfa (etapa 20). El usuario DEJÓ APARCADO el Murciélago alfa (2026-11-30: «lo dejamos como está»), no seguir hasta que lo diga. Faltarían: etapa 40 = Murciélago alfa y etapa 50 = Serpiente alfa; borrar del todo los jefes provisionales Dragón/Gólem/Kraken; SOLO hasta la etapa 50. Cada alfa nuevo = también mascota. Receta y detalle en `docs/arte.md` («JABALÍ ALFA HECHO» y «PLAN: JEFES ALFA»). Pregunta abierta: qué pasa con los jefes DESPUÉS de la etapa 50.
    6. (APARCADO, no empezar hasta que el usuario lo diga) Mazmorras donde pueden caer armas y armaduras legendarias, épicas, etc. Posible recompensa extra: recetas de gema.
    7. EQUILIBRIO DEL CLAN Y EQUIPO (2026-11-30): enseñar al simulador a farmear y fabricar a propósito, y comprobar que en 31+ (ahora difícil) el equipo fabricado compensa de verdad (hoy el jugador simulado llega a la 41 casi solo con equipo de Orin). Faltan en el simulador las incursiones y las magias comunes en el jugador normal. Ver `docs/equilibrio.md`.
    8. Aturdido: otras formas de curarlo además de la Panacea (otro objeto, una magia…) y que otros enemigos lo usen (el usuario lo hará más adelante). Ver `docs/combate.md`.
    9. MÁS HABILIDADES DE NIVEL 10 EN ADELANTE (pedido del usuario, 2026-11-30): añadir habilidades de nivel 10 y posteriores (en el árbol salen hoy con candado «Pronto»: Nv 10, 20 y el final Nv 40) para los personajes principales: el protagonista (Kuro) y sus acompañantes (Valerius y Lyra). Hoy solo el protagonista elige habilidad en el Nv 5 (sangrado o veneno) y los acompañantes solo tienen su habilidad base. Hay que proponérselas al usuario antes (efectos, animación, daño; luego simular). Ver `docs/combate.md` (árbol de habilidades).
    10. ESTADÍSTICAS Y PASIVAS DE LAS MASCOTAS (pedido del usuario, 2026-11-30): revisar las estadísticas de las mascotas para ponerlas correctas y, sobre todo, que las PASIVAS sean DIFERENTES entre sí (hoy casi todas son «+x % de ataque» o «+x % de vida», con los mismos números: 6 % los normales, 10 % los jefes, +2 por ★). Proponerle al usuario pasivas distintas por mascota (según su personalidad) antes de hacerlas; luego simular. Ver `docs/progresion.md` (Mascotas) y `docs/equilibrio.md`.
    11. ANIMACIÓN AL LANZAR UNA MAGIA (pedido del usuario, 2026-11-30; «se me ha olvidado varias veces»): que el protagonista y sus aliados hagan un GESTO al lanzar una magia (hoy solo sale el cartel con el nombre, anillos de color y un brillo sobre los aliados: `castMagic`, `actFx`). Pensar y PROPONERLE al usuario antes de hacerlo: qué gesto (alzar el arma/la mano, canalizar, un salto atrás…), si basta con código (temblor, destello, aura de color de la magia, `leonRun`/`skAura`/`skRing` como en las habilidades) o si hace falta dibujar IMÁGENES nuevas (poses de lanzar para Kuro, Valerius y Lyra), y si cada magia tiene su propio gesto o uno común con el color de la magia. Ver `docs/combate.md` («ANIMACIÓN DE LAS HABILIDADES DEL PROTAGONISTA») y `docs/arte.md`.
    12. MEJORA DE PIEZAS, LO QUE FALTA (2026-11-30): ya hecho: nivel máximo por rareza, Piedra de Ascensión (drop de todos los monstruos) y botón «Subir de nivel» con tutorial. FALTA: solo para LEGENDARIAS al nivel 50, las mejoras +I…+V en romanos (endgame); otra piedra distinta por tramos de nivel (preguntar al usuario cuáles); calibrar con el simulador el drop (6 %) y los costes de piedra/oro cuando él lo pida. Ver `docs/equipo.md` («NIVEL MÁXIMO POR RAREZA» y «PIEDRAS DE MEJORA»). Ya acordado: una MISMA piedra de mejora para todo el equipo (sin complicarlo), que sueltan TODOS los monstruos en cantidad pequeña.
    13. INCURSIONES (pedido del usuario, 2026-11-30): HECHO el Cubil de Nika, la incursión del Lobo alfa (nombre provisional elegido por mí; el usuario lo revisará; Batalla → Incursiones, 2 entradas al día, 3 dificultades; ver `docs/equipo.md`, «INCURSIONES»). FALTA: probar y ajustar la dificultad jugando (números sin simular), y las incursiones del Jabalí alfa y de la Bestia (darán más piedras).
    14. MENÚ DE FARMEO MÁS BONITO (pedido del usuario, 2026-11-30): hoy se ve feo (texto largo, botones tipo «Talar / Minar / Quitar / Recoger»). Hay que PENSARLO y proponérselo al usuario antes de hacerlo: más estético y, en vez de botones con texto, que se pueda controlar TOCANDO directamente la pantalla/el dibujo (p. ej. tocar el árbol o la mina para talar/minar, tocar al personaje para quitarlo, tocar el almacén para recoger). Código: `buildFarm`/`updFarm`, panel `p-farm`; ver `docs/progresion.md` (farmeo) y `docs/interfaz.md`.
    15. KAIKÍAS COMO PERSONAJE JUGABLE (pedido del usuario, 2026-11-30): en el futuro, Kaikías (protagonista del libro) será un personaje jugable aparte del protagonista del juego (que ahora se llama «Kuro» por defecto). Proponer antes de hacerlo.
    16. DAR USO A LA MADERA (pedido del usuario, 2026-11-30): hoy ninguna receta del Taller la pide (solo se vende). Idea propuesta: que armas (empuñaduras) y piezas del Clan pidan madera además de mineral, para que haya motivo para talar. Proponer cantidades antes de hacerlo (y luego simulador). Ver `docs/equipo.md`.
    17. HABILIDAD «PROVOCAR» PARA LYRA (pedido del usuario, 2026-11-30): puede ser su habilidad de nivel 10 (ver punto 9, árbol de habilidades). La idea habitual de «provocar» es que el enemigo la ataque a ella; falta concretar con el usuario duración, efectos extra (p. ej. más defensa), coste y animación antes de hacerla; luego simular. Ojo: sola no cura (`lyraSolo`). Ver `docs/combate.md`.
    18. COMBATE MÁS DINÁMICO (pedido del usuario, 2026-12-01): pensar cómo hacer la PANTALLA DE COMBATE algo más dinámica (no el juego entero). Ideas del usuario, sin decidir: (a) mientras no tengas desbloqueado el punto de control de esa zona (o la zona/incursión no la hayas superado ya), las habilidades hay que lanzarlas A MANO, y el modo automático solo se desbloquea después, en lo ya superado; el usuario teme que sea «horrible» y que suba mucho la dificultad: hay que investigarlo (¿cuánto cambia la dificultad?, ¿se simula?) o buscar otra forma; (b) que el combate en general sea un poco más RÁPIDO: a veces los personajes esperan demasiado para atacar en su turno (revisar tiempos de espera/barra de turno). Proponerle opciones al usuario antes de hacer nada. Ver `docs/combate.md`, `docs/progresion.md` (puntos de control) y `docs/equilibrio.md`.
    Ideas más pequeñas en cada `docs/*.md` (buscar «PENDIENTE»).
  - MANTENER LA LISTA AL DÍA (orden del usuario, 2026-11-30): al terminar algo de la lista, BORRARLO de ella en el mismo momento (para que no parezca que falta); si surge una idea o tarea nueva, AÑADIRLA a la lista en el mismo momento. Ya hechos y fuera de la lista: checkpoints, magias equipables y esquiva perfecta (Reflejos), mascotas, animación de muerte (personajes arrodillados), cartel de derrota. NO recitarle la lista tras cada cambio (orden del usuario, 2026-11-30): solo mostrársela cuando él la pida.
  - No explicarle que Pages tarda en publicar: ya lo sabe y normalmente son segundos. No repetir ese aviso ni lo de cerrar y reabrir la pestaña.
- En el PC: `git pull` antes de empezar para traer lo hecho desde el móvil. Al terminar un cambio en el PC, probarlo en el preview "juego" y PREGUNTAR antes de hacer commit y push a `main` (al revés que en la nube).
- El usuario solo juega en GitHub Pages. El artefacto de claude.ai ya no se mantiene: no regenerarlo ni publicarlo.
- Cada sitio (PC local, Pages) guarda su propia partida en localStorage.

## Convenciones
- Todo el texto del juego en español.
- Código compacto estilo ES5 (`var`, funciones cortas): mantener el mismo estilo.
- Debe funcionar en pantallas táctiles de móvil (pointer events, `viewport-fit=cover`).
