// COMBATE REAL (2026-12-02): carga el game.js de verdad con un RELOJ VIRTUAL (setTimeout/Date/performance falsos) y un DOM falso,
// y hace pelear al juego en modo VISIBLE (con sus animaciones y tiempos) o OCULTO, en AUTOMÁTICO (sin críticos ni esquivas, sin objetos).
// Sirve para comprobar que el combate del simulador (core.js fight) da lo mismo que el del juego con el mismo equipo/árbol/mascotas.
// Uso: var RF=require('./real.js')(); RF.fight(g,n,{visible:true}) con g = R.gOf(G) del simulador → {win,t}
'use strict';
var fs=require('fs'),vm=require('vm'),path=require('path');
function fake(){var f=function(){return fake()};return new Proxy(f,{get:function(t,k){if(k===Symbol.toPrimitive)return function(){return 0};if(k==='length')return 0;if(k==='then')return undefined;return fake()},set:function(){return true},apply:function(){return fake()},construct:function(){return fake()},has:function(){return true}})}
function elp(props){var b=fake();return new Proxy(b,{get:function(t,k){if(k in props)return props[k];return b[k]},set:function(t,k,v){props[k]=v;return true},has:function(){return true}})}
module.exports=function(){
 var TEAM=[],FOE=null,ELS={};
 function allyEl(id){return ELS[id]||(ELS[id]=elp({dataset:{id:String(id)},tagName:'DIV',isConnected:true}))}
 var doc=elp({getElementById:function(i){if(i==='foe')return FOE;if(i==='allies')return elp({children:TEAM.map(allyEl)});return fake()},hidden:false,querySelector:function(){return fake()},querySelectorAll:function(){return []},getAnimations:function(){return []},createElement:function(){return fake()},body:fake()});
 var VT=1e12,Q=[],QN=0;
 function sT(f,ms){var id=++QN;Q.push({id:id,at:VT+(+ms||0),f:f});return id}
 function cT(id){Q=Q.filter(function(x){return x.id!==id})}
 var RD=Date;function VD(){if(arguments.length)return new (Function.prototype.bind.apply(RD,[null].concat([].slice.call(arguments))))();return new RD(VT)}VD.now=function(){return VT};VD.prototype=RD.prototype;VD.UTC=RD.UTC;VD.parse=RD.parse;
 var src=fs.readFileSync(path.join(__dirname,'..','..','src','game.js'),'utf8'),marker="\ninit();\n})();",i=src.indexOf(marker);
 src=src.slice(0,i)+"\nglobalThis.__G=function(n){return eval(n)};\n})();"+src.slice(i+marker.length);
 var ctx={document:doc,navigator:{userAgent:'node',vibrate:function(){}},localStorage:{getItem:function(){return null},setItem:function(){},removeItem:function(){}},Image:function(){return fake()},performance:{now:function(){return VT}},
  console:{log:function(){},error:function(e){if(process.env.RDEBUG)console.error(e)},warn:function(){}},setTimeout:sT,setInterval:function(){return 0},clearTimeout:cT,clearInterval:function(){},requestAnimationFrame:function(){return 0},addEventListener:function(){},matchMedia:function(){return{matches:false,addEventListener:function(){}}},
  Math:Math,JSON:JSON,Date:VD,Object:Object,Array:Array,String:String,Number:Number,parseFloat:parseFloat,parseInt:parseInt,isNaN:isNaN,Promise:Promise,Set:Set,Map:Map,Error:Error,RegExp:RegExp,AudioContext:function(){return fake()},screen:{},location:{href:''},Audio:function(){return fake()}};
 ctx.window=ctx;ctx.self=ctx;ctx.globalThis=ctx;vm.createContext(ctx);
 vm.runInContext(fs.readFileSync(path.join(__dirname,'..','..','src','sprites.js'),'utf8'),ctx);
 try{vm.runInContext(src,ctx,{filename:'game.js'})}catch(e){if(!ctx.__G)throw e}
 var E=ctx.__G;
 function run(ms){var end=VT+ms;while(true){Q.sort(function(a,b){return a.at-b.at||a.id-b.id});if(!Q.length||Q[0].at>end)break;var x=Q.shift();VT=Math.max(VT,x.at);try{x.f()}catch(e){if(process.env.RDEBUG)console.error(e)}}VT=end}
 // g = estado del simulador (R.gOf): own, team, eqb (Kuro), eqbs (Valerius/Lyra), petB, petSub, trB, tq
 function fight(g,n,o){o=o||{};Q=[];TEAM=g.team.slice();ELS={};FOE=elp({dataset:{},tagName:'DIV',firstChild:elp({dataset:{},tagName:'DIV'}),style:{}});
  E('(function(g,n,vis,o_best){S=fresh();AH={};YB={};TGA={};PSN={};STN={};CQ={};TGE=0;BF={};HT={};SHL={};FOT={};ICE=0;PROV=0;BRK=0;PVA=false;busy=false;gen++;cmdFor=null;vict=0;lose=0;INC=null;tutPause=false;TCW=null;BSPD=1;SPD=1;'+
   'S.hero="Kuro";["tutCard","tutPsn","tutAuto","tutCrit","tutCp","cineB","tutInc","tutUp"].forEach(function(k){S[k]=1});S.own={};Object.keys(g.own).forEach(function(i){if(g.team.indexOf(+i)>-1)S.own[i]={lv:g.own[i].lv,xp:0}});S.team=g.team.slice();S.stage=n;S.best=Math.max(n,o_best);S.auto=true;S.tq=JSON.parse(JSON.stringify(g.tq||{}));'+
   'eqSk=function(id){return (S.tq[id]||[]).slice(0,4)};eqBonus=function(id){var q=id===26?g.eqb:(g.eqbs&&g.eqbs[id]);return q?Object.assign({a:0,h:0,fa:0,fh:0,d:0,v:0,c:0,pc:0,sa:0},q):{a:0,h:0,fa:0,fh:0,d:0,v:0,c:0,pc:0,sa:0}};'+
   'petBonus=function(){return Object.assign({a:0,h:0,d:0,v:0,c:0,t:0},g.petB||{})};petSub=function(){return g.petSub||{a:0,h:0}};var T0={a:0,h:0,d:0,v:0,c:0,pc:0,seg:0};trBonus=function(id){return Object.assign({},T0,(g.trB&&g.trB[id])||{})};'+
   'gemsOf=function(){return []};render=function(){};imgSet=function(){};hdn=function(){return !vis};spawn();initHP();})')(o.g||g,n,!!o.visible,o.best||n);
  var t=0,lim=(o.limit||900)*1000;
  while(t<lim){run(100);t+=100;var vv=E('vict'),ll=E('lose');if(vv||ll)return{win:!!vv,t:t/1000};try{E('tick(.1)')}catch(e){if(process.env.RDEBUG)console.error(e)}
   var al=E('team().some(alive)');if(!al){run(3000);return{win:false,t:t/1000}}}
  return{win:false,t:t/1000,timeout:true}}
 return{fight:fight,E:E}};
