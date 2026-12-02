# Simulador de equilibrio (2026-11-29)

Copia de las fórmulas de `src/game.js` para jugar miles de partidas sin navegador (Node, sin dependencias).
Si cambias una fórmula del juego, cámbiala también aquí (`core.js` = combate, `prog.js` = equipo/mascotas/misiones/farmeo, `play.js` = jugador «normal»: 4 sesiones de 20 min al día).

- Partidas completas: `node b2.js '{"pity":true}' 30 30` → (parámetros, nº de jugadores, etapa objetivo). Muestra días, horas activas, % de victoria a la primera en normales y jefes, esperas en los jefes, pociones.
- Valor de cada sistema en un jefe: `node value.js` · gemas: `node gem.js` · pociones: `node pot.js` · AFK frente a combate real: `node afkcmp.js`.
- Parámetros de prueba (en `core.js`, `defaults()`): `pity`, `afkReal`, `afkPet`, `dropMul`, `itemBar`, `nAtk`, `nHp`, `bossLv`, `bossHp`, `prisaT`, `reflN`, `xpMul`…

- (2026-12-02) Equipo para todos: `G.eq` es de Kuro; Valerius y Lyra en `G.eqs[id]` / `G.eqbs[id]` (bono listo para `C.st`). `equipBest` reparte las piezas compartidas; Lyra usa bastones (`baston`) y la Sanación (`sa`) sube su cura (`P.LYH`).
- (2026-12-02) La cura de Lyra es un número fijo: ataque × `P.LYK` (.55) × (1+sanación/100) a cada aliado (antes `P.LYH` = 6 % de la vida de cada aliado). El bastón da ataque; la Sanación sale al azar en joyas, guantes y bastones.
- (2026-12-02) AL DÍA CON EL JUEGO: `node comprobar.js` carga el `game.js` real y compara con el simulador (dice OK o lista diferencias; correrlo siempre tras cambiar números o tablas del juego). `tree.js` = redes de habilidades de los 3 personajes (copia fiel); `juego.js` = cargador del juego sin navegador (`require('./juego.js')()('NOMBRE')` lee cualquier variable del juego); `escenario.js` = equipo completo fijo de una rareza/nivel (`node escenario.js '{"lv":34,"rar":2}'`). Habilidades equipadas en `G.tq`, bonos del árbol en `G.trB`, gemas equipadas en `G.mg`; `R.gOf(G)` da lo que necesita `C.fight`.
- (2026-12-02) AUTOMÁTICO: `.claude/settings.json` lanza `hook.js` tras cada edición de `src/game.js`; si el simulador queda desfasado, Claude recibe el aviso con las diferencias (si todo coincide, no dice nada).
