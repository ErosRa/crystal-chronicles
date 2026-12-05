// COMPROBADOR SIMULADOR ↔ JUEGO (2026-12-02): carga el game.js REAL (juego.js, sin navegador) y compara con las copias del simulador:
// números sueltos, enemigos (vida/ataque/defensa/velocidad de las etapas 1-60), estadísticas de los personajes (con árbol), tablas de botín/recetas/piezas,
// mascotas, misiones de Orin, precios, límites diarios, oro por victoria, costes de subir piezas y las redes de habilidades.
// Uso: `node comprobar.js`. Si dice DIFERENCIAS, el simulador está desfasado: cópialo del juego (o corrige el juego si el error es suyo).
'use strict';
var G=require('./juego.js')(),C=require('./core.js'),R=require('./prog.js'),T=require('./tree.js'),P=C.P;
var bad=[],n=0;G('S=fresh()');
function eq(nombre,a,b){n++;var x=JSON.stringify(a),y=JSON.stringify(b);if(x!==y)bad.push(nombre+'\n     juego:     '+String(x).slice(0,300)+'\n     simulador: '+String(y).slice(0,300))}
function near(nombre,a,b,tol){n++;tol=tol||1e-6;if(!(Math.abs(a-b)<=tol*Math.max(1,Math.abs(a))))bad.push(nombre+'  juego: '+a+'  simulador: '+b)}
/* 1. NÚMEROS SUELTOS (juego → parámetro del simulador) */
[['NHP','nHp'],['NATK','nAtk'],['BHP','bossHp'],['BLVZ','bossLvZ'],['BHPN','bossHpN'],['BATKN','bossAtkN'],['MIDA','midA'],['MIDH','midH'],['LATEA','lateA'],['LATEH','lateH'],['EARLY','early'],['HIT_REF','HIT_REF'],['EHIT','EHIT'],
 ['LYK','LYK'],['ULTM','ULTM'],['LVMAX','LVMAX'],['FLVMAX','FLVMAX'],['CMDT','CMDT'],['IBAR','itemBar'],['SH_T','shT'],['RLM','RLM'],['ICEM','ICEM'],['ICE_T','iceT'],['FOC_N','focN'],['FOC_P','focP'],['FOC_CD','focCD'],
 ['MGRARE','MGRARE'],['MGCURA','curaK'],['HASTE','HASTE'],['HASTE_T','HASTE_T'],['RFLN','reflN'],['PRT','PRT'],['PRRED','PRRED'],['XRM','XRM'],['BRT','BRT'],['BRKD','BRKD'],['AFK_SLOW','AFK_SLOW'],['GEMN','GEMN'],['FRP','FRP'],['FRLV','FRLV'],['FCAP','FCAP'],
 ['PBASE','PBASE'],['PSTEP','PSTEP'],['DROPS','DROPS']].forEach(function(x){eq('número '+x[0]+' (simulador: P.'+x[1]+')',G(x[0]),P[x[1]])});
eq('SHM del juego = Escudo de luz (.7)',G('SHM'),P.SHM);
eq('Sombras (SHDM del juego; SHM es el del escudo)',G('typeof SHDM==="number"?SHDM:"no existe SHDM"'),P.SHDM);
eq('prisa: segundos (HASTE_T)',G('HASTE_T'),P.prisaT);
eq('barra: turnos de ayuda BUFT',G('BUFT'),3);
eq('kLv(10)',G('kLv(10)'),P.kLv(10));eq('kLv(35)',G('kLv(35)'),P.kLv(35));eq('XLC',G('XLC'),P.XLC);eq('CLK',G('CLK'),P.CLK);eq('CLKB',G('CLKB'),P.CLKB);eq('PWREC',G('PWREC'),R.PWREC);eq('PWR',G('PWR'),R.PWR);eq('TRPW',G('TRPW'),R.TRPW);eq('LVPW',G('LVPW'),R.LVPW);for(var pn=1;pn<=60;pn++)eq('recPow('+pn+')',G('recPow('+pn+')'),R.recPow(pn));
/* MASCOTAS EN EL PODER (2026-12-05): chPow del juego con mascotas = el del simulador con los mismos bonus (petB/petSub tomados del juego) */
[[10,'lobo'],[25,'alfa'],[40,'bestia']].forEach(function(c){var js='S=fresh();S.own={26:{lv:'+c[0]+'},24:{lv:'+c[0]+'}};S.tq={};S.tr={};S.pets={lobo:{n:800,lv:12,xp:0},alfa:{n:400,lv:25,xp:0},bestia:{n:30,lv:1,xp:0}};S.petEq="'+c[1]+'";[chPow(26),chPow(24),petBonus(),petSub()]',v=G(js),g2={own:{26:{lv:c[0]},24:{lv:c[0]}},team:[26,24],eq:{},eqs:{24:{}},tr:{},eqb:C.eqZero(),eqbs:{24:C.eqZero(),25:C.eqZero()},petB:Object.assign({a:0,h:0,d:0,v:0,c:0,t:0},v[2]),petSub:v[3],trB:{}};eq('poder con mascotas Nv'+c[0]+' '+c[1]+' (Kuro, Valerius)',[v[0],v[1]],[R.chPow(g2,26),R.chPow(g2,24)])});eq('xpWin(20)',G('xpWin(20)'),P.xpWin(20));eq('ehpHits(12)/(40)',[G('ehpHits(12)'),G('ehpHits(40)')],[P.ehpHits(12),P.ehpHits(40)]);
eq('lvM(20)',G('lvM(20)'),C.lvM(20));
for(var s=1;s<=70;s++)if(G('lvOfStage('+s+')')!==C.lvOfStage(s))eq('lvOfStage('+s+')',G('lvOfStage('+s+')'),C.lvOfStage(s));
/* 2. ENEMIGOS: etapas 1-60 (vida, golpe, defensa, velocidad, nivel, veneno) */
for(var e=1;e<=60;e++){var gf=G('foeOf('+e+')'),sf=C.foeStats(e);
 near('etapa '+e+' nivel',gf.lv,sf.lv);near('etapa '+e+' vida',G('eMaxOf(foeOf('+e+'))'),sf.max);near('etapa '+e+' golpe',G('eAtkOf(foeOf('+e+'))*3'),sf.hit);
 near('etapa '+e+' defensa',G('foeDefAt(foeOf('+e+'),foeOf('+e+').lv)'),sf.def);near('etapa '+e+' velocidad',G('foeVelOf(foeOf('+e+'))'),sf.vel);
 eq('etapa '+e+' jefe',!!gf.b,sf.b);eq('etapa '+e+' veneno',G('(function(){S.stage='+e+';return poisoners()})()'),sf.poison)}
/* 3. PERSONAJES: estadísticas (sin equipo) con y sin árbol, niveles 1/10/25/34/40 */
var tr={26:[],24:[],25:[]},Gm={own:{},trB:{}};
[26,24,25].forEach(function(id){Gm.own[id]={lv:34,xp:0}});Gm.tr=tr;T.init(Gm);[26,24,25].forEach(function(i){T.spend(Gm,i);Gm.trB[i]=T.bonus(Gm,i)});
[1,10,25,34,40].forEach(function(lv){[0,1].forEach(function(conArbol){
 var js='S=fresh();S.own={26:{lv:'+lv+'},24:{lv:'+lv+'},25:{lv:'+lv+'}};S.tr='+(conArbol?JSON.stringify(Gm.tr):'{}')+';S.tq={};[26,24,25].map(function(i){var s=st(i);return[s.atk,s.hp,s.def,s.vel,s.cd,s.cr,ybMax(i)]})';
 var gv=G(js),g2={own:{26:{lv:lv},24:{lv:lv},25:{lv:lv}},eqb:C.eqZero(),eqbs:{24:C.eqZero(),25:C.eqZero()},petB:{},petSub:{a:0,h:0},trB:conArbol?Gm.trB:{}};
 [26,24,25].forEach(function(id,i){var sv=C.st(g2,id),sm=[sv.atk,sv.hp,sv.def,sv.vel,sv.cd,sv.cr,1+.5*((g2.trB[id]||{seg:0}).seg||0)];sm.forEach(function(v,j){near('personaje '+id+' Nv'+lv+(conArbol?' con árbol':'')+' stat#'+j+' (atk,vida,def,vel,crít.dmg,crít.prob,barra)',gv[i][j],v)})})})});
/* 4. TABLAS: botín, recetas, piezas, mascotas, misiones de Orin */
eq('botín MD',G('MD'),R.MD);eq('botín ZD',G('ZD'),R.ZD);
var gr={};G('RCP').forEach(function(r){gr[r[0]]=r[1]});var sr={};R.RCP.forEach(function(r){sr[r[0]]=r[1]});
Object.keys(gr).concat(Object.keys(sr)).forEach(function(k){eq('receta '+k,gr[k],sr[k])});
var ge=G('EQ'),se=R.EQ;Object.keys(ge).concat(Object.keys(se)).filter(function(k,i,a){return a.indexOf(k)===i}).forEach(function(k){var a=ge[k],b=se[k];eq('pieza '+k+' (tipo, rareza, nivel)',a?[/^baston_/.test(k)?'baston':a[1],a[3],a[4]]:null,b?[b[0],b[1],b[2]]:null)});
['FLAT','PCT','SLP','SLF','RP','NST','QT'].forEach(function(k){eq('tabla '+k,G(k),R[k])});
eq('RLV',G('RLV'),R.RLV);eq('PZD',G('PZD'),R.PZD);eq('PZB',G('PZB'),R.PZB);eq('DSTONE',G('DSTONE'),R.DSTONE);eq('SFUSE',G('SFUSE'),R.SFUSE);eq('ITLIM',G('ITLIM'),R.ITLIM);eq('MER daren',G('MER').daren.max,R.DAREN_MAX);
var mp={};Object.keys(G('MAT')).forEach(function(k){if(G('MAT')[k][2]>0)mp[k]=G('MAT')[k][2]});eq('precios de venta de materiales (MAT[k][2])',mp,R.MATP);
for(var l=1;l<=49;l++){eq('subir pieza nivel '+l,G('upCost({l:'+l+'})'),R.upCost(l));eq('lvF('+l+')',G('lvF('+l+')'),R.lvF(l))}
Object.keys(ge).forEach(function(k){if(!se[k])return;for(var lv=1;lv<=50;lv+=7){eq('fixedVal '+k+' Nv'+lv,G('fixedVal({t:"'+k+'",l:'+lv+'})'),R.fixedVal(k,lv))}});
[['a'],['h'],['d'],['pa'],['ph'],['c'],['pc'],['v'],['sa']].forEach(function(x){for(var r=0;r<5;r++)eq('statRange '+x[0]+' rareza '+r,G('statRange("'+x[0]+'",'+r+',30)'),R.statRange(x[0],r,30))});
var gp=G('PETS'),sp=R.PETS;Object.keys(gp).forEach(function(k){var a=gp[k],b=sp[k];eq('mascota '+k+' (pasivas, subestadísticas, estrellas, % base, bono por jefe)',[a.p,a.pw||(a.p.length>1?[1,.5]:[1]),a.g,a.pb,a.u,a.uh,a.s],b?[b.p,b.w,b.g,P.PB[k],(b.b?P.petU.b:P.petU.n)[0],(b.b?P.petU.b:P.petU.n)[1],P.petS[k]]:null)});
eq('orden de mascotas PKEYS',G('PKEYS').slice().sort(),Object.keys(sp).sort());
eq('misiones de Orin (QS)',G('QS').filter(function(q){return /^err/.test(q.id)}).map(function(q){return[q.id,q.at,q.dv,q.goal,q.cry,q.tier,q.pcs]}),R.QS.map(function(q){return[q.id,q.at,q.dv,q.goal,q.cry,q.tier,q.pcs]}));
eq('QMS',G('QMS'),{err1:5,err2:8,err3:12,err4:16,err5:20,err6:25});
eq('estrellas de mascota (PBASE+PSTEP)',[G('petPct(3,"lobo")'),G('petPct(1,"alfa")')],[10+0,10]);
/* 5. ORO, PRECIOS Y PUNTOS DE CONTROL */
[[1,0,0],[30,29,0],[30,30,0],[31,30,1],[40,39,1],[50,49,1]].forEach(function(x){G('S=fresh();S.stage='+x[0]+';S.best='+x[1]);var gv=G('rew()'),f=C.foeOf(x[0]);eq('oro etapa '+x[0]+' (best '+x[1]+')',gv,P.rew(x[0],f.b&&x[0]>x[1]))});
[[1,0],[30,29],[45,44]].forEach(function(x){G('S=fresh();S.stage='+x[0]+';S.best='+x[1]);eq('precio poción etapa '+x[0],G('price("potion")'),Math.ceil(50*Math.pow(1.08,Math.max(x[0],x[1])-1)))});
/* 6. REDES DE HABILIDADES (nodos, costes, conexiones): idénticas al game.js; ver también tree.js */
var gT=G('TRG');[26,24,25].forEach(function(id){var a=gT[id],b=T.TRG[id];
 eq('red '+id+' aristas',a.E.slice().sort(),b.E.slice().sort());
 eq('red '+id+' nodos (id:tipo:coste:estadística/habilidad)',Object.keys(a.N).map(function(k){var q=a.N[k];return k+':'+q.kind+':'+q.cost+':'+(q.st||q.sk||'')}).sort(),Object.keys(b.N).map(function(k){var q=b.N[k];return k+':'+q.kind+':'+q.cost+':'+(q.st||q.sk||'')}).sort())});
eq('valores de los nodos pequeños (TRSTAT)',(function(){var o={},t=G('TRSTAT');Object.keys(t).forEach(function(k){o[k]=t[k][2]});return o})(),T.TRSTAT);
eq('árbol: puntos por nivel / equipadas',[G('TRPL'),G('TREQ')],[2,4]);
console.log(bad.length?('DIFERENCIAS ENTRE EL JUEGO Y EL SIMULADOR: '+bad.length+' de '+n+' comprobaciones\n\n'+bad.join('\n\n')):('OK: el simulador coincide con el juego ('+n+' comprobaciones).'));
process.exit(bad.length?1:0);
