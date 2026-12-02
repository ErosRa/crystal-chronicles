var C=require('./core.js'),R=require('./prog.js'),PY=require('./play.js');
var ST=[31,41,45,50],snaps={};PY.PL.onBest=function(G,b){ST.forEach(function(n){if(b===n-1)(snaps[n]=snaps[n]||[]).push({g:JSON.parse(JSON.stringify(R.gOf(G))),mg:JSON.parse(JSON.stringify(G.mg)),gems:G.gems.length})})};
for(var p=0;p<10;p++)PY.run({target:50,days:60});
function it(){return{potion:5,ultra:1,panacea:1,elixir:1,antidote:2,phoenix:1}}
var V={'todo (críticos 60%, objetos, magias, habilidades)':function(x){return{pc:.6,pd:.6,items:it(),magic:x.mg}},'sin acertar críticos':function(x){return{pc:0,pd:.6,items:it(),magic:x.mg}},'sin objetos ni magias':function(x){return{pc:.6,pd:0,items:{},magic:null}},'solo habilidades (auto)':function(x){return{pc:0,pd:0,items:{},magic:null}},'SIN habilidades (no toca nada)':function(x){return{pc:0,pd:0,items:{},magic:null,idle:true}}};
ST.forEach(function(n){var L=snaps[n]||[];var o='etapa '+n+(C.bossAt(n)?' (jefe)':'')+':';Object.keys(V).forEach(function(k){var w=0,t=0;L.forEach(function(x){for(var i=0;i<40;i++){if(C.fight(JSON.parse(JSON.stringify(x.g)),n,V[k](x)).win)w++;t++}});o+='\n   '+k+': '+Math.round(w/t*100)+'%'});console.log(o)});
console.log('--- desglose objetos / magias ---');
ST.forEach(function(n){var L=snaps[n]||[];var o='etapa '+n+':';[['con objetos, sin magias',function(x){return{pc:.6,pd:.6,items:it(),magic:null}}],['con magias, sin objetos',function(x){return{pc:.6,pd:.6,items:{},magic:x.mg}}]].forEach(function(v){var w=0,t=0;L.forEach(function(x){for(var i=0;i<40;i++){if(C.fight(JSON.parse(JSON.stringify(x.g)),n,v[1](x)).win)w++;t++}});o+=' | '+v[0]+': '+Math.round(w/t*100)+'%'});
 o+=' | gemas que lleva: '+L.map(function(x){return JSON.stringify(x.mg).replace(/"/g,'')}).slice(0,3).join(' ');console.log(o)});
