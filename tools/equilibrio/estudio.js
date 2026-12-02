// ESTUDIO COMPLETO DE EQUILIBRIO (2026-12-02): N jugadores «normales» (play.js) hasta la etapa objetivo; informe por tramos de 10 etapas:
// tiempo (días reales / horas activas), % de ganar a la 1ª (normales y jefes), caídas, niveles de los 3, equipo (piezas, rareza, nivel), oro y piedras (ganado/gastado por fuente).
// Uso: node estudio.js [jugadores] [etapa objetivo] '[parámetros de core.js en JSON]' '[opciones del jugador PL en JSON]'
'use strict';
var C=require('./core.js'),R=require('./prog.js'),PY=require('./play.js');
var N=+(process.argv[2]||20),TG=+(process.argv[3]||50),PO=JSON.parse(process.argv[4]||'{}'),PLO=JSON.parse(process.argv[5]||'{}');C.setP(PO);Object.assign(PY.PL,PLO);PY.PL.bossMc=true;
var MARK=[];for(var m=10;m<=TG;m+=10)MARK.push(m);
var snaps={},stuck=0,info={};
function gearOf(G,id){var m=id===26?G.eq:G.eqs[id]||{},ps=R.SLOTS.map(function(s){return m[s]}).filter(Boolean);return{n:ps.length,r:ps.length?ps.reduce(function(a,p){return a+p.r},0)/ps.length:0,l:ps.length?ps.reduce(function(a,p){return a+p.l},0)/ps.length:0,
 orin:ps.filter(function(p){return p.t.charAt(0)==='q'}).length,p3:ps.filter(function(p){return p.r===3}).length,p4:ps.filter(function(p){return p.r===4}).length,lmax:ps.length?ps.reduce(function(a,p){return a+R.RLV[p.r][1]},0)/ps.length:0}}
PY.PL.onBest=function(G,n){if(MARK.indexOf(n)<0)return;var s={d:G.clock/86400,a:G.active/3600,lv:{},gear:{},ac:JSON.parse(JSON.stringify(G.ac||{})),gil:G.gil,st:G.mats.piedra_mejora||0,pet:(G.petB.a||0)+(G.petB.h||0),afkK:G.afkK||0,kills:G.kills,ore:G.mats.ore,acero:G.mats.acero_clan||0,gems:G.gems.length,lvMax:R.lvMax(G),pow:R.teamPow(G),rec:R.recPow(n),farmS:G.farmS||0};
 [26,24,25].forEach(function(i){s.lv[i]=G.own[i]?G.own[i].lv:0;s.gear[i]=G.own[i]?gearOf(G,i):null});(snaps[n]=snaps[n]||[]).push(s)};
for(var i=0;i<N;i++){var G=PY.run({target:TG,days:90});if(G.best<TG)stuck++;
 Object.keys(G.stageInfo).forEach(function(k){var r=G.stageInfo[k],n=+k;(info[n]=info[n]||[]).push(r)})}
function avg(a){return a.length?a.reduce(function(x,y){return x+y},0)/a.length:NaN}
function med(a){a=a.slice().sort(function(x,y){return x-y});return a.length?a[Math.floor(a.length/2)]:NaN}
function f1(x){return isNaN(x)?'-':x.toFixed(1)}function k(x){return isNaN(x)?'-':Math.abs(x)>=1e6?(x/1e6).toFixed(2)+'M':Math.abs(x)>=1e3?(x/1e3).toFixed(1)+'k':Math.round(x)+''}
console.log('JUGADORES',N,'| objetivo etapa',TG,'| atascados (no llegan en 90 días)',stuck,'| parámetros',JSON.stringify(PO),JSON.stringify(PLO));
console.log('\nTRAMO   | normales 1ª | jefe 1ª→prep | caídas | días reales (fin) | h activas tramo | h activas total');
var prev={d:0,a:0};
MARK.forEach(function(m){var a=m-9,nm=[],bf=[],bl=[],w=[];for(var n=a;n<=m;n++)(info[n]||[]).forEach(function(r){if(C.bossAt(n)){if(r.mcs){bf.push(r.mcs[0]);bl.push(r.mcs[r.mcs.length-1])}}else nm.push(r.mc);w.push(r.wipes)});
 var sn=snaps[m]||[],d=med(sn.map(function(s){return s.d})),ah=med(sn.map(function(s){return s.a}));
 console.log(('  '+a+'-'+m).padEnd(8)+'| '+(avg(nm)*100).toFixed(0).padStart(4)+' %     | '+(avg(bf)*100).toFixed(0).padStart(3)+'%→'+(avg(bl)*100).toFixed(0)+'%    | '+f1(avg(w)*10).padStart(5)+'  | '+f1(d).padStart(6)+'            | '+f1(ah-prev.a).padStart(6)+'          | '+f1(ah));prev={d:d,a:ah}});
console.log('  (caídas = media de derrotas en el tramo por jugador; normales/jefes = % de ganar al primer intento con lo que lleva; prep = en el intento en que lo gana)');
console.log('\nDETALLE POR ETAPA (normales: % 1ª | jefes: 1ª→prep | días en superarla, mediana)');
var line=[];for(var n=1;n<=TG;n++){var L=info[n]||[],b=C.bossAt(n);var pc=b?(avg(L.filter(function(r){return r.mcs}).map(function(r){return r.mcs[0]}))*100).toFixed(0)+'→'+(avg(L.filter(function(r){return r.mcs}).map(function(r){return r.mcs[r.mcs.length-1]}))*100).toFixed(0):(avg(L.map(function(r){return r.mc}))*100).toFixed(0);
 var wt=med(L.filter(function(r){return r.clear}).map(function(r){return (r.clear-r.first)/86400}));line.push(n+(b?'J':'')+':'+pc+'%'+(wt>=.05?'('+wt.toFixed(1)+'d)':''));if(n%10===0){console.log('  '+line.join(' '));line=[]}}
console.log('\nPERSONAJES Y EQUIPO al superar la etapa (mediana/media): nivel Kuro/Valerius/Lyra (máx.) · piezas · rareza media (0 blanca…4 leg.) · nivel medio pieza / tope de su rareza · de Orin');
MARK.forEach(function(m){var sn=snaps[m]||[];if(!sn.length)return;var o='  etapa '+m+': Nv '+[26,24,25].map(function(i){return med(sn.map(function(s){return s.lv[i]}))}).join('/')+' (máx '+med(sn.map(function(s){return s.lvMax}))+')';
 [26,24,25].forEach(function(i){var g=sn.map(function(s){return s.gear[i]}).filter(Boolean);if(!g.length)return;o+=' | '+['','','','','','','','','','','','','','','','','','','','','','','','','Val','Lyra','Kuro'][i]+' '+f1(avg(g.map(function(x){return x.n})))+'p r'+f1(avg(g.map(function(x){return x.r})))+' nv'+f1(avg(g.map(function(x){return x.l})))+'/'+f1(avg(g.map(function(x){return x.lmax})))+' orin'+f1(avg(g.map(function(x){return x.orin})))+' mor'+f1(avg(g.map(function(x){return x.p3})))+' leg'+f1(avg(g.map(function(x){return x.p4})))});
 o+=' | mascota +'+(avg(sn.map(function(s){return s.pet}))*100).toFixed(0)+'% | gemas '+f1(avg(sn.map(function(s){return s.gems})));console.log(o)});
console.log('\nORO Y PIEDRAS acumulados hasta superar la etapa (media):');
console.log('  etapa | oro combate | oro AFK | vender | misión | GASTO subir piezas | tienda | oro en mano || piedras ganadas | por destruir | gastadas | en mano | niveles subidos');
MARK.forEach(function(m){var sn=snaps[m]||[];if(!sn.length)return;function A(x){return avg(sn.map(function(s){return s.ac[x]||0}))}
 console.log('  '+String(m).padEnd(5)+' | '+k(A('gilFight')).padStart(10)+' | '+k(A('gilAfk')).padStart(7)+' | '+k(A('gilSell')).padStart(6)+' | '+k(A('gilQuest')).padStart(6)+' | '+k(A('gilUp')).padStart(18)+' | '+k(A('gilShop')).padStart(6)+' | '+k(avg(sn.map(function(s){return s.gil}))).padStart(10)+' || '+k(A('stGot')).padStart(15)+' | '+k(A('stDestroy')).padStart(12)+' | '+k(A('stUp')).padStart(8)+' | '+k(avg(sn.map(function(s){return s.st}))).padStart(7)+' | '+k(A('ups')))});
console.log('  victorias AFK hasta la 50 (media):',k(avg((snaps[TG]||[]).map(function(s){return s.afkK}))),'| victorias totales:',k(avg((snaps[TG]||[]).map(function(s){return s.kills}))));
