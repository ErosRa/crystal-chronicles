var C=require('./core.js');var o=JSON.parse(process.argv[2]||'{}');
if(o.xpMul){var m=o.xpMul;o.kLv=function(l){return (4.8+.4*l)*m};delete o.xpMul}
if(o.petS){}
C.setP(o);process.argv.splice(2,1);require('./batch.js');
