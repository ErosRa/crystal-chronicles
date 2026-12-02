var PY=require('./play.js'),C=require('./core.js');
var N=+(process.argv[2]||30),target=+(process.argv[3]||30),opts=JSON.parse(process.argv[4]||'{}');
var PL=require('./play.js').PL;PL.bossMc=true;var grind=[],act=[],bf=[],bl=[],bt=[],sw=[];var M=[10,20,30,35,40,50,60].filter(function(x){return x<=target}),res={},norm=[],boss=[],stuck=0,afk=[],pots=[],pet=[];
function med(a){a=a.slice().sort(function(x,y){return x-y});return a.length?a[Math.floor(a.length/2)]:NaN}
function pct(a,p){a=a.slice().sort(function(x,y){return x-y});return a.length?a[Math.floor(a.length*p)]:NaN}
for(var i=0;i<N;i++){var G=PY.run(Object.assign({target:target,days:60},opts));if(G.best<target)stuck++;
 M.forEach(function(m){var r=G.stageInfo[m];res[m]=res[m]||{d:[],a:[],lv:[],wait:[]};if(r&&r.clear){res[m].d.push(r.clear/86400);res[m].a.push(r.clearA/3600);res[m].lv.push(r.lvA);res[m].wait.push((r.clear-r.first)/3600)}});
 Object.keys(G.stageInfo).forEach(function(n){var r=G.stageInfo[n];(C.bossAt(+n)?boss:norm).push(r.mc)});
 pots.push(G.items.potion);grind.push(G.grindT/60);act.push(G.active/3600);
 [10,20,30,35,40,50].forEach(function(b){var r=G.stageInfo[b];if(r&&r.mcs){bf.push(r.mcs[0]);bl.push(r.mcs[r.mcs.length-1]);bt.push(r.mcs.length)}var wz=0;for(var j=b===35?31:b-9;j<=b;j++)if(G.stageInfo[j])wz+=G.stageInfo[j].wipes;if(G.stageInfo[b])sw.push(wz)});}
console.log('jugadores',N,'atascados',stuck);
M.forEach(function(m){var r=res[m];console.log('etapa',m,'dia med',med(r.d).toFixed(1),'(p10-p90',pct(r.d,.1).toFixed(1)+'-'+pct(r.d,.9).toFixed(1)+')','horas activas med',med(r.a).toFixed(1),'lv héroe al llegar',med(r.lv),'espera en el jefe (h reales) med',med(r.wait).toFixed(1),'p90',pct(r.wait,.9).toFixed(1))});
function hist(a){var b=[0,0,0,0,0];a.forEach(function(x){b[Math.min(4,Math.floor(x*5))]++});return b.map(function(x){return (x/a.length*100).toFixed(0)+'%'}).join(' ')}
console.log('normales: ganar a la 1ª (0-20,20-40,40-60,60-80,80-100%):',hist(norm),'media',(norm.reduce(function(a,b){return a+b},0)/norm.length*100).toFixed(0)+'%');
console.log('jefes   : ganar a la 1ª:',hist(boss),'media',(boss.reduce(function(a,b){return a+b},0)/boss.length*100).toFixed(0)+'%');
console.log('pociones al final med',med(pots));

function avg(a){return a.reduce(function(x,y){return x+y},0)/a.length}
console.log('jefe: gana 1er intento',(avg(bf)*100).toFixed(0)+'%','| en el intento que lo gana (preparado)',(avg(bl)*100).toFixed(0)+'%','| intentos med',med(bt),'| caídas por tramo med',med(sw),'p90',pct(sw,.9));
console.log('minutos de farmeo activo (total) med',med(grind).toFixed(0),'| horas activas totales med',med(act).toFixed(1));
