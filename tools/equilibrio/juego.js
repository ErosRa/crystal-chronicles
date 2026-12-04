// Carga el game.js REAL (sin navegador, con un DOM falso) y deja leer cualquier variable del juego: G('MIDA'), G('RCP')…
// Sirve para comprobar que el simulador usa EXACTAMENTE los mismos números y tablas que el juego (ver comprobar.js).
'use strict';
var fs=require('fs'),vm=require('vm'),path=require('path');
function fake(){var f=function(){return fake()};return new Proxy(f,{get:function(t,k){if(k===Symbol.toPrimitive)return function(){return 0};if(k==='length')return 0;if(k==='then')return undefined;if(k==='style'||k==='dataset'||k==='classList')return fake();return fake()},set:function(){return true},apply:function(){return fake()},construct:function(){return fake()},has:function(){return true}})}
function load(file){
 var src=fs.readFileSync(file||path.join(__dirname,'..','..','src','game.js'),'utf8').replace(/\r\n/g,'\n'); // en el PC con Windows los saltos de línea son CRLF (2026-12-03)
 // el primer IIFE termina con «init();\n})();»: se cambia init() por la salida de la función de lectura (eval directo dentro del IIFE)
 var marker="\ninit();\n})();";var i=src.indexOf(marker);if(i<0)throw new Error('game.js: no encuentro el final del IIFE (init();)');
 src=src.slice(0,i)+"\nglobalThis.__G=function(n){return eval(n)};\n})();"+src.slice(i+marker.length);
 var doc=fake(),ctx={document:doc,window:null,navigator:{userAgent:'node',vibrate:function(){}},localStorage:{getItem:function(){return null},setItem:function(){}},Image:function(){return fake()},performance:{now:function(){return Date.now()}},
  console:console,setTimeout:function(){return 0},setInterval:function(){return 0},clearTimeout:function(){},clearInterval:function(){},requestAnimationFrame:function(){return 0},addEventListener:function(){},matchMedia:function(){return{matches:false,addEventListener:function(){}}},Math:Math,JSON:JSON,Date:Date,Object:Object,Array:Array,String:String,Number:Number,parseFloat:parseFloat,parseInt:parseInt,isNaN:isNaN,Promise:Promise,Set:Set,Map:Map,Error:Error,RegExp:RegExp,AudioContext:function(){return fake()},screen:{},location:{href:''},Audio:function(){return fake()}};
 ctx.window=ctx;ctx.self=ctx;ctx.globalThis=ctx;vm.createContext(ctx);
 var sp=path.join(__dirname,'..','..','src','sprites.js');if(fs.existsSync(sp))vm.runInContext(fs.readFileSync(sp,'utf8'),ctx,{filename:'sprites.js'});
 try{vm.runInContext(src,ctx,{filename:'game.js'})}catch(e){if(!ctx.__G)throw e}
 if(!ctx.__G)throw new Error('game.js no llegó al final (el DOM falso no bastó)');
 return ctx.__G}
module.exports=load;
if(require.main===module){var G=load();console.log('NHP',G('NHP'),'MIDA',G('MIDA'),'ULTM',G('ULTM'),'SHM',G('SHM'),'PRRED',G('PRRED'),'RCP',G('RCP').length)}
