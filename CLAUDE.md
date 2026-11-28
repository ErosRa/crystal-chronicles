# Crystal Chronicles Idle

Juego idle/RPG por turnos para navegador, en español, pensado para jugarse también en el móvil.
Empezó como un único HTML hecho en el chat de claude.ai (proyecto "Juego") y se separó en archivos el 2026-11-27.

## Cómo hablar con el usuario
- El usuario NO es programador y entiende muy poco de informática. Hablarle siempre en lenguaje sencillo, sin jerga.
- Si hay que usar un término técnico (PR, rama, commit, fusionar, caché, push...), explicarlo en una frase con una comparación cotidiana la primera vez, y ayudarle a ir aprendiendo poco a poco.
- Explicar qué se ha hecho y por qué, y qué tiene que hacer él (si algo), paso a paso. Ante varias opciones, decir cuál recomiendas y qué significa cada una.

## Estructura
- `src/index.html` – HTML de la interfaz (pestañas: Batalla, Colección, Invocar, NPCs, Farmeo, Equipo, Inventario, Partida, Tutorial, Pruebas). El menú es una barra fija abajo en móvil y una columna a la izquierda en pantallas anchas (CSS al final de `style.css`).
- `src/style.css` – estilos (estética JRPG azul con fuentes Cinzel/VT323).
- `src/sprites.js` – tablas globales de imágenes: `VIMG` (Valerius), `VX` (golpes de Valerius), `LY` (Lyra), `LN` (Leon), `FW` (farmeo: `f` talar, `m` minar, `tree`). Solo rutas a `assets/img/`.
- `src/game.js` – toda la lógica, dentro de un IIFE. El fondo de zona está en `ZBG`.
- `src/assets/img/` – sprites y fondos usados por el juego.
- `Leon/`, `Lyra/`, `Valerius/`, `Escenarios/` – arte original de partida (no lo carga el juego directamente).
- `backup/` – HTML original antes de separar. No tocar.
- `dist/Crystal_Chronicles_Idle.html` – versión de un solo archivo, GENERADA. No editar a mano.

## Comandos
- Probar: `powershell -ExecutionPolicy Bypass -File serve.ps1` → http://localhost:8080/ (en Claude Code: preview "juego").
- Generar el HTML único: `powershell -ExecutionPolicy Bypass -File build.ps1` → `dist/`. Ejecutarlo después de cada cambio que deba llegar al móvil o al chat.
- Las imágenes NO llevan `?v=N`: si se cambia una imagen existente, guardarla con un NOMBRE NUEVO (p. ej. `valerius_idle3.png`) y actualizar la ruta; si no, los móviles siguen mostrando la vieja en caché.
- `build.ps1` sustituye cada `assets/img/<nombre>.<png|jpg|webp|gif>` por un data URI, así que las imágenes nuevas deben referenciarse con esa ruta exacta.
- `index.html` carga `style.css?v=N`, `sprites.js?v=N` y `game.js?v=N`: al cambiar esos archivos, subir N en los tres para que los móviles no se queden con la versión vieja en caché (GitHub Pages cachea 10 min y algunos navegadores más). `build.ps1` quita el `?v=N` al incrustar.
- `.ps1` con acentos: guardar en UTF-8 con BOM (PowerShell 5.1).

## Móvil y nube
- Repositorio: https://github.com/ErosRa/crystal-chronicles (público, rama `main`).
- Web jugable (GitHub Pages, se actualiza sola al llegar cambios a `main`): https://erosra.github.io/crystal-chronicles/ — el `index.html` de la raíz redirige a `src/`.
- El usuario trabaja a menudo desde el móvil en sesiones de Claude Code en la nube (Linux, sin PowerShell):
  - Editar solo `src/`. No hace falta ejecutar `build.ps1`: Pages sirve `src/` directamente.
  - Probar con `python3 -m http.server 8080 -d src`.
  - Al terminar un cambio, llevarlo a `main` SIEMPRE y directamente, sin preguntar antes (orden explícita del usuario, repetida el 2026-11-28): fusionar la rama de trabajo en `main` y subirla. Después INFORMAR siempre de si el cambio ya está en `main` o no (dicho claro y al principio de la respuesta; no preguntar, solo informar).
  - Lista de ideas pendientes (de la sesión «Notas de implementación», 2026-11-28): checkpoints (HECHO), imágenes de enemigos (lobo hecho), magias equipables y esquiva perfecta, mascotas, banda sonora. LAS MAZMORRAS ESTÁN APARCADAS: no proponerlas ni empezarlas hasta que el usuario lo diga.
  - No explicarle que Pages tarda en publicar: ya lo sabe y normalmente son segundos. No repetir ese aviso ni lo de cerrar y reabrir la pestaña.
- En el PC: `git pull` antes de empezar para traer lo hecho desde el móvil.
- Artefacto privado de claude.ai (versión anterior para el móvil): https://claude.ai/artifact/AhDKtvSegqQHDg3fgasWQU — se actualiza con `build.ps1` + publicar `dist/artifact.html` en esa URL. Opcional ahora que existe Pages.
- Cada sitio (PC local, Pages, artefacto, chat) guarda su propia partida en localStorage.

## Mecánicas clave (game.js)
- Estado `S` guardado en `localStorage["crystal-chronicles"]` cada 15 s y al cerrar. Al añadir campos, darles valor por defecto en `fresh()` y fusionarlos en `load()` para no romper partidas viejas.
- Personajes en `CH[id] = [nombre, paleta, rareza 0-4, rol]`: 24 Valerius, 25 Lyra la celestial (curandera, "H"), 26 el protagonista (antes Leon; se regala al empezar en `giftStart`). Roles: B, T, D, H (`RF`).
- Nombre del protagonista: `S.hero` (vacío = aún sin elegir). `setHero()` lo copia a `CH[26][0]`, así que todos los textos usan `CH[26][0]`. `askName(first)` es la ventana propia (por defecto "Kaikias", máx. 14 caracteres, `cleanName` recorta y quita `<>&"`); se abre al empezar, tras "Borrar partida" y en partidas sin nombre, y se puede cambiar en la pestaña Partida (botón `hren`). Los identificadores internos (`LN`, `leonRun`, `leon_*.png`) siguen con "leon".
- NO existe sistema de mejoras globales por gil (Armería/Armaduras/Saqueo): se eliminó del todo. No volver a añadirlo.
- Combate por turnos con barras de turno (`TGA`, `TGE`), barra amarilla de habilidad (`YB`), menú de comandos que ralentiza el tiempo (`SLOW`), críticos tocando el aro dorado (`critTap`).
- Zonas: tabla `ZN` en game.js (nombre, nº de etapas `len` — 0 = sin fin —, fondo). 1) Selva de los Antiguos, etapas 1-30 (`zone_selva.jpg`; enemigos en `SELVA`; jefe de la 10 = Lobo alfa, jefe final de la 30 = Bestia invocada, ambos en pixel art provisional), 2) Clan Musaäshi desde la 31 (`zone_clan.jpg`; de momento reutiliza los enemigos viejos). `foeOf(n)` decide qué enemigo toca en cada etapa; `zoneIx(n)` en qué zona estás. Para añadir zona: nueva entrada en `ZN` + enemigos en `NORMALS`/`BOSSES` y nombres en `FN_N`/`FN_B`.
- NPCs: la pestaña `tnpc` (antes "Tienda") está oculta hasta llegar a la zona 2 (`S.npc`). `NPCS` = lista de NPC (de momento Daren, cara en código `npcImg`), `QS` = misiones (de momento "Cazador de la selva": 15 victorias en la Selva → 1000 gil, 3 cristales y una pieza de equipo al azar). Estado de misiones en `S.q`. La tienda de pociones vive dentro del NPC. Para viajar atrás: `S.best` (etapa más lejana superada), `S.loop` (repetir etapa), botones ◀ ▶ en Batalla (`travel`). Cristales de jefes/Valerius solo la primera vez (`S.stage>S.best`).
- PUNTOS DE CONTROL (cada jefe, etapas 10, 20, 30…): `cp()` = último jefe superado (`floor(S.best/10)*10`). El tramo actual es `cp()+1 … S.best+1`. En el tramo NO se puede volver atrás ni repetir etapa (`canGo(n)`, `canLoop()`; el botón «Repetir etapa» muestra 🔒 y ◀ ▶ se desactivan); solo se avanza. Al caer (`wipe()`) se vuelve a `cp()+1`; si se estaba repitiendo una etapa libre (≤ `cp()`) solo se retrocede una. Al vencer el jefe todo lo anterior queda libre para viajar, repetir y AFK. El AFK solo funciona si `S.stage<=cp()`. La barra de etapa muestra «🚩 etapa N» (a dónde vuelves) mientras estás en un tramo. Idea del usuario, 2026-11-28.
- AFK (`afk(away)`): al abrir el juego, o al volver tras >30 s con la página dormida (hueco detectado en el bucle principal), se calculan las victorias de ese tiempo (máx. 8 h) a `AFK_SLOW` (0.5 = la mitad de rápido que jugando). Solo si la etapa ya está superada (`S.stage<=S.best`); suma gil, `S.kills` y progreso de misiones (`qCount(k)`). En una etapa nueva no hay AFK.
- Etapas: jefe cada 10 (`boss()`). Valerius como enemigo/rival (`val()`, cada 15 etapas desde la 5, daba 3 cristales) está DESACTIVADO con `VAL_ON=false`; el código se conserva para reactivarlo más adelante como jefe final. Valerius solo se consigue como personaje en la invocación. Sus imágenes: `valerius_idle3.png` (reposo y guardia) y `valerius_portrait3.png` (retrato, recorte ajustado) salen de `Valerius/Valerius_base_nueva.jpg` (fondo blanco quitado a mano); `valerius_atk/atk2.png` salen de la hoja vieja `Valerius/Gemini_...jpg` (todas con el mismo lienzo de 378×380 y pies abajo para que no salte al cambiar de pose) y `valerius_fx_*` (golpes). El ATAQUE FINAL usa la hoja nueva de 8 poses `valerius_ul_00..07.webp` (todas en un lienzo de 760×404 con los pies en el mismo punto: así `pose()` en `ult()` las coloca con los pies a la altura del aliado; `UH`=125.7 para todas) (secuencia en `ult()`: carga y se agacha, se ELEVA EN VERTICAL (con polvo, onda en el suelo `groundFx`, círculo de luz `hglow` bajo él y motas que suben `motes`) y flota un instante, se lanza RECTO y rápido con impulso (bocanadas `puffs`, líneas de velocidad `streak`, estela `ghostSp`, estirón del sprite) y la espada como pinchazo; 1.er impacto a ~1700 ms = choque (30 % del daño, anillo, chispas `sparks`, efecto mediano, retroceso del enemigo `foeKnock`, destello, temblor y vibración `buzz`); luego aterriza, 2 poses de preparación y 2.º impacto fuerte (70 %, efecto grande, 2 anillos, más chispas, destello y temblor grandes). El 1.er impacto nunca mata (deja 1 PV) y `win()` se llama 800 ms DESPUÉS del 2.º impacto para que el cartel de victoria no tape el efecto) y el efecto del tajo `valerius_ef_0..2.webp` (media luna con estrella sobre FONDO NEGRO, dibujada con `mix-blend-mode:screen` en `ultFx()`: los efectos de luz se piden siempre sobre negro, no sobre blanco). Zonas en `ZN`, enemigos normales/jefes en pixel art generado (`NORMALS`, `BOSSES`).
- Invocación: SOLO con cristales (3 por tirada, botón `sc`), nada de gil. Radiante 1/16. El pool son todos los personajes de `CH` menos el protagonista (26), Valerius incluido (`pull()`). La Colección (`buildGrid`) no muestra al protagonista. Los personajes suben de nivel solo con experiencia por victorias (`addXp`); ya no existe mejorar con gil.
- Equipo: el protagonista (26) va SIEMPRE fijo en el hueco 0 (carta dorada con insignia «Protagonista», no se arrastra) y hay 2 huecos de acompañantes. `fixTeam()` mantiene la regla (se llama en `cleanOwn`), `comps()` = acompañantes, `addComp(id)` para añadir. Si el protagonista farmea, deja de luchar: su hueco muestra «Farmeando» y `team()` solo devuelve a los acompañantes; al dejar de farmear vuelve al hueco 0 (`farmFree`).
- Farmeo: SOLO el protagonista (26) puede farmear (`farmAssign` y `cleanOwn` lo fuerzan). Tiene sprites propios al talar (`FW.f`) y minar (`FW.m`), y pose quieta de combate animada (`HE.combat`, clase `.hcb`, actualizada por `heroAnim`; `LN.iax`/`LN.iw` colocan la carrera respecto a ella); config en `FA` (duraciones por fotograma y fotograma de golpe), `farmAnim()`.
- Equipo (pestaña Equipo, `p-eq`, solo del protagonista) e Inventario (pestaña `p-inv`: materiales y objetos de combate). Ambas las pinta `renderInv()` según cuál esté visible. `S.eq` (hueco→id de pieza) y `S.bag` (id→cantidad de piezas guardadas, se ven y equipan en Equipo). Huecos: casco, peto, piernas, botas, guantes, anillo1, anillo2, colgante, pendientes. Piezas en la tabla `EQ` = [nombre, tipo, icono emoji, rareza 0-4, %ATQ, %PV]; `eqBonus()` se aplica en `st(26)`. El protagonista se dibuja en el centro (`HE.idle`, 4 fotogramas `hero_idle_*.png`, animados en `heroAnim`) con los huecos colocados alrededor (clases `.sl-<hueco>` en `style.css`). Los iconos de las piezas son emoji provisionales; las piezas se consiguen de momento con el botón de Pruebas (aún no hay fabricación).
- Niveles y equilibrio (ajustado con simulaciones; constantes sueltas junto a `lvM` en game.js):
  - Nivel máximo de personajes: `LVMAX=40`, igual para todos. Las estrellas (copias de invocación) NO dan nivel ni stats; de momento solo se cuentan (futuro: pasivas).
  - Stats por nivel: `lvM(L)=1.1^(L-1)` (misma curva para personajes y enemigos). Radiante sigue ×2.
  - Nivel de enemigo: `foeOf(n).lv` = `lvOfStage(n)` (+2 jefes, +3 Valerius): Selva etapa n → Nv n; Clan 31-50 → Nv 31-40 (1 nivel cada 2 etapas); después +1 por etapa.
  - Vida del enemigo `eMax()` = `HIT_REF(142, golpe del protagonista Nv1) * ehpHits(lv) * lvM(lv)` (×2.2 jefe, ×2 Valerius). Daño `eAtk()*3` = `EHIT(40)*lvM(lv)*rampa` (rampa suave hasta Nv15, ×1.1 jefe). Un golpe normal quita ~20% de la vida de un personaje del mismo nivel: no hay one-shot y da tiempo a usar pociones.
  - Experiencia: `xpWin(Le)=10*Le`, `xpNeed(l)=(4.8+0.4*l)*10*l`; `xpFor()` la ajusta según la diferencia de nivel (+10%/nivel por debajo, hasta ×1.5; −15%/nivel por encima, mínimo 5%) y los jefes/Valerius dan ×3. El AFK también da experiencia (`giveXp(k,quiet)`).
  - Lyra cura `LYH=7%` de la vida de cada aliado por turno (antes 15%, anulaba el daño).
  - Personajes nuevos llegan con nivel = nivel del protagonista − 2. Partida nueva empieza con 3 cristales (una primera invocación).
  - Prueba de equilibrio: simulación Monte Carlo en el scratchpad de la sesión (equipo de 3 vs enemigo del mismo nivel: pierde ~15% de PV; jefe ~60%; +3 niveles ~35%).
- Tutoriales: pestaña `p-tut` (❓), lista `TUTS` en game.js (icono, título, descripción corta, HTML). Para añadir uno, basta con una entrada nueva en `TUTS`. Ya no hay texto de ayuda largo bajo el combate.
- Farmeo de madera/mineral que avanza con el juego cerrado (`farmTick`) hasta llenar el almacén (`FCAP`). Gil offline al volver: máximo 8 h (`init`).
- Pestaña Partida: exportar/importar la partida como código de texto `CCI1:` + base64 del JSON de `S` (`svExport`, `svImport`). Al importar se sustituye `S`, se guarda y se recarga la página para que `load()` migre los campos.
- El menú Pruebas tiene atajos de depuración; no forma parte de la progresión.

## Enemigos con animación (lobo hecho; el resto, pendiente)
- Estilo: pixel art detallado de Gemini, NO el cuadradito de 12×12 de `NORMALS` (esos son provisionales). Se pide mirando a la izquierda, fondo blanco, y 2 hojas de 4 dibujos: reposo y ataque (la IA a veces dibuja el ataque mirando a la derecha: se gira con `--flip-ataque 1`).
- Herramienta: `python3 tools/hoja_enemigo.py <nombre> reposo.jpg ataque.jpg [--flip-ataque 1] [--alto 82]` → `src/assets/img/<nombre>_i0..3.png` y `_a0..3.png` en lienzo común con pies abajo y paleta única. `--alto` = alto en píxeles de dibujo (menos = píxeles más gordos; el usuario quiere que se noten como en los personajes: 82 con el lobo). Pegar la salida (`lienzo W H`) en `EN` de `sprites.js`.
- Juego: tabla `EN` (sprites.js: `w` = ancho del lienzo, `i` reposo, `a` ataque), `enSp(k,b)` dice qué enemigos la usan (de momento el lobo, k=2 y 5, no jefe). `setFoe` pone la imagen con `data-sp`, ancho = `w*.135*sc`, y NO le aplica `bob`. `enAnim()` (cada 60 ms, dentro de `heroAnim`) anima el reposo con `ESEQ`; en el ataque del enemigo se cambian las 4 poses de `a` a 0/90/220/360 ms mientras `dataset.atk` está puesto. La lista de etapas usa el primer fotograma.
- Para otro enemigo: añadir entrada a `EN`, ajustar `enSp` y la clave del `data-sp`.

## Recortar personajes (imágenes con fondo blanco)
Método ya probado con Valerius; usarlo SIEMPRE para sprites nuevos de IA con fondo blanco. Código en `tools/` (python3 + Pillow + numpy):
- Una imagen: `python3 tools/recortar.py una entrada.jpg salida.png`. Hoja de animación (varios dibujos en fila/filas): `python3 tools/recortar.py hoja hoja.jpg carpeta/prefijo --ref src/assets/img/<imagen_de_referencia>.png` → `prefijo_00.png`… en un lienzo igual (378×380, pies abajo, mismo alto) para que no salten al animar. Cada fila se escala por separado (a veces la IA dibuja una fila más pequeña).
- Qué hace (en `tools/cutlib.py`):
  1. Fondo = solo el blanco (≥225) CONECTADO con el borde exterior (relleno desde fuera). Nunca quitar todo el blanco de la imagen: se comería el pelo plateado y los brillos de la armadura.
  2. Quita 1 px de borde muy claro (mezcla con el blanco) y se queda con las piezas grandes (el personaje con espada y capa).
  3. Puntos blancos del pelo/cabeza (zona alta, sin la hombrera): los rellena con el color del pelo vecino, no los deja transparentes.
  4. Aro blanco del borde: los píxeles del borde que son más claros que el interior cercano se repintan con el color de la zona (capa, bota, pelo…); el contorno oscuro se respeta.
  5. Motas blancas en huecos de la mitad baja (entre capa y espada): se borran.
- Trabajar a la resolución original y reducir/escalar al final (LANCZOS). Guardar en webp sin pérdida si son muchos fotogramas.
- Revisar siempre el resultado ampliado sobre fondo AZUL y sobre fondo OSCURO (el aro blanco solo se ve bien sobre oscuro). Queda algún defecto pequeño en el pelo; es normal.
- Recordar: imagen cambiada = NOMBRE NUEVO (ver más arriba, caché).
- Animación idle de Valerius: `VIDLE` (6 fotogramas `valerius_vk_NN.webp`) en `sprites.js`, secuencia ida y vuelta `VSEQ` y `valAnim()` en `game.js`; solo anima las imágenes con clase `vai` cuya ruta es un fotograma de `VIDLE` (el ataque y la guardia cambian el `src`, y al volver a `VIMG.idle` se reanuda).
- Colocación de aliados en `arena()`: se calcula con el ANCHO real del campo (`#arena.offsetWidth`: en móvil mide ~370 px, no 560, y el enemigo queda mucho más a la izquierda). Van de delante a atrás (con 3, el protagonista en medio), pegados a la izquierda, juntos sin tocarse (`GAP`) y lejos del enemigo; si no caben se encogen todos a la vez (`f`). Tamaño según profundidad: variable CSS `--sc` (escala por hueco `SC` × `f`) × altura base por personaje en `style.css` (`.ally .vp.ln` protagonista 126, `.vai` Valerius 139, `.ly` Lyra 116, igualadas para que midan parecido). Anchos visibles en `VW`/`PD`: al añadir un personaje nuevo, igualar su altura y añadir su ancho. Probar siempre con viewport de móvil (420) y de PC (1000).
- Animaciones y tamaño: las poses de correr/golpear/curar/ultimate (`leonRun`, `lyMake`, `valSlash`, `ult`) se escalan con `zf(el)` (= altura real del aliado / altura con la que se dibujó su animación: 140 protagonista, 114 Lyra, 130 Valerius) para medir lo mismo que el personaje quieto en su hueco. Al añadir un personaje con poses propias, multiplicar por `zf(el)`.
- REGLA DEL USUARIO: ningún personaje se balancea arriba y abajo en reposo (parecen flotar), ni el protagonista ni los que se añadan en el futuro. Se quitó la llamada a `bob` en `arena()`; no volver a ponerla para personajes nuevos. (`bob` se conserva porque aún la usan el enemigo en `spawn()` y la cara de los NPC.) Pueden tener animación de reposo con fotogramas (como Valerius), pero con los pies fijos en el suelo.
- Aspecto de suelo: sombra bajo los pies = `.ally::before` (ancho `--vw` según el personaje, se mueve con el aliado al correr); los de atrás se oscurecen con `--dk` (1 / .93 / .86); nubecita de polvo `dust(el,n)` (clase `.dst`) al arrancar y al frenar la carrera del protagonista. Valerius: polvo y rastro de imágenes fantasma SOLO al ir hacia delante (`ghost`/`trail`, capa `#ghl` detrás de los aliados) y polvo en los pies durante la ida y al frenar; al volver, sin rastro. Suelo por mapa: cada entrada de `ZN` tiene `gnd` = altura (px desde abajo) hasta donde se puede colocar al personaje de más atrás sin salirse de la tierra (Selva 46, Clan 56); `arena()` reparte las alturas de los huecos con él. AL AÑADIR UN MAPA: mirar su imagen y poner su `gnd`. Pendiente (ideas): tinte de color del suelo.

## Cómo le gustan las animaciones (aprendido con Valerius)
Resultado probado y aprobado en móvil: el ataque final de Valerius (`ult()`). Tomarlo como referencia de calidad para cualquier animación nueva.
- **Sensación de peso y de suelo.** Los personajes pisan el suelo: sombra bajo los pies, polvo al arrancar/frenar, tamaño según profundidad, nada de balanceo ni de flotar en reposo. Si un personaje flota de verdad (como en el ataque final), que se note por qué: círculo de luz en el suelo, onda, motas que suben.
- **Anticipación antes de actuar.** Primero se prepara y se ve un instante (agacharse, cargar, elevarse en vertical, quedarse flotando un momento muy breve) y SOLO después se lanza. Nada de moverse en dos direcciones a la vez.
- **Movimientos limpios.** El lanzamiento va RECTO (sin arcos). El rastro/estela solo al ir hacia delante, nunca al volver.
- **Cada impacto tiene que sentirse.** Un golpe = daño con número flotante + destello + temblor de pantalla (+ vibración en móvil) + anillo + chispas + el enemigo empujado hacia atrás. Si hay 2 golpes, el primero es un choque medio y el segundo es más fuerte (distinto, no igual). El primer golpe nunca mata; el cartel de victoria espera a que acabe el efecto.
- **Colores coherentes.** Los efectos de Valerius son violeta y blanco (algo de dorado en los arcos).
- **Imágenes de IA (Gemini).** Personajes sobre fondo BLANCO liso, separados entre sí, sin efectos de luz; efectos de luz sobre fondo NEGRO (se mezclan con `mix-blend-mode:screen`). Dar prompts cortos y copiables; pedir siempre mirar a la derecha y mismo tamaño/pies a la misma altura. Antes de implementar una hoja nueva, decirle con sinceridad si sirve y qué falla (dibujos repetidos, fondo, etc.).
- **Sus decisiones ya tomadas:** quitar lo viejo del todo cuando algo nuevo lo sustituye (código e imágenes); los enemigos pueden seguir balanceándose; ideas pendientes: tinte de color del suelo en los pies, que Lyra respire suave.

## Convenciones
- Todo el texto del juego en español.
- Código compacto estilo ES5 (`var`, funciones cortas): mantener el mismo estilo.
- Debe funcionar en pantallas táctiles de móvil (pointer events, `viewport-fit=cover`).
