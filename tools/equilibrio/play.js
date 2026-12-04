// Jugador "normal": 4 sesiones de 20 min al día (9h, 14h, 19h, 23h), el resto fuera (AFK).
'use strict';
var C=require('./core.js'),R=require('./prog.js'),P=C.P,EST=require('./afkfn.js');
function clone(o){return JSON.parse(JSON.stringify(o))}
var PL={pc:.6,pd:.6,sess:20,hours:[9,14,19,23],potAt:.3,mineDay:true,vCross:false,farm:true,powGate:1}; // farm/powGate (2026-12-02): farmea a propósito si su poder de equipo no llega al powGate × recomendado de la etapa siguiente (desde la 30)
function magicOf(G){return G.gems.length&&!PL.noMagic?G.mg:null} // gemas equipadas (2 por personaje, ver prog.js `gemEquip`)
function optFor(G,n,spd){return{vCross:PL.vCross,pc:PL.pc,pd:PL.pd,items:G.items,magic:magicOf(G),hp:G.hp,yb:G.yb,spd:spd||1,potAt:PL.potAt,newcp:n>G.best&&C.cpAt(n)}}
function mcWin(G,n,N){var w=0,tm=R.fightTeam(G),g=R.gOf(G,tm);for(var i=0;i<N;i++){var o=optFor(G,n);o.items=clone(G.items);o.hp=null;o.yb=null;o.mc=1;if(C.fight(g,n,o).win)w++}return w/N}
function doFight(G,n,spd){
 R.orinMeet(G,n);
 var tm=R.fightTeam(G),g=R.gOf(G,tm);
 var r=C.fight(g,n,optFor(G,n,spd));G.clock+=r.t;G.active+=r.t;
 var f=C.foeOf(n);
 if(r.win){G.kills++;var gw=P.rew(n,f.b&&n>G.best);G.gil+=gw;R.ac(G,"gilFight",gw);var nw=n>G.best;if(f.b&&nw){G.cry+=P.bossCry(n)}if(nw){G.best=n;if(PL.onBest)PL.onBest(G,n)}if(f.b&&nw){R.summon(G);tm=R.fightTeam(G);g.team=tm}R.qCount(G,n,1);R.petKill(G,f,1);R.dropWin(G,f,nw&&f.b);R.giveXp(G,f,1,tm);
  G.hp={};G.yb=r.yb;var libre=n<=R.cp(G);tm.forEach(function(id){var x=r.hp[id];G.hp[id]=libre||x===undefined?1:x<=0?.3:Math.min(1,x+.25)})}
 else{G.hp=null;G.yb=r.yb}
 return r.win}
function offline(G,away){
 R.farmFor(G,away);
 var tm=R.fightTeam(G);
 if(G.stage<=R.cp(G)&&tm.length){var f=C.foeStats(G.stage),a=0;tm.forEach(function(id){a+=C.st(G,id).atk});
  var k;if(P.afkReal){var e=EST(R.gOf(G,tm),G.stage),wp=Math.max(0,Math.min(1,(e.surv-.6)/.6));k=Math.floor(Math.min(away,8*3600)/((e.T*1.35+3)/P.AFK_SLOW)*wp)}else k=Math.floor(Math.min(away,8*3600)/(f.max/(a*3/2.6)+2.5)*P.AFK_SLOW);
  if(k>0){G.gil+=k*P.rew(G.stage,false);R.ac(G,"gilAfk",k*P.rew(G.stage,false));G.kills+=k;R.qCount(G,G.stage,k);R.petKill(G,f,k,1);R.giveXp(G,f,k,tm);R.matDrops(f).forEach(function(d){R.addMat(G,d[0],R.binom(k,d[1]))});R.pzDrop(G,f,k);G.afkK=(G.afkK||0)+k}}
 G.clock+=away}
function sessionStart(G){R.collect(G);G.farm.job=null;if(!G.inStretch)G.hp=null;R.petRecalc(G);R.summon(G);R.treeAll(G);R.equipBest(G);R.crafting(G);R.destroySpare(G);R.sellSurplus(G);R.upgrade(G);
 if(G.best>=30&&!G.npc){G.npc=true;G.q.tut1={st:1}}
 if(G.npc){var pr=function(k,b){return Math.ceil(b*Math.pow(1.08,Math.max(G.stage,G.best)-1))}; /* precio por la etapa más lejana (game.js `price`); compra con límite diario a Daren (ITLIM[1]) */
  var buy=function(k,b){R.itDay(G).b[k]=(R.itDay(G).b[k]||0)+1;G.gil-=pr(k,b);R.ac(G,"gilShop",pr(k,b));G.items[k]++};
  while(G.items.potion<5&&G.gil>=pr('potion',50)&&R.itBuyLeft(G,'potion')>0)buy('potion',50);if(G.items.phoenix<1&&G.gil>=pr('ph',1500)&&R.itBuyLeft(G,'phoenix')>0)buy('phoenix',1500)}
 G.sw=0;G.grind=false;G.fp=PL.farm?R.farmPlan(G):null;
 if(G.fp&&G.best>=30&&R.teamPow(G)<PL.powGate*R.recPow(G.best+1)){G.grind=true;G.gstage=G.fp.n;G.farmS=(G.farmS||0)+1}}
function sessionEnd(G,night){
 G.inStretch=false;if(R.cp(G)>=1){if(G.stage-R.cp(G)>=5&&G.stage<=G.best+1&&!PL.skipStretch)G.inStretch=true;else G.stage=R.cp(G)}
 var hasComp=G.team.some(function(i){return i!==26});
 var nd=R.oreNeed(G),wantGem=G.gems.length<6;
 G.farm.job=null;
 if(G.fp&&!G.inStretch&&G.fp.n<=R.cp(G)){var tmf=R.fightTeam(G),e0=EST(R.gOf(G,tmf),G.fp.n);if(e0.surv>=1.2)G.stage=G.fp.n} // AFK en la etapa que da el material que le falta
 if(PL.mineDay&&(hasComp&&!night||R.cp(G)===0)&&(nd.ore>0||nd.wood>0||wantGem))G.farm.job=nd.wood>0&&G.mats.wood<12?'wood':'ore'}
function stageRec(G,n){return G.stageInfo[n]||(G.stageInfo[n]={n:n,first:G.clock,firstA:G.active,lv0:G.own[26].lv,tries:0,wipes:0,mc:null})}
function act(G,end){
 var c=R.qCur(G),cpv=R.cp(G);
 // entregar misión de Orin si está cumplida y su etapa es accesible
 if(c&&c.o&&c.o.st===2&&c.q.dv<=cpv){var n0=G.stage;G.stage=c.q.dv;G.hp=null;var tries=0;while(c.o.st===2&&tries<8&&G.clock<end){doFight(G,G.stage,G.stage<=cpv?2:1);tries++}
  if(G.stage<=cpv)G.stage=Math.max(G.stage,n0);return}
 if(G.grind){var gs=G.gstage||cpv;G.stage=gs;var t0=G.active;var w=doFight(G,gs,2);G.grindT+=G.active-t0;if(!w){G.gstage=Math.max(1,gs-1)}return}
 if(G.stage<=cpv){G.stage=PL.skipStretch?G.best+1:cpv+1;G.hp=null}
 var n=G.stage,nw=n>G.best,rec=nw?stageRec(G,n):null;
 if(rec&&!rec.gear){var el=R.SLOTS.map(function(s){return G.eq[s]}).filter(Boolean),tm0=R.fightTeam(G),s1=C.st(G,26),s0=C.st({own:G.own,eqb:C.eqZero(),petB:G.petB,petSub:G.petSub,trB:G.trB},26);rec.gear={n:el.length,r:el.map(function(p){return p.r}),l:el.map(function(p){return p.l}),src:el.map(function(p){return p.t.charAt(0)==="q"&&p.t.charAt(2)==="_"?"orin":"taller"}),atk:s1.atk/s0.atk-1,hp:s1.hp/s0.hp-1,pet:(G.petB.a||0)+(G.petB.h||0),team:tm0.length}}
 if(rec&&rec.mc===null){rec.mc=mcWin(G,n,300);rec.lvA=G.own[26].lv;rec.team=R.fightTeam(G).length}
 if(rec&&C.bossAt(n)&&PL.bossMc){rec.mcs=rec.mcs||[];rec.mcs.push(mcWin(G,n,150))}
 var w=doFight(G,n,1);
 if(rec)rec.tries++;
 if(w){if(rec){rec.clear=G.clock;rec.clearA=G.active;rec.lv1=G.own[26].lv}G.stage=n+1}
 else{G.wipes++;G.sw++;var c2=R.cp(G);if(rec)rec.wipes++;G.stage=c2+1;G.hp=null;if(G.sw>=2&&c2>=1){G.grind=true;G.fp=PL.farm?R.farmPlan(G):null;G.gstage=G.fp?Math.min(G.fp.n,G.best):c2}}}
function run(opts){opts=opts||{};Object.assign(PL,opts.pl||{});var G=R.newGame({skill:opts.skill});G.grindT=0;G.hp=null;G.yb=null;var target=opts.target||30,maxD=opts.days||60;
 for(var d=0;d<maxD&&G.best<target;d++)for(var si=0;si<PL.hours.length&&G.best<target;si++){var s=(d*24+PL.hours[si])*3600;if(s>G.clock)offline(G,s-G.clock);G.clock=Math.max(G.clock,s);
  sessionStart(G);var end=G.clock+PL.sess*60;var guard=0;while(G.clock<end&&G.best<target&&guard++<500)act(G,end);sessionEnd(G,si===PL.hours.length-1)}
 return G}
module.exports={run:run,PL:PL,mcWin:mcWin};
