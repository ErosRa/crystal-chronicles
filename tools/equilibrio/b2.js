var C=require('./core.js');var o=JSON.parse(process.argv[2]||'{}');
if(o.xpMul){var m=o.xpMul;o.kLv=function(l){return (4.8+.4*l)*m};delete o.xpMul}
if(o.flatMul){require('./prog.js').setFlat(o.flatMul);delete o.flatMul}
if(o.petX){var x=o.petX;o.petS={lobo:[30,100,200,350,550,800].map(function(v){return v*x}),jabali:[30,100,200,350,550,800].map(function(v){return v*x}),alfa:[30,100,200,350,550,800].map(function(v){return v*x})};delete o.petX}
C.setP(o);process.argv.splice(2,1);require('./batch.js');
