var C=require('./core.js');
function G(lv,team){var own={};team.forEach(function(i){own[i]={lv:lv,rad:false}});return{own:own,team:team,eqb:C.eqZero(),petB:{a:0,h:0},petSub:{a:0,h:0}}}
[[5,9],[10,19],[9,19],[19,29],[20,29],[29,29],[30,29]].forEach(function(x){var n=x[0],L=x[1],g=G(L,[26,24,25]);var t=0,w=0;for(var i=0;i<500;i++){var r=C.fight(g,n,{skill:'bleed',pc:.6,items:{}});if(r.win){w++;t+=r.t}}
 var f=C.foeStats(n),a=0;g.team.forEach(function(id){a+=C.st(g,id).atk});var T=f.max/(a*3/2.6)+2.5,afk=T/.5;
 console.log('etapa',n,'equipo Nv',L,'| combate real x1:',(t/w).toFixed(1)+'s (gana '+(w/5).toFixed(0)+'%)','| AFK cuenta 1 victoria cada',afk.toFixed(1)+'s','=> AFK es',((t/w)/afk).toFixed(2)+'x la velocidad real; victorias/h AFK',(3600/afk).toFixed(0),'xp/h AFK (Nv'+L+')',(3600/afk*10*f.lv*(f.b?3:1)*Math.max(.05,1+.15*(f.lv-L))).toFixed(0),'necesita',Math.round((4.8+.4*L)*10*L))});
