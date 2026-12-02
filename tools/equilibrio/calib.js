// Busca, para cada etapa clave, el multiplicador de FUERZA DEL CLAN (vida y daño) con el que el equipo recomendado gana el objetivo.
'use strict';
process.argv[2]=JSON.stringify({n:1,cases:[]});
var C=require('./core.js'),R=require('./prog.js');
var U=require('./umbral_lib.js');
var A=JSON.parse(process.argv[3]||'{}');
var ST=A.st||[[31,'rec',{26:[1,18],24:[1,18],25:[1,18]},'bajo',{26:[0,10],24:[0,10],25:[0,10]},.8],[35,'rec',{26:[2,25],24:[2,25],25:[2,25]},'bajo',{26:[1,20],24:[1,20],25:[1,20]},.6],[39,'rec',{26:[3,33],24:[2,28],25:[2,28]},'bajo',{26:[1,20],24:[1,20],25:[1,20]},.75],[40,'rec',{26:[3,34],24:[2,28],25:[2,28]},'bajo',{26:[2,28],24:[2,28],25:[2,28]},.6],[45,'rec',{26:[3,38],24:[3,34],25:[3,34]},'bajo',{26:[2,30],24:[2,30],25:[2,30]},.8],[49,'rec',{26:[3,40],24:[3,36],25:[3,36]},'bajo',{26:[2,30],24:[2,30],25:[2,30]},.7],[50,'rec',{26:[4,42],24:[3,38],25:[3,38]},'bajo',{26:[3,40],24:[3,40],25:[3,40]},.6]];
var out={};
ST.forEach(function(c){var n=c[0],lo=1,hi=12,T={};for(var it=0;it<9;it++){var m=Math.sqrt(lo*hi);C.P.CLK={30:1};C.P.CLK[n]=m;C.P.CLK[n+.001]=m;var w=U.rate(n,c[2],A.N||80).w;if(w>c[5])lo=m;else hi=m}
 var m=Math.sqrt(lo*hi);C.P.CLK={30:1};C.P.CLK[n]=m;var a=U.rate(n,c[2],150),b=U.rate(n,c[4],150);out[n]=+m.toFixed(2);
 console.log('etapa',n,'multiplicador',m.toFixed(2),'| recomendado gana',Math.round(a.w*100)+'% (poder '+a.pow+')','| equipo bajo gana',Math.round(b.w*100)+'% (poder '+b.pow+')')});
console.log(JSON.stringify(out));
