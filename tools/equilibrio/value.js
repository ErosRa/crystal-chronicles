// valor de cada sistema: jefe 30 (lv32) y normal 29 con equipo de 3 al nivel tope 29
var C=require('./core.js'),R=require('./prog.js'),PY=require('./play.js');
// estado típico de fin de Selva: tomar un jugador real que llegó a 30 con 3 pj
var G;do{G=PY.run({target:30,days:20})}while(G.best<30||G.team.length<3||G.team.some(function(i){return G.own[i].rad}));
G.team.forEach(function(i){G.own[i].lv=29});G.best=29;
function wr(g,n,o,N){N=N||1500;var w=0,t=0;for(var i=0;i<N;i++){var oo=Object.assign({skill:'bleed',pc:.6,pd:.6,items:{},potAt:.3},o);oo.items=JSON.parse(JSON.stringify(oo.items));var r=C.fight(g,n,oo);if(r.win){w++;t+=r.t}}return (w/N*100).toFixed(0)+'% ('+(t/Math.max(1,w)).toFixed(0)+'s)'}
function mk(m){var g={own:JSON.parse(JSON.stringify(G.own)),team:G.team.slice(),eqb:G.eqb,petB:G.petB,petSub:G.petSub};if(m.noeq)g.eqb=C.eqZero();if(m.nopet){g.petB={a:0,h:0};g.petSub={a:0,h:0}}if(m.nosub)g.petSub={a:0,h:0};if(m.team)g.team=m.team;return g}
var s=C.st(G,26),s0=C.st(mk({noeq:1,nopet:1}),26);
console.log('héroe lv29: atk',s.atk.toFixed(0),'(sin equipo ni mascota',s0.atk.toFixed(0)+') hp',s.hp.toFixed(0),'('+s0.hp.toFixed(0)+') def',s.def.toFixed(0),'cr',s.cr,'cd',s.cd,'vel',s.vel,' petB',JSON.stringify(G.petB),'petSub',JSON.stringify(G.petSub),'eqb',JSON.stringify(G.eqb));
var pots={potion:5,ultra:1,phoenix:1,antidote:2};
[[29,'normal 29'],[30,'jefe 30 (Nv32)']].forEach(function(x){var n=x[0];console.log('---',x[1]);
 console.log(' todo (bleed, 5 pociones)      ',wr(mk({}),n,{items:pots}));
 console.log(' todo sin pociones            ',wr(mk({}),n,{}));
 console.log(' venom en vez de bleed        ',wr(mk({}),n,{items:pots,skill:'venom'}));
 console.log(' sin habilidad del héroe      ',wr(mk({}),n,{items:pots,skill:null}));
 console.log(' sin equipo                   ',wr(mk({noeq:1}),n,{items:pots}));
 console.log(' sin mascotas                 ',wr(mk({nopet:1}),n,{items:pots}));
 console.log(' sin equipo ni mascotas       ',wr(mk({noeq:1,nopet:1}),n,{items:pots}));
 console.log(' + Prisa                      ',wr(mk({}),n,{items:pots,magic:{26:['prisa']}}));
 console.log(' + Reflejos (60% esquiva)     ',wr(mk({}),n,{items:pots,magic:{26:['reflejos']}}));
 console.log(' críticos 0% / 100%           ',wr(mk({}),n,{items:pots,pc:0}),wr(mk({}),n,{items:pots,pc:1}));
 console.log(' 20 pociones                  ',wr(mk({}),n,{items:{potion:20,ultra:5,phoenix:3,antidote:5}}));
 console.log(' sin Valerius / sin Lyra      ',wr(mk({team:[26,25]}),n,{items:pots}),wr(mk({team:[26,24]}),n,{items:pots}));
});
