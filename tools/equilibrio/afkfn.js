// Propuesta de cálculo AFK "realista": tiempo de combate estimado con animaciones y defensa; 0 victorias si el equipo no aguanta.
var C=require('./core.js'),P=C.P;
var ANIM={26:1.33,24:.76,25:0};
function afkEst(g,n){var f=C.foeStats(n),dps=0,hp=0,heal=0,red=0,tm=g.team;
 tm.forEach(function(id){var s=C.st(g,id),turn=300/s.vel;hp+=s.hp;red+=C.dred(s.def,f.lv)/tm.length;
  if(id===25)heal+=s.hp*0+(function(){var tot=0;tm.forEach(function(j){tot+=C.st(g,j).hp*P.LYH*(1+(s.sa||0)/100)});return tot})()/(turn+2.35);
  else{var u=id===24?(s.atk*P.ULTM)/(P.CMDT[24]):0;dps+=(s.atk*3*(1-C.dred(f.def,g.own[id].lv)))/(turn+ANIM[id])+u}});
 var T=f.max/dps, edps=f.hit*(1-red)/(300/f.vel+.56), surv=(hp)/Math.max(1e-9,(edps-heal)*T);
 return{T:T+4,surv:edps<=heal?99:surv}}
module.exports=afkEst;
