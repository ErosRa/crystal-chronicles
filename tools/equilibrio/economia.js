var C=require('./core.js'),R=require('./prog.js'),P=C.P;
var RL=[[1,10],[11,20],[21,30],[31,40],[41,50]],NM=['blanca','verde','azul','morada','legendaria'];
console.log('COSTE DE SUBIR UNA PIEZA de su nivel mínimo al máximo:');
RL.forEach(function(r,i){var s=0,g=0;for(var l=r[0];l<r[1];l++){var u=R.upCost(l);s+=u.s;g+=u.g}console.log('  '+NM[i].padEnd(10)+' '+r[0]+'→'+r[1]+': piedras '+s+' · oro '+g.toLocaleString('es')+' | equipo de 3 personajes (30 piezas): piedras '+(s*30)+' · oro '+(g*30).toLocaleString('es'))});
// ingreso por día (jugador normal: 80 min activos + ~21 h fuera, AFK a ritmo realista ~ 1 victoria / 100 s, tope 8 h por ausencia)
[10,20,30,40,50].forEach(function(n){var act=80*60/12,afk=(4.7+4.7+3.7+8)*3600/100,w=act+afk,st=w*.12,g=w*P.rew(n,false);console.log('  etapa '+n+': victorias/día ≈'+Math.round(w)+' → piedras/día ≈'+Math.round(st)+' · oro/día ≈'+Math.round(g).toLocaleString('es'))});
