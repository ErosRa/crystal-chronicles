var C=require('./core.js');var o=JSON.parse(process.argv[2]||'{}');
if(o.flatMul){require('./prog.js').setFlat(o.flatMul);delete o.flatMul}
if(o.petX){var x=o.petX;o.petS={lobo:[30,100,200,350,550,800].map(function(v){return v*x}),jabali:[30,100,200,350,550,800].map(function(v){return v*x}),alfa:[30,100,200,350,550,800].map(function(v){return v*x})};delete o.petX}
C.setP(o);var PY=require('./play.js');PY.PL.bossMc=true;var N=+(process.argv[3]||20),R={};
for(var i=0;i<N;i++){var G=PY.run({target:50,days:30});[10,20,30,35,40,50].forEach(function(b){var r=G.stageInfo[b];if(r&&r.mcs){R[b]=R[b]||[[],[],[]];R[b][0].push(r.mcs[0]);R[b][1].push(r.mcs[r.mcs.length-1]);R[b][2].push((r.clear-r.first)/3600)}})}
function a(x){return (x.reduce(function(p,q){return p+q},0)/x.length*100).toFixed(0)+'%'}
Object.keys(R).forEach(function(b){console.log('jefe',b,'1er intento',a(R[b][0]),'preparado',a(R[b][1]),'espera h med',R[b][2].sort(function(x,y){return x-y})[Math.floor(R[b][2].length/2)].toFixed(1))});
