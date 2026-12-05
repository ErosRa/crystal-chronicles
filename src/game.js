(function(){
var RN=["Común","Poco común","Raro","Épico","Legendario"];
var RB=[[4,30],[7,50],[12,80],[20,130],[35,220]];
var RF={B:[1,1],T:[.7,1.5],D:[1.35,.75],H:[.6,1.1]};
var RW=[60,25,10,4,1];
var CH=[];
CH[24]=["Valerius","#d8dbe8|#f2c9a0|#2a3560|#d8b04a|long|katana|#9a8aff|#5a2a6a",4,"D"];
CH[26]=["Kuro","#1a1a24|#e0b090|#1a1a24|#d8b04a|short|katana|#6ab4ff",4,"D"];
CH[25]=["Lyra la celestial","#2a3a8a|#f2c9a0|#2a3a8a|#d8b04a|long|staff|#7be0a0",4,"H"];

var SC={},EC={};
function fin(cv){
 var x=cv.getContext("2d"),w=cv.width,h=cv.height,a=x.getImageData(0,0,w,h).data,o=[],i,y,u;
 for(i=0;i<w*h;i++)o[i]=a[i*4+3]>128;
 x.setTransform(1,0,0,1,0,0);x.fillStyle="#140c28";
 for(y=0;y<h;y++)for(u=0;u<w;u++){i=y*w+u;if(o[i])continue;
  if((u>0&&o[i-1])||(u<w-1&&o[i+1])||(y>0&&o[i-w])||(y<h-1&&o[i+w]))x.fillRect(u,y,1,1)}
 return cv.toDataURL();
}
function pic(k,r){
 var key=k+r;
 if(!SC[key]){
  var p=k.split("|"),cv=document.createElement("canvas");cv.width=cv.height=18;var x=cv.getContext("2d");x.translate(1,1);
  var R=function(a,b,w,h,c){x.fillStyle=c;x.fillRect(a,b,w,h)};
  var H=p[0],Sk=p[1],O=p[2],A=p[3],st=p[4],W=p[5].split(","),C=p[6],D="#2a2438";
  if(r===4){R(2,1,12,14,"rgba(255,226,120,.28)");R(1,3,14,10,"rgba(255,226,120,.28)")}
  if(r>=2)R(3,7,10,8,p[7]||A);
  if(st==="long"){R(4,2,1,8,H);R(11,2,1,8,H)}
  R(5,12,2,3,D);R(9,12,2,3,D);R(5,15,3,1,A);R(8,15,3,1,A);
  R(4,7,8,5,O);R(4,7,1,5,"rgba(255,255,255,.2)");R(11,7,1,5,"rgba(0,0,0,.28)");R(4,11,8,1,A);R(3,8,1,3,O);R(12,8,1,3,O);R(3,11,1,1,Sk);R(12,11,1,1,Sk);
  if(r>=3){R(3,7,2,2,A);R(11,7,2,2,A)}
  R(5,2,6,5,Sk);R(7,6,2,1,"rgba(150,60,60,.6)");
  if(st==="short"||st==="long"){R(5,1,6,2,H);R(6,1,2,1,"rgba(255,255,255,.35)")}
  if(st==="spiky"){R(5,1,6,2,H);R(4,0,2,2,H);R(7,0,2,1,H);R(10,0,2,2,H);R(5,1,1,1,"rgba(255,255,255,.35)")}
  if(st==="hood"){R(4,1,8,3,O);R(4,4,1,3,O);R(11,4,1,3,O)}
  if(st==="helm"){R(5,1,6,3,"#b8bfd0");R(4,2,1,4,"#b8bfd0");R(11,2,1,4,"#b8bfd0");R(7,0,2,1,A);R(5,1,6,1,"rgba(255,255,255,.35)")}
  if(st==="hat"){R(3,2,10,1,O);R(5,0,6,2,O);R(5,0,6,1,"rgba(255,255,255,.25)")}
  R(6,4,1,1,"#111");R(9,4,1,1,"#111");
  W.forEach(function(w){
   if(w==="sword")R(13,1,1,10,C),R(12,10,3,1,A);
   if(w==="bigsword")R(13,0,2,11,C),R(12,10,4,1,A);
   if(w==="katana")R(14,0,1,12,C),R(13,11,3,1,A);
   if(w==="spear")R(14,0,1,15,"#8a5a2b"),R(13,0,3,2,C);
   if(w==="staff")R(14,2,1,12,"#8a5a2b"),R(13,0,3,3,C);
   if(w==="dagger")R(13,8,1,3,C);
   if(w==="bow")R(13,3,2,1,"#8a5a2b"),R(13,10,2,1,"#8a5a2b"),R(13,4,1,6,"#8a5a2b"),R(14,4,1,6,"#ddd");
   if(w==="book")R(12,8,3,3,C);
   if(w==="shield")R(0,7,4,5,C),R(1,8,2,3,A);
   if(w==="gun")R(12,9,4,2,"#555"),R(15,9,1,2,C);
   if(w==="fist")R(11,10,3,3,A),R(2,10,3,3,A);
  });
  SC[key]=fin(cv);
 }
 return '<img class="px" alt="" src="'+SC[key]+'">';
}
var NORMALS=[
{p:["......","......","..cccc",".caaaa","caaaaa","aaaeaa","aaapaa","aaaaaa","aaaamm","abbbbb",".bbbbb","......"],c:["#4ec06a","#27803f","#a8f0b8","#2a5a35"]},
{p:["......","bb....","bbb..b","bbbbbb","bbbbba","bbbaea",".bbapa","..b.am","....aa","......","......","......"],c:["#8a6fd0","#4a3a80","#bba8ff","#ff5a5a"]},
{p:["......",".bb...",".bab..",".baaaa","..aaaa","..aeaa","..apaa","..aacc","..accp","..aamm","...aaa","......"],c:["#9096b0","#4a4f68","#d0d4e8","#fff"]},
{p:["....mm","...mmm","..baaa",".baaaa",".baaaa","baaeaa","baapaa","baaaaa",".baacc","..baac","...bbb","......"],c:["#ff6a1a","#8a1a0a","#ffd24a","#ffe680"]},
{p:["......","..cccc",".caaaa","caaaaa","aaaaaa","aappaa","aappaa","aaaaaa","aaaapp","aaaaaa","a.aa.a","......"],c:["#e8f0ff","#9ab0e0","#ffffff","#111"]},
{p:["bb....","bab...","baaaaa","baaaaa","aaeaaa","aapaaa","aaaccc","aacccc","aaccpp","baacmm","bbaaaa",".bbbbb"],c:["#8a93a3","#444b5a","#d6dbe6","#e0525a"]},
{p:["......","bbbbbb","baaaaa","aaaaaa","aaeaaa","aapaaa","aaaccc","aaccpc","ammccc","baaccc","bbaaaa",".bbbbb"],c:["#8a5a3a","#4a2c1a","#e8d8a8","#f4ecd0"]},
{p:["...bbb","..baaa",".baaaa","baaeaa","baapaa",".baaaa","..baam","...bam",".baaaa","bacaca","baaaaa",".bbbbb"],c:["#5aa04a","#2a5a2a","#c8e070","#e0405a"]},
{p:["b.....","bb....",".bbbbb","..baaa",".baama","bbaaam","b.baaa","..bbaa",".b.baa","b..bba","....bb","......"],c:["#3a2a4e","#15101e","#c0a0ff","#ff4a4a"]},
{p:["bbb...","bab...","baaaaa","baaaaa","aaeaaa","aapaaa","aaaccc","aacccc","aacppp","baaccc","bbaaaa","bbbbbb"],c:["#7a4a2a","#3a2210","#d0a070","#d0a070"]}];
var BOSSES=[
{p:[".m......",".mm.....","..mbbbbb","..baaaaa",".baaaaaa",".baaeaaa",".baapaaa",".baaaaaa","..bacccc","..baccpc","..baammm","...baaaa","....bbbb",".....bbb","......bb","........"],c:["#c0392b","#6a1a1a","#f0a060","#fff2b0"]},
{p:["........","..bbbbbb",".baaaaaa",".baaaaaa",".baaeaaa",".baapaaa",".baaaaaa","..bbbbbb","bbaaaaaa","baaaaacc","baaaammm","baaaammm","baaaaaaa",".bbaaaaa","..baaaaa","..bbbbbb"],c:["#8a8f9a","#444a58","#c0c6d0","#ffb030"]},
{p:["........","...bbbbb","..baaaaa",".baaaaaa",".baacaaa",".baaaaaa",".baaeaaa",".baapaaa",".baaaaaa","..baaamm","..bbaaaa",".b.baa.b","b..b.b.b","b.b..b.b","bb.b..b.",".b.b.b.."],c:["#7a3ad0","#3a1a70","#c8a0ff","#ff6ab0"]},
{p:["bb......","bab.....","bab.....","baaaaaaa","baaaaaaa","baaaaaaa","baaeaaaa","baapaaaa","baaaaccc","baaacccc","baacccpp","baacceee","bbaaaaaa","bbbaaaaa",".bbbbbbb","..bb.bb."],c:["#5a6070","#262a36","#c8d0e0","#ffd24a"]},
{p:["m.......","mm......","bmbbbbbb","baaaaaaa","baaaaaaa","baaaaamm","baaeaaaa","baapaaaa","baaaaaaa","baaaaccc","baacccpp","baaceeee","bbaaaaaa","bbmaaaaa",".bbbbbbb","..bb.bb."],c:["#4a2a6a","#1a0a2a","#b050ff","#ff3a8a"]}];
function enemyImg(k,bs){
 var key=k+(bs?"b":"");
 if(!EC[key]){
  var E=bs?BOSSES[k]:NORMALS[k],n=bs?16:12,cv=document.createElement("canvas");cv.width=cv.height=n+2;
  var x=cv.getContext("2d");x.translate(1,1);
  E.p.forEach(function(row,y){
   var full=row+row.split("").reverse().join("");
   for(var i=0;i<n;i++){var col={a:E.c[0],b:E.c[1],c:E.c[2],m:E.c[3],e:"#fff",p:"#111"}[full[i]];if(col){x.fillStyle=col;x.fillRect(i,y,1,1)}}
  });
  EC[key]=fin(cv);
 }
 return '<img src="'+EC[key]+'" alt="enemigo" onerror="this.outerHTML=&quot;👾&quot;">';
}
var foeKey="";
function enKey(k,b){return b?(k===3?"alfa":k===4?"bestia":k===5?"jabali_alfa":k===6?"murcielago_alfa":null):(k===5||k===2)?"lobo":k===6?"jabali":k===1?"murcielago":k===7?"serpiente":k===8?"arana":k===9?"oso":null}
function reach(){var f=$("foe"),im=f&&f.firstChild,s=im&&im.dataset&&im.dataset.sp?EN[im.dataset.sp]:null;return s&&s.r?s.r*($("arena").clientWidth>=480?10:7)/7:0}
function enSp(k,b){var n=enKey(k,b);return n?EN[n]:null}
Object.keys(EN).forEach(function(n){[].concat(EN[n].i,EN[n].a).forEach(function(u){new Image().src=u})});
var ESEQ=[0,1,2,3,2,1];
function enAnim(){var fo=$("foe"),im=fo&&fo.firstChild;if(!im||!im.dataset||!im.dataset.sp||im.dataset.atk)return;
 var u=EN[im.dataset.sp].i[ESEQ[Math.floor(GT()/((EN[im.dataset.sp].ts||220)*(ICE>0?1/ICEM:1)))%ESEQ.length]];if(im.getAttribute("src")!==u)im.src=u}
function setFoe(){
 var F=curFoe(),v=F.v,b=F.b,k=F.k,cyc=F.cyc,sc=$("arena").clientWidth>=480?10:7,key=v+"|"+b+"|"+k+"|"+cyc+"|"+sc,lbl=F.name+"\nNv "+F.lv;
 var f=$("foe");
 if(key===foeKey){var en=f.querySelector(".ename");if(en&&en.textContent!==lbl)en.textContent=lbl;return}foeKey=key;
 var im;f.dataset.v=v?"1":"";if(v){f.innerHTML='<img src="'+VIMG.idle+'" alt="Valerius">';im=f.firstChild;im.style.scale="-1 1"}else{var sp=enSp(k,b);f.innerHTML=sp?'<img src="'+sp.i[0]+'" alt="'+F.name+'" data-sp="'+enKey(k,b)+'">':enemyImg(k,b);im=f.firstChild}
 if(v){im.style.width="auto";im.style.height=(sc>=10?210:150)+"px"}else{var sp2=enSp(k,b);im.style.width=(sp2?sp2.w*.135*sc*(sp2.m||1):(b?18:14)*sc)+"px";im.style.height="auto";if(sp2&&sp2.ox)im.style.marginRight=(-sp2.ox*.135*sc*(sp2.m||1))+"px"}im.style.filter="hue-rotate("+cyc*55+"deg) "+((im.dataset.sp==="alfa"||im.dataset.sp==="jabali_alfa"||im.dataset.sp==="murcielago_alfa"||im.dataset.sp==="bestia")?"drop-shadow(0 0 9px rgba(150,70,255,.95)) drop-shadow(0 0 3px rgba(255,60,60,.7))":"drop-shadow(0 0 5px rgba(255,255,255,.6))")+" drop-shadow(0 6px 0 #0006)";if(!im.dataset.sp)bob(im,1300);if((im.dataset.sp||"").slice(-4)==="alfa"){var hb="hue-rotate("+cyc*55+"deg) ";A(im,[{filter:hb+"drop-shadow(0 0 8px rgba(150,70,255,.9)) drop-shadow(0 0 3px rgba(255,60,60,.6)) drop-shadow(0 6px 0 #0006)"},{filter:hb+"drop-shadow(0 0 17px rgba(170,90,255,1)) drop-shadow(0 0 6px rgba(255,60,60,.95)) drop-shadow(0 6px 0 #0006)"}],1500,{iterations:Infinity,direction:"alternate",easing:"ease-in-out"})} /* aura del alfa que PULSA (2026-11-30) */f.insertAdjacentHTML("beforeend",'<span class="ename">'+lbl+'</span>');if(sp2&&sp2.lx!==undefined){var en2=f.lastChild,uu=.135*sc*(sp2.m||1);en2.style.top=(sp2.h*uu-272)+"px";en2.style.left=sp2.lx*uu+"px"} /* EN[x].lx (+.h = alto del lienzo), opcionales: el cartel del nombre va arriba del todo de la arena (6 px; arena de 300 de alto, enemigo a 22 del suelo) y a lx px del borde izquierdo del lienzo; la Bestia es tan alta que el cartel normal (encima de la imagen) se salía por arriba */
}
var FOES=["👺","🦇","🐺","🔥","🐍","🦂","👻","🦏"],BOSS=["🐉","🦑","🗿","👹"];
var ZN=[{n:"Selva de los Antiguos",len:30,bg:"assets/img/zone_selva.jpg",gnd:46,c:"#2f9e5a"},{n:"Clan Musaäshi",len:0,bg:"assets/img/zone_clan.jpg",gnd:56,c:"#c0453a"}];
function zoneIx(n){var z=0,a=0;while(z<ZN.length-1&&ZN[z].len&&n>a+ZN[z].len){a+=ZN[z].len;z++}return z}
function zoneStart(z){var a=1,i;for(i=0;i<z;i++)a+=ZN[i].len;return a}
var $=function(i){return document.getElementById(i)};
var S,eHP,tHP,dirty=true,lastRes=[];
function fresh(){return{route:[],lpR:0,chW:0,scr:{wood:0,ore:0},bst:{wood:0,ore:0},itd:{},mer:{},tr:{},tq:{},trNew:0,tutIncB:0,tutMkt:0,tutHeal:0,tutSk:0,tutCs:0,tutLp:0,inc:{d:"",n:0,mx:0,u:{},done:{}},tutInc:0,tutUp:0,cineB:0,gil:350,cry:3,stage:1,best:0,loop:false,npc:0,npcSeen:0,mt:0,eqq:[],gems:[],gnu:0,gs:{},q:{},kills:0,pulls:0,pity:0,own:{},team:[],items:{potion:3,ultra:1,panacea:1,elixir:1,antidote:2,phoenix:1},auto:false,fast:false,eq:{},eqc:{},bag:[],nu:0,pets:{},petEq:"",mute:{},dev:0,petNew:0,tutCrit:0,farm:{wood:{id:null,t:Date.now(),acc:0,store:0},ore:{id:null,t:Date.now(),acc:0,store:0,frag:0}},farmLv:{},mats:{wood:0,ore:0},hero:"",sk:{},tutSum:0,tutCard:0,tutEq:0,tutCp:0,tutAuto:0,au:{},tutPsn:0,tutAcero:0,tutEsq:0,tutGem:0,orinT:0,unl:{},unlM:2,gq:[],tutBag:0,tutPet:0,sumNew:0,t:Date.now()}}
function cleanOwn(){trMigrate();Object.keys(S.own).forEach(function(k){if(!CH[k])delete S.own[k];else delete S.own[k].rad}); /* Radiante eliminado (2026-12-01): se borra de las partidas guardadas */S.team=S.team.filter(function(i){return CH[i]&&S.own[i]});if(S.farm)["wood","ore"].forEach(function(j){var F=S.farm[j];if(F&&F.id!==null&&(F.id!==26||!S.own[F.id])){var o=F.id;F.id=null;if(o!==26&&S.own[o]&&S.team.indexOf(o)<0)S.team.push(o)}});fixTeam()}
function load(){try{var r=localStorage.getItem("crystal-chronicles");if(r){var sv0=JSON.parse(r);S=Object.assign(fresh(),sv0);if(sv0.tutHeal===undefined&&(sv0.best|0)>=1)S.tutHeal=2;if(sv0.tutCs===undefined&&(sv0.pulls|0)>0)S.tutCs=2; /* tutorial de curar con poción (2026-12-04): solo para partidas que aún no han superado la etapa 1 */if(sv0.unlM!==2){S.unlM=0;S.unl=Object.assign({},sv0.unl||{})}delete S.up;delete S.askill;S.items=Object.assign({potion:0,ultra:0,panacea:0,elixir:0,antidote:0,phoenix:0},S.items);var fd=fresh();S.farm=S.farm||{};["wood","ore"].forEach(function(j){S.farm[j]=Object.assign(fd.farm[j],S.farm[j])});S.farmLv=S.farmLv||{};S.eq=S.eq||{};eqMigrate();legacyQ();unlMigrate();if(S.kills>=30)S.tutCrit=1;if(typeof S.petEq!=="string")S.petEq="";if(!Array.isArray(S.route))S.route=[];S.route=S.route.filter(function(n){return n>=1&&n<=cp()});if(!S.route.length)S.lpR=0;if(!S.pets||typeof S.pets!=="object")S.pets={};S.mats=Object.assign({wood:0,ore:0},S.mats);if(typeof S.hero!=="string")S.hero="";if(!S.sk||typeof S.sk!=="object")S.sk={};if(S.sk[26]&&!HSK[S.sk[26][5]])delete S.sk[26];if(!S.best&&S.stage>1)S.best=S.stage-1;S.loop=!!S.loop;if(!S.q||typeof S.q!=="object")S.q={};cleanOwn();setHero();return}}catch(e){}S=fresh();S.verSeen=VERSION;setHero()}
var HDEF="Kuro",HMAX=14;
function esc(t){return String(t).replace(/[&<>"']/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]})}
function cleanName(t){t=String(t||"").replace(/[<>&"`\u0000-\u001f]/g,"").replace(/\s+/g," ").trim().slice(0,HMAX).trim();return t||HDEF}
function setHero(){CH[26][0]=S.hero?cleanName(S.hero):HDEF}
function askName(first){
 var o=document.createElement("div");o.className="ovl";
 o.innerHTML='<div class="win"><h2>'+(first?"¿Cómo se llama tu protagonista?":"Cambiar nombre del protagonista")+'</h2>'+art(26,"p").replace('class="vp"','class="vp" style="height:200px"')+'<p class="dim">Escribe un nombre (máximo '+HMAX+' letras) o deja el que hay.'+(first?" Será también tu apodo en línea (para tus amigos); podrás cambiarlo después.":"")+'</p><input id="hnm" class="hnm" type="text" maxlength="'+HMAX+'" autocomplete="off" spellcheck="false" value="'+esc(S.hero?cleanName(S.hero):HDEF)+'"><div class="sumrow" style="justify-content:center;margin-top:10px"><button class="btn" data-y="1">Aceptar</button>'+(first?"":'<button class="btn" data-y="0">Cancelar</button>')+'</div></div>';
 var inp=o.querySelector("input"),ok=function(){S.hero=cleanName(inp.value);setHero();dirty=true;partyKey="";arenaKey="";o.remove();save();if(!first)log("Tu protagonista ahora se llama "+S.hero+".");else ST0(cardTut,600);render();if(first)try{frLoad()}catch(e){}};
 o.addEventListener("click",function(e){var b=e.target.closest("button");if(!b)return;if(b.dataset.y==="1")ok();else o.remove()});
 inp.addEventListener("keydown",function(e){if(e.key==="Enter"){e.preventDefault();ok()}});
 document.body.appendChild(o);ST(function(){try{inp.focus();inp.select()}catch(e){}},50);
}
var AFKT=0; /* segundos de ausencia acumulados con la pestaña oculta, aún sin cobrar (se descuentan de S.t para no perderlos si se cierra) */
var clNoSave=false; /* true tras elegir la partida de la nube: hasta recargar, nada puede volver a guardar encima (si no, save() pondría S.t=ahora y se perdería el AFK de la nube; 2026-12-04) */
function save(){if(clNoSave)return;try{S.t=Date.now()-AFKT*1000;localStorage.setItem("crystal-chronicles",JSON.stringify(S))}catch(e){}}
function fmt(n){if(n<1000)return n<10&&n%1?n.toFixed(1):Math.floor(n)+"";var s=["","K","M","B","T"],i=0;while(n>=1000&&i<4){n/=1000;i++}return n.toFixed(n<10?2:1)+s[i]}
function st(id){var o=S.own[id],c=CH[id],m=lvM(o.lv||1),f=RF[c[3]],b=RB[c[2]];
 var q=eqBonus(id),pb=petBonus(),ps=petSub(),tr=trBonus(id);
 return{atk:(b[0]*f[0]*m*(1+q.a)+ps.a+q.fa+tr.a)*(1+pb.a),hp:(b[1]*f[1]*m*(1+q.h)+ps.h+q.fh+tr.h)*(1+pb.h),heal:c[3]==="H",def:(dBase(id)+q.d+tr.d)*(1+pb.d),vel:Math.max(VMIN,Math.min(VMAX,(vBase(id)+q.v+tr.v)*(1+pb.v))),cd:CD0+q.c+tr.c,cr:Math.min(100,PC0+q.pc+pb.c*100+tr.pc),sa:q.sa}}
/* Estadísticas nuevas (2026-11-29). Casi no suben con el nivel: dependen del equipo.
 DEFENSA (puntos): reduce el daño directo. Reducción = def/(def+100+8*nivel del atacante), tope 75 %. No afecta a sangrado, veneno ni ataques de % de vida.
 VELOCIDAD (puntos): la barra azul tarda 300/vel segundos (100 = 3 s). Tope VMIN..VMAX.
 DAÑO CRÍTICO (%): bonus del crítico (150 % = x2,5 como antes). PROB. DE CRÍTICO (`cr`, %, base 20): probabilidad de que aparezca el aro del crítico en cada ataque (ver critRoll). Solo aliados. */
var EQ0={a:0,h:0,fa:0,fh:0,d:0,v:0,c:0,pc:0,sa:0},CD0=150,PC0=20,VMIN=40,VMAX=200,RDEF={B:6,T:10,D:3,H:4},RVEL={B:100,T:83,D:115,H:94};
function dBase(id){var o=S.own[id],c=CH[id];return RDEF[c[3]]+c[2]*1.5+((o.lv||1)-1)*.1}
function vBase(id){return RVEL[CH[id][3]]}
function dred(def,L){return Math.min(.75,Math.max(0,def)/(Math.max(0,def)+100+8*L))}
function allyRed(id){return dred(st(id).def,curFoe().lv)}
function foeRed(id){return dred(foeDef()*(BRK>0?1-BRKD:1),S.own[id].lv||1)} /* BRK>0 = defensa rota por el Golpe quebrantador: su defensa vale un 25 % (baja un 75 %) */
/* Enemigos: coef. de defensa y de velocidad por tipo (k de foeOf; jefes aparte). Valores propios de cada bicho para darles personalidad. */
var FDEF_N=[.4,.3,.5,.3,.6,.5,1.2,.6,.8,1.5],FDEF_B=[1.3,2,1,1,1.3,1.3,1],FVEL_N=[.9,1.15,1.12,.9,1.1,1.12,.88,1.05,1,.85],FVEL_B=[1,.85,1,1.15,1,.92,1.15];
function foeDefAt(f,lv){return(f.v?1.2:f.b?FDEF_B[f.k]:FDEF_N[f.k])*(6+lv)}
function foeVelOf(f){var b=f.v?1.1:f.b?(FVEL_B[f.k]||1)*1.14:FVEL_N[f.k]||1;return Math.max(VMIN,Math.min(VMAX,94*b))}
function foeDef(){var f=curFoe();return foeDefAt(f,f.lv)}
function foeVel(){return foeVelOf(curFoe())}
function comps(){return S.team.filter(function(i){return i!==26&&CH[i]&&S.own[i]})}
function fixTeam(){trInit24();trInit25();S.team=(S.own[26]&&!farmOf(26)?[26]:[]).concat(comps().slice(0,2))}
function addComp(id){trInit24();trInit25();var c=comps().filter(function(i){return i!==id});if(c.length>=2)c.length=1;c.push(id);S.team=(S.own[26]&&!farmOf(26)?[26]:[]).concat(c)}
function team(){return S.team.filter(function(i){return S.own[i]})}
function tstats(){var a=0,h=0,rg=0;team().forEach(function(i){var s=st(i);a+=s.atk*bm(i);h+=s.hp;if(s.heal)rg+=s.hp*.02});return{atk:a,hp:h,rg:rg}}
var VAL_ON=false; /* Valerius como enemigo/rival: desactivado (se reactivará más adelante como jefe final) */
var INC=null; /* incursión en curso (null = juego normal); ver «INCURSIONES» más abajo */
function curFoe(){return INC?INC.f:foeOf(S.stage)}
function val(){return !INC&&VAL_ON&&S.stage%15===5}function boss(){return INC?!!INC.f.b:(bossAt(S.stage)||val())}
/* JEFE Y PUNTO DE CONTROL DE LA ETAPA 35 (2026-12-02, idea del usuario): el Murciélago alfa. Además de los jefes de cada 10 etapas, la 35 es jefe y punto de control, para poder dejar farmeando (AFK y x2) el Acero del Clan en el Clan sin esperar al jefe 40. `bossAt(n)` = ¿hay jefe?; `cpAt(n)` = ¿la etapa da punto de control? (5, 35 y cada 10). */
function bossAt(n){return n%10===0||n===35}
function cpAt(n){return n===5||n===35||n%10===0}
var NHP=1.35,NATK=1.6,BHP=2.2,BLVZ=[2,4],BHPN={10:.9,20:2,30:1.5,35:1.1,40:1.2,50:1.3},BATKN={20:1.3,30:1.1}; /* 2026-12-04 (pedido del usuario: «subir dificultad hasta la 30»; el jefe 30 solo se vence bien con TODO el equipo de Orin): vida BHPN 10: .75→.9 · 20: 1,4→2 · 30: .65→1,5 y daño extra del jefe BATKN (nuevo; 20: 1,3 · 30: 1,1; en eAtkOf). Medido con tools/equilibrio/orin30.js (Nv 26, piezas de Orin a Nv 20 de media): jefe 30 con las 13 piezas de Orin ≈65 % a la primera, con 6 ≈18 %, sin Orin ≈10 %. */ /* jefes: nivel extra por zona (Selva +2, Clan +4) y retoque de vida por etapa (20 algo más duro, 30 más blando): equilibrio 2026-11-29 con tools/equilibrio */ /* enemigos normales: +35 % vida y +60 % ataque (equilibrio 2026-11-29: antes se ganaba el 95 % a la primera) */
/* DIFICULTAD CON TRES PERSONAJES (2026-11-30, decisión del usuario): desde la etapa 11 los enemigos normales tienen más daño y vida (MID: etapas 11-30; LATE: 31+, el Clan, bastante más duro para que haya que farmear y fabricar equipo). Entra poco a poco entre la 11 y la 13. No toca jefes (van por BHPN) ni incursiones (usan etapas 4 y 10). */
var MIDA=1.5,MIDH=1.3,LATEA=1.5,LATEH=1.25,LATER=3; /* LATER (2026-12-02, estudio de equilibrio): el extra del Clan (LATE) también entra poco a poco, de MID a LATE entre la 31 y la 33; antes entraba de golpe en la 31 y era un muro (29 % a la primera; ahora ~61 %) */
/* FUERZA DEL CLAN (2026-12-02, pedido del usuario: «el juego empieza en el 30»: para avanzar en el Clan hay que farmear, fabricar y subir equipo; en la 40 varias piezas moradas y en la 50 el protagonista todo legendario). Multiplica vida Y daño de los enemigos de la 31+ (normales y jefes; no las incursiones ni Valerius). CLK por etapa, interpolado (tras la 50 se queda en el de la 50); los jefes llevan además CLKB (al calibrar salía 1,39/1,31/1,48; bajado a 1,2/1,15/1,3 para que el jugador que farmea gane el jefe a la primera ~25 % y preparado ~80 %). Calibrado con `tools/equilibrio/calib.js`: con el equipo recomendado (ver `recPow`) los normales se ganan ~75-85 % a la primera y los jefes ~55-65 %; con una rareza menos, casi nunca. */
var CLK={30:1,31:1.05,35:1.25,39:1.46,40:1.6,45:2.25,49:2.94,50:3.1},CLKB={35:1.2,40:1.15,50:1.3};
function clanK(f){if(!f||f.v||f.xa||f.xh||!(f.n>30))return 1;var n=f.n,ks=Object.keys(CLK).map(Number).sort(function(a,b){return a-b}),i,k=CLK[ks[ks.length-1]];for(i=1;i<ks.length;i++)if(n<=ks[i]){var a=ks[i-1],b=ks[i];k=CLK[a]+(CLK[b]-CLK[a])*(n-a)/(b-a);break}return k*(f.b?(CLKB[n]||1):1)}
function lateK(f,m,l){if(f.b||f.v||!(f.n>10))return 1;if(f.n>30)return m+(l-m)*Math.min(1,(f.n-30)/LATER);return 1+(m-1)*Math.min(1,(f.n-10)/3)}
function eMax(){var f=curFoe();return eMaxOf(f)}
function eMaxOf(f){return HIT_REF*ehpHits(f.lv)*lvM(f.lv)*(f.v?2:f.b?BHP*(BHPN[f.n]||1):NHP)*lateK(f,MIDH,LATEH)*clanK(f)*(f.xh||1)}
function eAtk(){return eAtkOf(curFoe())*(FP>0?.9:1)}
/* PRINCIPIO MÁS DURO (2026-11-30, estudio de equilibrio): los enemigos de nivel 2 a 8 pegan hasta un 60 % más (EARLY por nivel); no toca las incursiones (llevan `xa`) ni los jefes (nivel 12+). */
var EARLY={2:1.25,3:1.5,4:1.6,5:1.55,6:1.25,7:1.1,8:1.1}; /* 2026-12-02 (estudio de equilibrio): 6 y 7 bajan de 1,4/1,25 a 1,25/1,1 porque eran un muro (equipo de 2: protagonista y el aliado invocado al empezar) (62 % y 37 % a la primera; ahora ~78 % y ~50 %) */
function eAtkOf(f){return EHIT*lvM(f.lv)*(f.xa?1:EARLY[f.lv]||1)*Math.min(1,(f.lv+4)/19)*(f.v?.95:f.b?1.1*(BATKN[f.n]||1):NATK)*(1+.5*Math.min(1,Math.max(0,(f.lv-10)/20)))/3*lateK(f,MIDA,LATEA)*clanK(f)*(f.xa||1)}
/* ORO POR VICTORIA (2026-12-01, pedido del usuario): 8 × 1,08 por etapa; los jefes dan ×8 SOLO la primera vez que se vencen (`S.stage>S.best`); repetidos dan lo normal de su etapa (así no compensa farmear jefes). Antes: 8 × 1,15 por etapa (se duplicaba cada 5 etapas) y ×8 siempre; cambiado porque a partir de la etapa 30 sobraba oro (el jefe de la 30 repetido daba >1 millón por hora) y vender materiales era calderilla. */
function rew(){return Math.ceil(10*Math.pow(1.08,S.stage-1)*(boss()&&S.stage>S.best?8:1))}
function spawn(){if(lose){STC(loseT);lose=0;vHide()}if(vict){STC(victT);vict=0;vHide()}eHP=eMax();FB=[];FP=0;RFL={};ICE=0;eUlt=false;eSlam=0;PROV=0;BRK=0;PVA=false;REVU=false;gen++;busy=false;TGE=0;tutCritEnd();team().forEach(function(id){TGA[id]=Math.random()*.35});var f=$("foe");if(f)f.style.visibility="";wandRoll();rumor();bestiaIntro()}
function pick(w){var r=Math.random()*w.reduce(function(a,b){return a+b},0);for(var i=0;i<w.length;i++){r-=w[i];if(r<0)return i}return 0}
function pull(prem){
 var pool=[];CH.forEach(function(c,i){if(i!==26)pool.push(i)});
 /* Sin repetidos mientras te falte alguno (equilibrio 2026-11-29: con repetidos 1 de cada 4 jugadores se quedaba sin Lyra o sin Valerius y atascado en el jefe 20) */
 var mis=pool.filter(function(i){return !S.own[i]});if(mis.length)pool=mis;
 /* INVOCACIONES GUIADAS (2026-12-04, pedido del usuario: con Lyra la etapa 5 cuesta demasiado): la 1.ª invocación SIEMPRE es Valerius y la 2.ª (la que se hace hacia la etapa 10) SIEMPRE Lyra; desde la 3.ª, al azar sin repetidos como antes. Solo cuenta quien aún no ha invocado (S.pulls=0). */
 var id=!S.pulls&&!S.own[24]?24:(S.pulls===1&&S.own[24]&&!S.own[25]?25:pool[Math.floor(Math.random()*pool.length)]),o=S.own[id],isNew=!o;
 if(!o){o=S.own[id]={n:0,lv:Math.max(1,((S.own[26]||{}).lv||1)-2)};if(comps().length<2)S.team.push(id);trInit24();trInit25()} /* 2026-12-04: el compañero recién invocado recibe YA su habilidad (antes: hasta recargar el juego no tenía ninguna) */
 o.n++;S.pulls++;dirty=true;if(id===25)giveStaff();
 return{id:id,isNew:isNew}
}
function doPull(n,prem){lastRes=[];for(var i=0;i<n;i++)lastRes.push(pull(prem));
 var best=Math.max.apply(null,lastRes.map(function(r){return CH[r.id][2]}));
 log(best>=3?"¡Gran invocación!":"Invocación completada.");fitTeam();render()}
function log(m){$("log").textContent=m}
function card(id,extra){
 var c=CH[id],o=S.own[id],stars=o?"★".repeat(Math.min(o.n,6)-1):"";
 return '<div class="n">'+c[0]+'</div>'
}
function vimg(k){return '<img class="vp'+(k==="idle"?" vai":"")+'" alt="" src="'+VIMG[k]+'">'}
function art(id,m){return id===24?vimg(m==="p"?"portrait":"idle"):id===26?'<img class="vp'+(m==="p"?"":" ln hcb")+'" alt="" style="image-rendering:auto" src="'+(m==="p"?LN.portrait:HE.combat[hcbIdx()])+'">':id===25?'<img class="vp'+(m==="p"?"":" ly")+'" alt="" style="image-rendering:auto" src="'+(m==="p"?LY.portrait:LY.idle)+'">':pic(CH[id][1], CH[id][2])}
function banner(id){
 var d=document.createElement("div");d.className="ovl";
 d.innerHTML='<div class="win"><h2>¡Nuevo personaje!</h2>'+art(id,"p").replace('class="vp"','class="vp" style="height:300px"')+'<div style="color:var(--gold);font-size:26px;margin:6px 0">'+CH[id][0]+'</div><div class="dim">Legendario · ahora puedes usarlo en tu equipo</div><p><button class="btn">Continuar</button></p></div>';
 d.querySelector("button").onclick=function(){d.remove()};document.body.appendChild(d);
 A(d.firstChild,[{transform:"scale(.7)",opacity:0},{transform:"scale(1)",opacity:1}],350);
}
var LVMAX=40,HIT_REF=142,EHIT=40,LYK=.55,ULTM=15; /* cura de Lyra = su ATAQUE × LYK × (1+sanación/100), el MISMO número a cada aliado (2026-12-02; antes: LYH=6 % de la vida máxima de cada aliado, cambiado porque su ataque no servía de nada; LYK=.55 sale de igualar la cura vieja: 6 % de la vida media del equipo ÷ ataque de Lyra, constante a todos los niveles sin equipo) */
function ehpHits(L){return 5+Math.min(L,30)/4}
function lvM(L){return Math.pow(1.1,L-1)}
function lvMax(){return Math.max(1,Math.min(LVMAX,lvOfStage(S.best||0)))}
var FLVMAX=50;
function lvOfStage(n){return Math.min(FLVMAX,n<=30?n:n<=50?30+Math.ceil((n-30)/2):40+(n-50))}
var XLC=11.6; /* CURVA DE NIVELES (2026-12-02, decisión del usuario: «el juego empieza en el 30»): hasta el Nv 29 cada nivel pide ~5-17 victorias de su nivel como antes; desde el 30 se suma XLC·(nivel−29)² (30: ~29 · 35: ~437 · 39: ~1.180 victorias), objetivo: del 30 al 40 en ~4 días de un jugador normal. Antes: 4,8+0,4·nivel en todos los niveles (se llegaba al tope enseguida) */
function kLv(l){return 4.8+.4*l+(l>=30?XLC*(l-29)*(l-29):0)}
function xpWin(Le){return 10*Le}
function buildGrid(){
 var g=$("grid");g.innerHTML="";
 CH.forEach(function(c,i){
  if(i===26)return;
  var o=S.own[i],w=document.createElement("div");w.className="cw";
  var b=document.createElement("button");
  b.className="card"+(o?"":" off")+(S.team.indexOf(i)>-1?" on":"");
  b.style.setProperty("--c","var(--r"+c[2]+")");
  if(o){var s=st(i);
   b.innerHTML='<div class="e">'+art(i,"p")+'</div><div class="n">'+c[0]+'</div>'+(farmOf(i)?'<div style="font-size:14px;color:#7be0a0">'+JOBS[farmOf(i)].tool+' Farmeando'+'</div>':"")+'<div class="s">'+"★".repeat(Math.min(o.n,6)-1)+'</div><div class="dim" style="font-size:16px">'+RN[c[2]]+' · '+c[3]+' · Nv '+(o.lv||1)+'/'+lvMax(o)+'<br>ATQ '+fmt(s.atk)+' PV '+fmt(s.hp)+'</div>';
   b.onclick=function(){var fj=farmOf(i);if(fj){log(CH[i][0]+" está farmeando ("+JOBS[fj].mat+"). Quítalo del farmeo para ponerlo en el equipo.");return}var k=S.team.indexOf(i);if(k>-1)S.team.splice(k,1);else if(comps().length<2)S.team.push(i);else{log("Ya tienes 2 acompañantes. Quita a uno primero.");return}dirty=true;fitTeam();render()};
   w.appendChild(b);
  }else{b.innerHTML='<div class="e">❔</div><div class="n">???</div><div class="s"></div><div class="dim" style="font-size:16px">'+RN[c[2]]+'</div>';b.disabled=true;w.appendChild(b)}
  g.appendChild(w);
 });
}
var NPCS=[{n:"Daren padre",r:"Mercader del clan",hi:"¡Hola, buenas!",img:function(){return npcImg()}},{n:"Orin",r:"El Errante",hi:"Tss…",img:function(){return orinBusto()}}];
/* ORIN EL ERRANTE (nombre provisional): NPC escondido que solo da misiones (sin tienda) y reparte el equipo hasta nivel 30. Se le encuentra en combate: en la etapa 5 sale por un lateral con un globo «Tss…» (S.mt = ya lo conoces). Después aparece en las etapas de APP con esa probabilidad, SOLO si tiene algo que dar o recoger. */
var APP={5:1,8:1,12:1,16:1,20:1,25:1,30:1},ORIN_END=30,ORIN_CD=2*3600*1000,ORIN_PX=.35; /* 2026-11-29: en SU etapa sale siempre; además hace visitas «de paso» al azar (≥2 h reales entre una y otra, también con el juego cerrado) */
/* Recorrido de Orin: cada etapa de APP sirve UNA vez: en ella te entrega la misión anterior (dv) y te da la siguiente (at); una vez aceptada, en esa etapa no vuelve a salir. Solo sale si hay algo que entregar o dar (wandBiz). En la última (ORIN_END=30) solo entrega la última misión; ya NO se queda ahí para siempre (decisión del usuario): después solo hace visitas de paso. */
var QS=[{id:"tut1",npc:0,kind:"craft",item:"katana_colmillo",rw:["anillo_plata","pend_jade"],n:"Tu primera pieza forjada",gil:1000,cry:3,
  d:"<p>Escucha, joven: a partir del nivel 30 ya no encontrarás equipo por ahí. <b>Tendrás que fabricártelo</b> en el Taller 🔨. Pero lo que forjes será mucho mejor que cualquier cosa que te den por encargo.</p><p><b>Paso 1:</b> consigue los materiales. Los enemigos los sueltan al azar al ganar. Para esta katana necesitas <b>Acero del Clan 🔩</b>, que solo sueltan los enemigos del Clan Musaäshi (a partir de la etapa 31).</p><p><b>Paso 2:</b> abre el Taller, toca la <b>Katana de colmillo</b> para ver lo que pide y pulsa «Fabricar». El botón ℹ️ te enseña qué stats al azar pueden salirle.</p><p><b>Paso 3:</b> vuelve conmigo y te daré <b>otra pieza forjada de más de nivel 30</b>, para que ya tengas dos.</p>"},
 /* Cadena de Orin: cada una pide la anterior; da `pcs` piezas al azar (de cualquier hueco) del escalón `tier` de QT (nivel de armamento y rareza). */
 {id:"err1",npc:1,at:5,dv:8,n:"Ojos atentos",d:"Los lobos de la selva vigilan a quien camina sin cuidado. Derrota a 8 enemigos en la Selva y te daré con qué protegerte.",goal:8,zone:0,gil:200,cry:0,tier:0,pcs:2},
 {id:"err2",npc:1,req:"err1",at:8,dv:12,n:"Colmillos y sombras",d:"Hay demasiadas bestias en la espesura. Derrota a 15 enemigos en la Selva.",goal:15,zone:0,gil:400,cry:0,tier:1,pcs:2},
 {id:"err3",npc:1,req:"err2",at:12,dv:16,n:"El rastro del lobo",d:"Sigue el rastro y acaba con 25 enemigos de la Selva. El bosque te lo agradecerá.",goal:25,zone:0,gil:700,cry:1,tier:2,pcs:2},
 {id:"err4",npc:1,req:"err3",at:16,dv:20,n:"Cazador paciente",d:"Quien aguanta, gana. Derrota a 40 enemigos de la Selva.",goal:40,zone:0,gil:1200,cry:2,tier:3,pcs:2},
 {id:"err5",npc:1,req:"err4",at:20,dv:25,n:"Susurros del bosque",d:"Los árboles hablan de ti. Derrota a 60 enemigos de la Selva y te daré algo de lo bueno.",goal:60,zone:0,gil:2000,cry:2,tier:4,pcs:2},
 {id:"err6",npc:1,req:"err5",at:25,dv:30,n:"El pacto del Errante",d:"La última prueba. Derrota a 90 enemigos de la Selva y te daré lo mejor que tengo.",goal:90,zone:0,gil:3500,cry:3,tier:5,pcs:3}];
/* Etapa MÍNIMA para que cuenten las victorias de cada misión de Orin (decisión del usuario, 2026-11-29): así no se pueden hacer farmeando los enemigos más flojos. */
var QMS={err1:5,err2:8,err3:12,err4:16,err5:20,err6:25};QS.forEach(function(q){if(QMS[q.id])q.ms=QMS[q.id]});
function msTxt(q){return q.ms?"Solo cuentan las victorias desde la etapa "+q.ms+" en adelante.":""}
function qById(id){return QS.filter(function(q){return q.id===id})[0]}
function qOpen(q){return q.npc===0||(!!S.mt&&(!q.req||qs(qById(q.req)).st===3))}
function qs(q){return S.q[q.id]||(S.q[q.id]={st:0,n:0})}
function qCount(k){QS.forEach(function(q){var o=qs(q);if(o.st===1&&q.goal&&zoneIx(S.stage)===q.zone&&S.stage>=(q.ms||0)){o.n+=k;if(o.n>=q.goal){o.n=q.goal;o.st=2;log("¡Misión «"+q.n+"» cumplida! Vuelve con "+NPCS[q.npc].n+".")}}})}
var QLVMAX=30; /* las misiones dan equipo de nivel de armamento 30 como máximo; a partir de ahí, solo crafteo (y más adelante mazmorras) */
/* Reparto de las piezas de Orin: huecos DISTINTOS hasta cubrir los 10 (SLE; los anillos son 2); cuando ya hay uno de cada, las siguientes piezas mejoran los huecos de menor escalón. S.eqq = lista de {t:hueco,k:escalón} ya dados. */
var SLE=["arma","casco","peto","piernas","botas","guantes","anillo","anillo","colgante","pendientes"];
function qPick(tier,n){
 var g=S.eqq=Array.isArray(S.eqq)?S.eqq:[],out=[],i;
 for(i=0;i<n;i++){
  var free=SLE.slice(),ty;g.forEach(function(h){var ix=free.indexOf(h.t);if(ix>-1)free.splice(ix,1)});
  if(free.length)ty=free[Math.floor(Math.random()*free.length)];
  else{var low=Math.min.apply(null,g.map(function(h){return h.k})),m=g.filter(function(h){return h.k===low}),pk=m[Math.floor(Math.random()*m.length)];ty=pk.t;g.splice(g.indexOf(pk),1)}
  g.push({t:ty,k:tier});out.push(ty)}
 return out}
function qClaim(q){var o=qs(q);if(o.st!==2)return;o.st=3;S.gil+=q.gil;S.cry+=q.cry;invKey="";var got=[],i;if((q.tier!==undefined||q.rw)&&!S.unl.eqp){S.unl.eqp=1;S.tutEq=1;S.mats.piedra_mejora=(S.mats.piedra_mejora||0)+3;guide("eqp")}
 if(q.tier!==undefined){qPick(q.tier,q.pcs||1).forEach(function(ty){var id="q"+q.tier+"_"+ty;S.bag.push(rollPiece(id));got.push(EQ[id][0]+" (Nv "+EQ[id][4]+")")})}
 else if(q.rw){var id3=q.rw[Math.floor(Math.random()*q.rw.length)];S.bag.push(rollPiece(id3));got.push(EQ[id3][0]+" (Nv "+EQ[id3][4]+")")}
 else{var ids=Object.keys(EQ).filter(function(k){return EQ[k][4]<=QLVMAX&&!EQ[k][5]&&!CRAFTED[k]}),id2=ids[Math.floor(Math.random()*ids.length)];S.bag.push(rollPiece(id2));got.push(EQ[id2][0])}
 o.got=got.join(", ");log("Misión completada: +"+fmt(q.gil)+" oro"+(q.cry?", +"+q.cry+" cristales":"")+" y "+o.got+".")}
/* Daren padre: imagen de Gemini (daren_busto.png). */
function npcImg(){return '<img class="npcimg" src="'+DAREN.b+'" alt="Daren padre">'}
(function(){var i=new Image();i.src=DAREN.b})();
/* Orin: imágenes de Gemini (orin_asoma = medio cuerpo que asoma en combate; orin_busto = busto de frente para el diálogo y la ficha). */
function wandImg(){return '<img class="orin" src="'+ORIN.w+'" alt="Orin">'}
function orinBusto(){return '<img class="orin" src="'+ORIN.b+'" alt="Orin">'}
[ORIN.w,ORIN.b,ORIN.m].forEach(function(u){var i=new Image();i.src=u});
var wandT=0,wandR=0;
function orinDone(){return qs(qById("err6")).st===3}
function wandBiz(st,ex){ /* ¿qué puede hacer Orin en la etapa st? d = misión que entregar, o = misión que dar, s = tienda especial. ex = visita «de paso» (cualquier etapa de la Selva): entrega CUALQUIER misión ya cumplida, y da la siguiente solo si ya has llegado a su etapa (S.best>=at) */
 var d,o,sh;
 if(ex){d=QS.filter(function(q){return q.npc===1&&qs(q).st===2})[0];
  o=QS.filter(function(q){return q.npc===1&&q.at<=S.best&&qs(q).st===0&&(!q.req||qs(qById(q.req)).st===3||(d&&q.req===d.id))})[0];return{d:d,o:o,s:false}}
 d=QS.filter(function(q){return q.npc===1&&q.dv===st&&qs(q).st===2})[0];
 o=QS.filter(function(q){return q.npc===1&&q.at===st&&qs(q).st===0&&(!q.req||qs(qById(q.req)).st===3||(d&&q.req===d.id))})[0];
 return(d||o)?{d:d,o:o,s:false}:null}
function orinCdLeft(){return Math.max(0,ORIN_CD-(Date.now()-(S.orinT||0)))}
var rumT=0;
function rumor(){ /* pista para quien se saltó a Orin en la etapa 5: de vez en cuando, un mensaje discreto en la selva */
 if(INC||S.mt||S.stage<=5||zoneIx(S.stage)!==0||hdn()||Date.now()-rumT<75000||Math.random()>.5)return;
 var a=$("arena");if(!a)return;rumT=Date.now();var t=["Se oyen ruidos más atrás, entre los árboles…","Algo se mueve en la selva, más atrás…","Se escucha un susurro lejano… viene de más atrás."],e=document.createElement("div");
 e.className="rum";e.textContent=t[Math.floor(Math.random()*t.length)];a.appendChild(e);setTimeout(function(){e.remove()},5300)}
function wandHide(now){clearTimeout(wandT);var w=$("wand"),l=$("wwl"),bb=$("wbb");if(!w)return;if(now){w.remove();if(l)l.remove();if(bb)bb.remove();return}w.classList.add("out");if(bb)bb.classList.add("out");setTimeout(function(){w.remove();if(l)l.remove();if(bb)bb.remove()},520)}
function wandRoll(){ /* al empezar cada combate: ¿sale Orin? Sale casi al instante (hay quien mata de un golpe) y NO se esconde al ganar/cambiar de etapa: se va solo a los 10 s. Tiempo real, no depende de la velocidad. */
 clearTimeout(wandR);if(INC)return;
 var p=!S.mt?(S.stage===5?1:0):(wandBiz(S.stage)?(APP[S.stage]||0):0),ex=false;
 if(!p&&S.mt&&zoneIx(S.stage)===0&&!orinCdLeft()){p=ORIN_PX;ex=true} /* visita de paso */
 if(p&&Math.random()<p)wandR=setTimeout(function(){if(!hdn()&&!$("wand"))wandShow(ex)},500+Math.random()*900)
}
/* Orin se esconde detrás del MURO DE RUINAS del fondo de la Selva (zone_selva.jpg, a la derecha). Truco: encima de él se pone `orin_muro.webp`, un trozo del PROPIO fondo (región x 840-1375, y 230-650 de la imagen de 1375×768) en el que solo se ven los píxeles de «primer plano» (muro, raíces, piedras, hierba, tronco; se distinguen del cielo y los árboles lejanos, que son más morados) y el resto es transparente. Como es el mismo dibujo en la misma posición, no se nota, y Orin se ve por los huecos del cielo y queda tapado por lo demás. La posición se calcula igual que el fondo de la arena (cover, centrado abajo). Si se cambia el fondo de la Selva, rehacer `orin_muro.webp` (script: umbral b−g ≥ 21 = cielo, quitar islas pequeñas) y la posición (`ex`,`fy`). */
var MURO={x:840,y:230,w:535,h:420};
function wandShow(ex){
 var a=$("arena");if(!a||zoneIx(S.stage)!==0||!a.style.backgroundImage)return;
 var W=a.offsetWidth,H=a.offsetHeight,sc=Math.max(W/1375,H/768),ox=(W-1375*sc)/2,oy=H-768*sc,
  X=function(x){return Math.round(x*sc+ox)},Y=function(y){return Math.round(y*sc+oy)},
  ww=Math.round(220*sc),wh=Math.round(ww*364/340),wx=X(930),fy=Y(385),wst=S.stage,
  wl=document.createElement("div"),w=document.createElement("div");
 wl.className="wwl";wl.id="wwl";wl.style.backgroundImage='url("'+ORIN.m+'")';wl.style.left=(ox+MURO.x*sc)+"px";wl.style.top=(oy+MURO.y*sc)+"px";wl.style.width=(MURO.w*sc)+"px";wl.style.height=(MURO.h*sc)+"px";
 w.className="wand";w.id="wand";w.style.width=ww+"px";w.style.left=(wx-8-Math.round(.4*ww))+"px";w.style.top=(fy-Math.round(.35*wh))+"px";
 w.innerHTML=wandImg().replace('class="orin wf"','class="orin wf"').replace('class="orin"','class="orin wf"');
 /* El globo «Tss…» va APARTE, por encima de todo (z-index 15): los enemigos grandes (araña, oso, Bestia) tapaban a Orin y no se le podía pulsar (2026-11-30). Pulsar el globo = pulsar a Orin. Además `.foe` ya no recibe toques (pointer-events:none) y los atraviesan hasta Orin. */
 var bb=document.createElement("div");bb.className="wb wb2";bb.id="wbb";bb.textContent="Tss…";bb.style.left=(parseFloat(w.style.left)-50)+"px";bb.style.top=(parseFloat(w.style.top)-36)+"px";
 function oc(e){e.stopPropagation();wandHide(true);wandTalk(wst,ex)}
 [w,bb].forEach(function(x){x.addEventListener("pointerdown",function(e){e.stopPropagation()});x.addEventListener("click",oc)});
 a.appendChild(w);a.appendChild(wl);a.appendChild(bb);
 /* P2 (2026-11-30): tras el «Tss…» el globo llama al jugador; se mantiene dentro de la arena. */
 function clampB(){var m=a.offsetWidth-bb.offsetWidth-4,l=parseFloat(bb.style.left);if(l>m)bb.style.left=Math.max(4,m)+"px"}
 clampB();setTimeout(function(){if(bb.parentNode){bb.textContent="¡Viajero, ven aquí!";clampB()}},1100);
 wandT=setTimeout(function(){wandHide();if(!S.mt&&S.stage===5)wandR=setTimeout(function(){if(!hdn()&&!S.mt&&!$("wand"))wandShow()},3000+Math.random()*3000)},10000);
}
/* TIENDA DE ORIN (2026-11-29): vende materiales de la Selva. Precio = valor de venta × multiplicador por rareza × 1,12^(etapa más lejana−1), parecido a lo que ganarías farmeándolo (los raros, muy caros). No vende materiales del Clan, esquirlas ni objetos. */
var ORIN_SHOP=["wood","ore","gel_limo","colmillo_lobo","piel_lobo","colmillo_jabali","cuero_jabali","ala_murcielago","escama_serpiente","seda_arana","garra_oso","polvora","ectoplasma","colmillo_alfa","colmillo_jabali_alfa","nucleo_bestia"],ORIN_MULT={0:10,1:12,3:28,4:20},ORLN=0;
/* PRECIOS DE LA TIENDA DE ORIN (2026-12-01): `ORP` = valor de cada material ANTES de subir los precios de venta (se conserva para que la tienda de Orin no se encarezca; antes `orinPrice` usaba el precio de venta, que se multiplicó). */
var ORP={"wood":2, "ore":3, "colmillo_lobo":6, "piel_lobo":5, "colmillo_jabali":7, "cuero_jabali":6, "ala_murcielago":6, "escama_serpiente":8, "seda_arana":8, "garra_oso":10, "gel_limo":5, "polvora":8, "ectoplasma":10, "colmillo_alfa":120, "colmillo_jabali_alfa":120, "nucleo_bestia":250};
function orinPrice(m){return Math.ceil(ORP[m]*ORIN_MULT[MAT[m][3]]*Math.pow(1.08,Math.max(0,S.best-1)))}
function orinTalkLine(){var L=(S.orinWho?["(Orin se ajusta la capucha, nervioso.) Lo que te conté de mis cuernos… ni una palabra a nadie, ¿eh?","Gracias por guardar mi secreto, viajero. No todos lo habrían hecho.","A veces echo de menos el clan. Pero la selva no pregunta de dónde vienes."]:[]).concat([S.npc?"¿Objetos como pociones? Ya diste con Daren, ¿no? Buen tipo, aunque cobra caro por las plumas de fénix.":"¿Buscas objetos, como pociones y esas cosas? Yo no vendo de eso. Pero sé de un comerciante que los vende más adelante… Si no recuerdo mal, se llama Daren o algo así. Lo encontrarás cuando llegues más lejos.","Yo solo vendo materiales de la selva. Los comunes son baratos; los raros, como el colmillo del lobo alfa, cuestan una fortuna. Cuesta mucho conseguirlos, ¿sabes?","Si prefieres farmearlos tú mismo, repite etapas ya superadas. Cada enemigo suelta lo suyo.","Los árboles hablan, viajero. Dicen que vas por buen camino."]);return L[ORLN++%L.length]}
function wandTalk(st,ex){
 var first=!S.mt,o=document.createElement("div");tutPause=true; /* P1: el combate se para mientras dura su ventana */ o.className="ovl";o.dataset.st=st;if(ex)o.dataset.ex="1";S.orinT=Date.now();dirty=true;
 if(first){S.mt=1;S.npcSeen=0;dirty=true;o.dataset.fm="1";log("Has conocido a Orin, el Errante. Búscalo en la pestaña NPCs: allí verás en qué etapas puede aparecer.")}
 o.addEventListener("input",sellInput);o.addEventListener("click",function(e){var b=e.target.closest("button");if(!b)return;var a=b.dataset.w;
  if(b.dataset.sq||b.dataset.ss){var sm=sellClick(e);if(sm)o.dataset.msg=sm;wandView(o);return}
  if(a==="x"){o.remove();tutPause=false;if(o.dataset.fm)guide("orin");render();return}
  var z=wandBiz(st,!!o.dataset.ex);
  if(a==="shop"){o.dataset.mode="shop";o.dataset.msg=""}
  else if(a==="talk"){o.dataset.mode="talk";if(orinDone()&&!S.orinWho&&!o.dataset.sp){o.dataset.sp="1";o.dataset.line="Has cumplido hasta el último de mis encargos… Pocos llegan tan lejos, viajero. (Orin te observa en silencio unos instantes.)"}else o.dataset.line=orinTalkLine()}
  else if(a==="who"){o.dataset.mode="who"}
  else if(a==="secret"){S.orinWho=1;dirty=true;o.dataset.mode="talk";o.dataset.line="…Gracias. De verdad. Que quede entre tú y yo. (Orin se recoloca la capucha y mira a los lados.)"}
  else if(a==="buy"){var m=b.dataset.m,q=+b.dataset.q,c=orinPrice(m)*q;if(S.gil>=c){S.gil-=c;S.mats[m]=(S.mats[m]||0)+q;dirty=true;invKey="";crKey="";save();o.dataset.msg="Compras "+q+" × "+MAT[m][0]+" por "+fmt(c)+" oro."}else o.dataset.msg="No tienes oro suficiente."}
  else if(a==="back"){o.dataset.mode="";o.dataset.msg=""}
  else if(a==="sell"){o.dataset.mode="sell";o.dataset.msg=""}
  else if(z&&z.o&&a==="acc"){var r=qs(z.o);r.st=1;r.n=0;log("Misión aceptada: "+z.o.n+".");o.dataset.msg="Hecho. Nos veremos más adelante, en otra etapa: entonces me cuentas cómo te ha ido."}
  else if(z&&z.d&&a==="claim"){qClaim(z.d);o.dataset.msg="Recibes: "+qs(z.d).got+"."}
  wandView(o)});
 document.body.appendChild(o);wandView(o,first);render();
}
/* CINEMÁTICA DE ORIN ANTES DE LA BESTIA (2026-11-30, pedida por el usuario): la primera vez que se va a pasar a la etapa 30, ventana con el busto de Orin que avisa de la Bestia invocada; «Siguiente»/«Aceptar» y empieza el combate. Estados en S.cineB: 0 = no vista, 1 = vista (falta el rugido largo), 2 = todo visto (en los siguientes combates solo un rugido corto). */
var CINE_B=["Tss… Detente un momento, viajero. Esta selva tiene una historia oscura: aquí se libraron innumerables batallas entre demonios y deganos. Miles de guerreros y civiles murieron bajo estos árboles.","Cuenta la leyenda que, para que los deganos pudieran huir, el rey de Dega invocó a un monstruo catastrófico. Una bestia que camina, corre, salta y vuela. Con garras y colmillos, capaz de matar a un hombre en un abrir y cerrar de ojos.","Y más adelante, viajero, la encontrarás. Ve con mucho ojo."];
function orinCine(cb){
 tutPause=true;var o=document.createElement("div"),n=0;o.className="ovl";
 function paint(){var last=n===CINE_B.length-1;o.innerHTML='<div class="win"><div class="npcbox"><div class="npcface">'+orinBusto()+'</div><div class="npcsay"><b>'+(S.mt?"Orin · El Errante":"Un encapuchado")+'</b><div>'+CINE_B[n]+'</div></div></div><div class="sumrow"><button class="btn" data-a="n">'+(last?"Aceptar":"Siguiente ▶")+'</button></div></div>'}
 paint();o.addEventListener("click",function(e){if(!e.target.closest("button"))return;if(n<CINE_B.length-1){n++;paint()}else{o.remove();tutPause=false;cb()}});
 document.body.appendChild(o);var w=o.firstChild;if(w)A(w,[{opacity:0,transform:"translateY(14px)"},{opacity:1,transform:"none"}],380)}
/* RUGIDO DE LA BESTIA: ondas desde la boca (EN[x].mouth = {x,y} en px del lienzo), sacudida de la arena, pulso del cuerpo y vibración; big = rugido largo con globo de texto. */
function roarFx(big){
 var f=$("foe"),im=f&&f.firstChild,sp=im&&im.dataset&&im.dataset.sp?EN[im.dataset.sp]:null;if(!sp||!sp.mouth||hdn())return;
 var ir=im.getBoundingClientRect(),ar=$("arena").getBoundingClientRect(),kk=(ar.width/$("arena").offsetWidth)||1,hx=(ir.left-ar.left+sp.mouth.x*ir.width/sp.w)/kk,hy=(ir.top-ar.top+sp.mouth.y*ir.height/sp.h)/kk,i,s=big?1:.5;
 for(i=0;i<(big?4:2);i++)ST(function(){mk("ring","",{x:hx,y:hy},"#ff9a7a",620)},i*200);
 A(im,[{transform:"scale(1)",transformOrigin:"50% 100%"},{transform:"scale(1.06)",transformOrigin:"50% 100%",offset:.25},{transform:"scale(1)",transformOrigin:"50% 100%",offset:.5},{transform:"scale(1.04)",transformOrigin:"50% 100%",offset:.75},{transform:"scale(1)",transformOrigin:"50% 100%"}],big?900:520,{easing:"ease-in-out"});
 A($("arena"),[{translate:"0 0"},{translate:-5*s+"px "+3*s+"px"},{translate:5*s+"px "+-3*s+"px"},{translate:-4*s+"px "+2*s+"px"},{translate:3*s+"px "+-2*s+"px"},{translate:-2*s+"px 1px"},{translate:"0 0"}],big?900:480,{easing:"linear"});buzz(big?[40,30,60,30,40]:[25]);
 if(big){var b=document.createElement("div");b.className="bbl";b.textContent="¡GRAAAAARRR!";$("arena").appendChild(b);var aw=$("arena").clientWidth,bw=b.offsetWidth; /* se mide el ancho REAL del globo y se mantiene dentro de la arena (antes se suponía 180 px y podía salirse y quedar cortado) */
  if(bw>aw-16){b.style.fontSize=Math.max(14,Math.floor(26*(aw-16)/bw))+"px";bw=b.offsetWidth}
  b.style.left=Math.min(Math.max(hx,bw/2+8),aw-bw/2-8)+"px";b.style.top=Math.max(8,hy-90)+"px";A(b,[{opacity:0,transform:"translateX(-50%) scale(.4)"},{opacity:1,transform:"translateX(-50%) scale(1.15)",offset:.2},{opacity:1,transform:"translateX(-50%) scale(1)",offset:.32},{opacity:1,transform:"translateX(-50%) scale(1)",offset:.85},{opacity:0,transform:"translateX(-50%) scale(1)"}],1700,{fill:"forwards"});ST(function(){b.remove()},1900)}} /* fill:"forwards": sin él, al acabar la animación el globo volvía a verse entero hasta que se quitaba = el «parpadeo» del segundo globo que vio el usuario (2026-11-30) */
function bestiaIntro(){
  var F=foeOf(S.stage);if(INC||!(F.b&&F.k===4&&zoneIx(S.stage)===0)||hdn()||!S.own[26])return;
 var st=S.cineB||0;
 if(st===0&&S.best<30){tutPause=true;orinCine(function(){S.cineB=1;dirty=true;bestiaIntro()});return}
 /* SIEMPRE que empieza el combate contra la Bestia (primera vez, repetir la etapa, volver tras caer…): rugido largo con globo «¡GRAAAAARRR!» y el combate espera ~2 s (la primera vez, algo más). Pedido por el usuario el 2026-11-30 (antes, desde la 2.ª vez, solo salía un rugido corto sin globo). */
 tutPause=true;ST(function(){roarFx(true)},st===1?650:450);ST(function(){tutPause=false;if(st===1){S.cineB=2;dirty=true}},st===1?2500:1900)}
function wandView(o,first){
 var st=+o.dataset.st,ex=!!o.dataset.ex,z=wandBiz(st,ex),t,b="",msg=o.dataset.msg||"";
 var gl=orinDone()&&!S.orinWho?" glow":""; /* charla nueva sin leer (secreto de Orin): «Hablar» brilla en cada visita hasta que la leas */
 if(o.dataset.mode==="shop"){
  var old=o.querySelector(".win"),sc=old?old.scrollTop:0;
  o.innerHTML='<div class="win long"><div class="npcbox"><div class="npcface">'+orinBusto()+'</div><div class="npcsay"><b>Orin · Tienda</b><div>'+(msg||"Materiales de la selva, al precio que se merecen. Los raros… son raros.")+'</div></div></div><div class="dim" style="text-align:center">💰 Tienes <b>'+fmt(S.gil)+'</b> oro</div><div class="sumrow"><button class="btn" data-w="sell">💰 Vender</button><button class="btn" data-w="back">◀ Volver</button><button class="btn" data-w="x">Hasta luego</button></div>'+ORIN_SHOP.map(function(m){var pr=orinPrice(m),M=MAT[m];return '<div class="up"><div><div style="color:var(--gold)">'+M[1]+' '+M[0]+' <span class="dim">(tienes '+(S.mats[m]||0)+')</span></div><div class="dim">'+fmt(pr)+' oro</div></div><div class="sumrow"><button class="btn" data-w="buy" data-m="'+m+'" data-q="1"'+(S.gil>=pr?"":" disabled")+'>×1</button><button class="btn" data-w="buy" data-m="'+m+'" data-q="5"'+(S.gil>=pr*5?"":" disabled")+'>×5</button></div></div>'}).join("")+'</div>';
  var nw=o.querySelector(".win");if(nw)nw.scrollTop=sc;return}
 if(o.dataset.mode==="sell"){
  var old3=o.querySelector(".win"),sc3=old3?old3.scrollTop:0;
  o.innerHTML='<div class="win long"><div class="npcbox"><div class="npcface">'+orinBusto()+'</div><div class="npcsay"><b>Orin · Compra</b><div>'+(msg||"Te compro lo que te sobre… si me alcanza el oro. No soy rico, viajero.")+'</div></div></div>'+merHead("orin")+'<div class="sumrow"><button class="btn" data-w="shop">🛒 Comprar</button><button class="btn" data-w="back">◀ Volver</button><button class="btn" data-w="x">Hasta luego</button></div>'+sellRows("orin")+'</div>';
  var nw3=o.querySelector(".win");if(nw3)nw3.scrollTop=sc3;return}
 if(o.dataset.mode==="who"){
  o.innerHTML='<div class="win"><div class="npcbox"><div class="npcface">'+orinBusto()+'</div><div class="npcsay"><b>Orin · El Errante</b><div>…Está bien. Te lo has ganado. Me llamo <b>Orin</b>, y no soy un simple viajero: soy un <b>demonio</b>, del clan Demon. Me expulsaron de él y, desde entonces, me busco la vida por ahí. Me cortaron los cuernos para humillarme; por eso llevo siempre la capucha, para que nadie los vea. Así que, por favor… que no se entere nadie.</div></div></div><div class="sumrow"><button class="btn" data-w="secret">🤐 Guardaré tu secreto</button></div></div>';return}
 if(o.dataset.mode==="talk"){
  o.innerHTML='<div class="win"><div class="npcbox"><div class="npcface">'+orinBusto()+'</div><div class="npcsay"><b>Orin · El Errante</b><div>'+o.dataset.line+'</div></div></div><div class="sumrow"><button class="btn" data-w="talk">💬 Otra cosa</button>'+(orinDone()&&!S.orinWho?'<button class="btn glow" data-w="who">❓ ¿Quién eres en realidad?</button>':'')+'<button class="btn" data-w="back">◀ Volver</button><button class="btn" data-w="x">Hasta luego</button></div></div>';return}
 if(first)t="Tss… Qué ojo tienes, viajero: pocos me ven entre los árboles. Me llaman Orin, el Errante. Tengo equipo de sobra para quien me haga algún favor. Si quieres encontrarme, estaré más adelante: aparezco en ciertas etapas, y no siempre. En la pestaña NPCs verás dónde.";
 else t=(msg?msg+" ":"")+(z?(z.d?"Lo lograste. Toma lo prometido.":z.o?"Tengo un encargo para ti.":"Ando de paso por la selva. ¿Te interesa algo de lo que llevo?"):(msg?"":"Por ahora no tengo nada más para ti."));
 if(z&&z.d)b='<div class="qbox"><b style="color:var(--gold)">📜 '+z.d.n+'</b><div class="dim">¡Completada!</div></div><div class="sumrow"><button class="btn" data-w="claim">Recoger recompensa</button><button class="btn" data-w="x">Luego</button></div>';
 else if(z&&z.o)b='<div class="qbox"><b style="color:var(--gold)">📜 '+z.o.n+'</b><div class="dim">'+z.o.d+'</div>'+(z.o.ms?'<div class="dim">⚠ '+msTxt(z.o)+'</div>':'')+'<div class="dim">Recompensa: '+fmt(z.o.gil)+' oro'+(z.o.cry?' · '+z.o.cry+' cristales':'')+' · '+z.o.pcs+' piezas de equipo (nivel '+QT[z.o.tier][0]+')</div></div><div class="sumrow"><button class="btn" data-w="acc">Aceptar encargo</button><button class="btn" data-w="x">Luego</button></div>';
 else b='<div class="sumrow"><button class="btn" data-w="x">Hasta luego</button></div>';
 if(!(z&&(z.d||z.o)))b='<div class="sumrow"><button class="btn" data-w="shop">🛍️ Tienda</button><button class="btn'+gl+'" data-w="talk">💬 Hablar</button><button class="btn" data-w="x">Hasta luego</button></div>';
 else b+='<div class="sumrow"><button class="btn" data-w="shop">🛍️ Tienda</button><button class="btn'+gl+'" data-w="talk">💬 Hablar</button></div>';
 o.innerHTML='<div class="win"><div class="npcbox"><div class="npcface">'+orinBusto()+'</div><div class="npcsay"><b>Orin · El Errante</b><div>'+t+'</div></div></div>'+b+'</div>';
}
var TUTS=[
{ic:"🔨",t:"Taller y materiales",d:"Fabricar equipo",h:"<p>Al ganar combates los enemigos <b>sueltan materiales al azar</b>: colmillos, pieles, escamas... Los jefes sueltan los raros (los jefes especiales). También caen mientras estás ausente (AFK).</p><ul><li><b>Taller:</b> ahí fabricas armas y armaduras gastando materiales. Es instantáneo. La pieza va a tu <b>Mochila</b>, donde la equipas.</li><li><b>Armas:</b> hay un hueco nuevo de arma. Dan mucho ataque; las mejores piden materiales de jefe.</li><li><b>Vender:</b> a los comerciantes (<b>Daren</b> en NPCs → Tienda, y <b>Orin</b> cuando lo encuentres) eliges cuántos materiales vender y pulsas «Vender». Ojo: cada comerciante tiene un oro máximo para pagarte y tarda en recuperarlo.</li><li>Cuanto más raro es el material, menos cae: repite la etapa del jefe (o déjala en AFK) hasta conseguirlo.</li></ul>"},
{ic:"⬆️",t:"Mejorar el equipo",d:"Piedras de mejora y niveles de las piezas",h:"<p>Cada pieza tiene un <b>nivel</b> y un <b>nivel máximo</b> según su rareza: blanca 10, verde 20, azul 30, morada 40 y legendaria 50.</p><ul><li>En la <b>Mochila</b>, toca la pieza que llevas puesta (en el muñeco) y pulsa <b>«Subir de nivel»</b>.</li><li>Cada subida cuesta <b>🌠 piedras de mejora</b> y <b>oro</b>. Cuanto más alto el nivel, más cuesta.</li><li>Las piedras las sueltan <b>todos los monstruos</b>, pero pocas. Los jefes sueltan una segura.</li><li>Las piezas que fabricas nacen en el nivel mínimo de su rareza: hay que subirlas.</li></ul>"},
{ic:"🏰",t:"Incursiones",d:"Combates especiales con muchas piedras de mejora",h:"<p>Las <b>incursiones</b> son combates seguidos contra una guarida, con un jefe al final. Se abren en <b>Batalla → Incursiones</b> al derrotar al jefe de la guarida.</p><ul><li>Solo puedes entrar <b>2 veces al día</b> (se renuevan a medianoche; las que no uses no se guardan).</li><li>Cada guarida tiene tres dificultades: <b>Normal</b> (se puede pasar con el combate automático), <b>Difícil</b> (necesitas usar alguna poción) y <b>Pesadilla</b> (exige usar bien objetos, habilidades y magias).</li><li>Sueltan <b>🌠 piedras de mejora</b> y a veces materiales raros. Si caes, te quedas con lo ganado en los combates que superaste.</li><li>La <b>velocidad x2</b> no está disponible la primera vez; se abre al superar la incursión entera una vez.</li><li>Entre combate y combate solo recuperas un poco de vida y los caídos <b>no reviven</b>.</li></ul>"},
{ic:"🌟",t:"Habilidades",d:"Árbol de habilidades de cada personaje",h:"<p>En la pestaña <b>Habilidades</b> están las mejoras de cada personaje. Usa ◀ ▶ para pasar de uno a otro.</p><ul><li><b>Protagonista, desde el nivel 5:</b> ganas 2 puntos por nivel para gastar en una red de nodos. Hay habilidades (🩸 <b>Tajo sangrante</b>, ☠ <b>Estocada venenosa</b>, 🌑 <b>Sombras</b>) y más que llegarán. Puedes desbloquear todas, pero solo llevar <b>4 equipadas</b>.</li><li>Se usa como las demás habilidades: con la barra amarilla cargada (o preparada antes).</li><li><b>Restablecer</b> es gratis por ahora: pulsas, se borran los nodos y vuelves a repartir los puntos.</li></ul>"},
{ic:"🐾",t:"Mascotas",d:"Enemigos coleccionables",h:"<p>Los enemigos con dibujo propio se pueden coleccionar como <b>mascotas</b>. Derrota a un enemigo muchas veces y lo desbloquearás.</p><ul><li><b>Desbloqueo y estrellas:</b> al llegar a 30 victorias (también con los jefes alfa) consigues la mascota (★1). Con más victorias sube a más estrellas. Sigue peleando contra ese enemigo (también vale repetir etapas anteriores).</li><li><b>Subestadísticas:</b> cada mascota desbloqueada da un bonus fijo a todos tus personajes (por ejemplo +3 de ataque o +10 de vida; las mascotas de jefe dan el doble). Al subir la mascota a nivel 10, 20 y 30 da una más (hasta 4). <b>Solo gana experiencia la mascota equipada</b>. El Lobo, el Murciélago, la Serpiente, la Araña y la Bestia invocada tienden al ataque; el Jabalí y el Oso, a la vida. Se SUMAN todas las de todas las mascotas.</li><li><b>Pasiva:</b> mejora a TODO el equipo y es distinta en cada mascota: Lobo = ataque; Jabalí = vida; Lobo alfa = ataque y un poco de crítico; Murciélago = velocidad; Serpiente = probabilidad de crítico; Jabalí alfa = vida y un poco de defensa; Araña = más daño de veneno y sangrado; Oso = defensa; Bestia invocada = ataque y vida. Más estrellas, más bonus. Solo funciona la de la mascota que tengas <b>equipada</b> (solo una); la ves en un recuadro arriba a la izquierda del combate.</li><li><b>Nivel:</b> sube de 1 a 40 solo por jugar con el equipo. Los niveles 10, 20 y 30 desbloquean subestadísticas.</li></ul>"},
{ic:"⚔️",t:"Combate",d:"Cómo se pelea",h:"<h3>Turnos</h3><p>Cada personaje y el enemigo actúan cuando se llena su barra de turno. No tienes que hacer nada: el combate avanza solo.</p><h3>Habilidades y objetos</h3><p>Cuando la barra amarilla de un personaje está llena, toca su carta para elegir una habilidad o un objeto para su próximo turno. Mientras eliges, el combate se ralentiza mucho para que te dé tiempo.</p><h3>Críticos</h3><p>Cuando aparece el aro dorado sobre el enemigo, toca la arena justo en el momento del impacto para hacer un golpe crítico.</p><h3>Tu equipo</h3><ul><li>El protagonista siempre está en el primer hueco y no se puede quitar.</li><li>Los otros dos huecos son acompañantes. Mantén pulsada una carta y arrástrala para cambiar el orden de los acompañantes.</li><li>Quien gana experiencia al superar etapas es el equipo que está luchando.</li></ul><h3>Niveles</h3><p>Cada enemigo tiene un nivel («Nv») que sube con la etapa. Para vencerlo con comodidad necesitas un nivel parecido al suyo: si vas muy por debajo, te costará mucho. El nivel máximo de tus personajes es 40. Ganan experiencia al vencer enemigos, y más cuanto más fuertes sean respecto a ti.</p><p>Los combates duran un buen rato a propósito: así te da tiempo a usar una poción o a decidir si te conviene retroceder y entrenar. Cada 10 etapas aparece un Guardián con premio de cristales.</p>"},
{ic:"🗺️",t:"Etapas y zonas",d:"Avanzar, repetir y volver atrás",h:"<p>Cada victoria te lleva a la etapa siguiente. El mapa de arriba muestra los enemigos que vienen.</p><h3>Zonas</h3><ul><li><b>Selva de los Antiguos:</b> etapas 1 a 30. Acaba con la Bestia invocada.</li><li><b>Clan Musaäshi:</b> desde la etapa 31.</li></ul><h3>Volver atrás</h3><p>Con los botones ◀ ▶ de la pestaña Batalla viajas a etapas que ya has superado. Si estás en un tramo sin superar, ◀ te lleva directamente al último punto de control. Con «Repetir etapa» te quedas peleando en la misma sin avanzar: sirve para conseguir oro y para las misiones.</p><h3>Puntos de control</h3><p>La etapa 5 (el último lobo) y cada Guardián (etapas 10, 20, 30…) son puntos de control. Mientras no superes el punto de control del tramo en el que estás no puedes volver atrás ni repetir etapas de ese tramo (el botón de repetir muestra un candado 🔒). Una vez superado, todas las etapas anteriores quedan libres para viajar a ellas y repetirlas: sirve para conseguir oro, nivel y experiencia.</p><h3>Velocidad x2</h3><p>En las etapas libres puedes activar «Velocidad x2»: el combate y todas las animaciones van el doble de rápido. Se apaga sola si entras en un tramo sin superar. No cambia el modo AFK ni el farmeo de materiales.</p><h3>Si tu equipo cae</h3><p>Vuelves a la primera etapa del tramo, justo después del último punto de control que superaste. Si estabas repitiendo una etapa libre, solo retrocedes una.</p><p class=\"dim\">Los cristales de los Guardianes solo se dan la primera vez que los vences.</p>"},
{ic:"🔮",t:"Invocación y colección",d:"Conseguir acompañantes",h:"<p>Las invocaciones se pagan solo con <b>cristales</b>. Los cristales los sueltan los Guardianes y los dan las misiones.</p><ul><li>Cada invocación te da uno de los personajes disponibles.</li><li>Si te toca uno repetido, sube una estrella (de momento solo se cuenta; más adelante dará habilidades pasivas).</li><li>Los personajes nuevos llegan con un nivel parecido al de tu protagonista.</li></ul><h3>Colección</h3><p>Ahí ves a tus personajes. Tócalos para ponerlos o quitarlos como acompañantes (máximo 2). Suben de nivel venciendo enemigos, hasta el nivel 40.</p>"},
{ic:"🏘️",t:"NPCs y misiones",d:"La tienda y los encargos",h:"<p>La pestaña NPCs se desbloquea al conocer a Orin o al llegar al Clan Musaäshi.</p><h3>Tienda</h3><p>Daren padre vende pociones y otros objetos por oro. Los precios suben con la etapa. Se usan en combate: toca la carta de un personaje cuando su barra amarilla esté llena y elige Objeto.</p><h3>Misiones</h3><p>Acepta una misión con el NPC, cúmplela y vuelve a recoger la recompensa. El botón «Viajar a la Selva» te lleva a una etapa donde puedes cumplirla.</p>"},
{ic:"💤",t:"Modo AFK",d:"Qué pasa con el juego cerrado",h:"<p>Cuando vuelves después de un rato, el juego calcula las victorias que habrías conseguido.</p><ul><li>Va a la <b>mitad de velocidad</b> que jugando.</li><li>Solo funciona en etapas anteriores al último punto de control superado. Usa ◀ y «Repetir etapa» para dejarlo preparado.</li><li>Suma oro, victorias, experiencia, materiales y progreso de misiones. No suma objetos de combate.</li><li>Máximo 8 horas.</li></ul><p>El farmeo de materiales también sigue con el juego cerrado.</p>"},
{ic:"⛏️",t:"Farmeo",d:"Madera y mineral",h:"<p>Solo el protagonista puede talar o minar. Mientras trabaja <b>no lucha</b>: el equipo pelea solo con los acompañantes.</p><p>Sigue trabajando aunque cierres el juego, hasta llenar el almacén. Los materiales servirán para fabricar equipo más adelante.</p>"},
{ic:"✨",t:"Gemas y magias",d:"Esquirlas, gemas y magias",h:"<p>Las <b>gemas de magia</b> dan magias a tus personajes en combate. Si reúnes 25 <b>esquirlas arcanas</b> 🔷, aparecerán en tu <b>Mochila</b>: tócalas y pulsa <b>«Fusionar»</b> y se convertirán en una <b>gema de magia al azar</b>.</p><ul><li><b>Equipar:</b> en Personajes → Magias verás los 2 huecos de gema de cada personaje. Toca «Equipar» en una gema libre; toca un hueco para quitarla.</li><li><b>Usarlas:</b> toca la carta del personaje en combate y elige <b>✨ Magia</b>. Se prepara como una habilidad y gasta la barra amarilla.</li><li><b>Reflejos 🔵:</b> los aliados podrán <b>esquivar por completo</b> los <b>3 siguientes ataques</b> del enemigo. Cuando el enemigo vaya a atacar verás un <b>aro azul</b> sobre el aliado elegido: toca la arena justo cuando se cierre. Si fallas el momento, recibe el golpe.</li><li><b>Prisa ⚡:</b> todos los aliados cargan la barra amarilla el doble de rápido durante 30 segundos.</li></ul><h3>Comunes y raras</h3><p>Las magias <b>comunes</b> gastan <b>media barra amarilla</b>; las <b>raras</b> (Reflejos y Prisa) gastan la <b>barra entera</b> y salen con menos probabilidad.</p><ul><li><b>Escudo de luz 🛡️:</b> el equipo recibe un 30% menos de daño durante 20 segundos.</li><li><b>Relámpago 🌩️:</b> un rayo que hace mucho daño al enemigo, ignorando su defensa.</li><li><b>Hielo ❄️:</b> el enemigo tarda el doble en atacar durante 12 segundos.</li><li><b>Foco 🎯:</b> durante 3 turnos de cada personaje, el crítico sale el 80% de las veces y hace mucho más daño (+100%).</li></ul>"},
{ic:"🎒",t:"Mochila",d:"Equipo, materiales, objetos y gemas",h:"<p>La <b>Mochila</b> tiene arriba el muñeco del protagonista con sus huecos (casco, peto, piernas, botas, guantes, anillos, colgante, pendientes y arma) y abajo todo lo que llevas, en apartados:</p><ul><li><b>⚔️ Equipo:</b> las piezas que no llevas puestas. Toca una y pulsa «Equipar». Con los iconos puedes filtrar por hueco.</li><li><b>🧱 Materiales:</b> separados por tipo.</li><li><b>🧪 Objetos:</b> pociones y demás, que se usan en combate.</li><li><b>💠 Gemas:</b> tus gemas de magia.</li></ul>"}];
var POPS=[["🃏","La carta del personaje","Qué es cada barra",function(){cardTut(true)}],["🎒","Primer botín","Mochila: materiales y objetos",function(){bagShow()}],["🔮","Invocar a tu primer compañero","Para qué sirven los cristales",function(){sumShow()}],["🚩","Punto de control","Qué es y dónde farmear",function(){cpTut(null)}],["🛡️","Equiparte una pieza","Cómo usar el equipo",function(){eqShow()}],["☠","Estados negativos","Veneno y antídotos",function(){psnTut()}],["🐾","Primera mascota","Cómo funcionan",function(){petShow()}],["⛏️","Farmeo","Talar y minar",function(){farmShow()}],["💠","Primera gema","Cómo equiparla",function(){gemShow()}],["🌟","Habilidad del nivel 5","Elegir tu primera habilidad",function(){skShow()}],["🧙","NPCs","Qué hay en la pestaña NPCs",function(){orinShow()}],["🏘️","Daren padre","Tienda, crafteo y charla",function(){darenShow()}],["🏪","Mercado","Comprar y vender con otros jugadores",function(){mktShow(true)}],["🧪","Curar con una poción","Tocar la carta y usar un objeto",function(){S.tutHeal=0;HTUT=0;dirty=true;goPanel("battle");healTick()}]];
function buildTut(open){
 var l=$("tutl"),v=$("tutv");
 if(open===undefined||open<0){l.hidden=false;v.hidden=true;$("tuth").textContent="Tutoriales";l.innerHTML=TUTS.map(function(t,i){return '<button class="btn" data-t="'+i+'"><span class="ti2">'+t.ic+'</span><span><b>'+t.t+'</b><small>'+t.d+'</small></span></button>'}).join("")+'<h3 style="margin:10px 0 4px">Avisos del juego</h3><div class="dim">Los avisos que salen en medio de la partida, para volver a verlos.</div>'+POPS.map(function(x,i){return '<button class="btn" data-pop="'+i+'"><span class="ti2">'+x[0]+'</span><span><b>'+x[1]+'</b><small>'+x[2]+'</small></span></button>'}).join("");return}
 var t=TUTS[open];l.hidden=true;v.hidden=false;$("tuth").textContent=t.ic+" "+t.t;
 v.innerHTML='<div class="sumrow"><button class="btn" data-t="-1">◀ Volver a los tutoriales</button></div>'+t.h;
}
/* ACERCA DEL JUEGO (2026-11-30): versión, notas de la versión y derechos de autor. Al hacer una VERSIÓN NUEVA (cuando el usuario lo diga): subir `VER` en el script de la pantalla de inicio de index.html (de ahí sale `VERSION`) y añadir arriba de VERNOTES un bloque con sus cambios. */
var VERSION=window.CCVER||"Alfa 0.4",VERNOTES=[{"v":"Alfa 0.4","d":"4 de diciembre de 2026","n":[{"h":"🚪 Acceso anticipado"},"El juego se abre a todo el mundo como alfa: está en pruebas, se mejora casi a diario y algunas cosas pueden cambiar o fallar. Tus comentarios ayudan mucho.","Entra con Discord o Google en Más → Partida para guardar tu partida en la nube y no perderla si cambias de móvil.",{"h":"⚔️ Equipo y jefes"},"Los jefes del Clan también sueltan Acero del Clan, y el Sello del Clan de los jefes cae menos (5 %).",{"h":"🔧 Arreglos"},"El perfil de un amigo ya no va a velocidad x2 aunque tú la tengas puesta."]},{"v":"Alfa 0.3.2","d":"4 de diciembre de 2026","n":[{"h":"🤝 Social"},"Nuevo grupo «Social» en el menú, con Amigos, Chat y Ranking. Hace falta entrar con tu cuenta y elegir un apodo (por defecto, el nombre de tu protagonista).","Amigos: añade a alguien por su apodo, acepta solicitudes y mira quién está conectado.","Al tocar a un amigo puedes susurrarle (mensajes privados, con globito de no leídos) y ver sus personajes con su equipo colocado como en la Mochila, sus estadísticas y sus mascotas.","Chat general en directo, también en la pantalla de Batalla (icono flotante). Puedes silenciar a alguien, añadirlo como amigo o borrar tus mensajes. Hay filtro de palabras prohibidas y los desarrolladores llevan una etiqueta.","Ranking de etapa más alta y de poder, con tu puesto, filtro «Solo mis amigos» y la opción de ocultarte. Se puede ver el equipo de quien sale en la lista.",{"h":"🏪 Mercado entre jugadores"},"Se abre al superar al jefe de la etapa 30 (y la cuenta debe tener 24 horas). Compra y vende equipo, materiales, objetos y gemas; se queda fuera lo que no se puede vender (cristales, personajes y mascotas).","Precio libre, con una comisión del 10 % que sale del juego. También puedes dirigir una venta o un regalo a un amigo.","Hasta 10 anuncios a la vez, 10 al día y 1 pieza legendaria al día. El oro de tus ventas puede tardar unas horas en poder cobrarse.","Botón 🚩 para reportar un anuncio. Tutorial guiado la primera vez.",{"h":"🛡️ Cuidado de la comunidad"},"El servidor comprueba lo que se pone a la venta, limita lo que sube el ranking y puede bloquear cuentas que hagan trampas.","Las páginas de privacidad explican qué datos se guardan en la nube.",{"h":"✨ Interfaz"},"La pestaña Pruebas ya solo la ve el equipo de desarrollo."]},{"v":"Alfa 0.3.1","d":"4 de diciembre de 2026","n":[{"h":"☁️ Partida en la nube"},"Ahora puedes entrar con Discord o con Google desde la pantalla de inicio y tu partida se guarda sola en la nube.","Si juegas desde otro aparato, se baja tu partida; si hay dos partidas distintas, el juego te deja elegir cuál conservar. Al traer la de la nube se calcula también lo que has ganado en AFK.","Contador de jugadores conectados en la barra superior.","Páginas de privacidad y condiciones, y botón para borrar tu partida de la nube.",{"h":"⚔️ Combate y habilidades"},"Lyra aprende Revivir: levanta a un aliado caído (una vez por combate; hay que desbloquearla con un nodo de barra).","La magia Cura ahora te deja elegir a qué aliado curar.","El hielo tiene imágenes nuevas en el borde de la arena y el enemigo se mueve en cámara lenta.","Camino rápido en el árbol de habilidades.",{"h":"🛡️ Equipo y oficios"},"Las recetas legendarias piden muchas más piezas pequeñas, mineral y madera; el acero del Clan cuesta 60 por pieza.","La defensa legendaria baja de 86 a 45 y los stats al azar del equipo ya no suben con el nivel.","Los enemigos sueltan piezas sueltas (verdes, azules y moradas).","Botón ℹ en los oficios para ver cuánto producen por nivel.",{"h":"🐾 Mascotas"},"La Bestia invocada da ahora +10 % de ataque y +10 % de vida.","Las mascotas aparecen en el resumen AFK.",{"h":"🗺️ Mapa y dificultad"},"Etapas sueltas en el mapa para repetir un trayecto en bucle; las misiones ya no lo paran, y puedes tocar la etapa siguiente.","Dificultad ajustada hasta la etapa 30 (el jefe 30 pide el equipo de Orin).","Guía para llevar la primera esquirla a Daren.",{"h":"✨ Interfaz"},"Las tarjetas flotantes se cierran también pulsando fuera.","Los iconos de estado del oso se ven dentro de la arena."]},{"v":"Alfa 0.3","d":"2 de diciembre de 2026","n":[{"h":"💪 Poder"},"Nuevo Poder en la línea de la etapa: suma tu equipo, los puntos gastados en el árbol de habilidades y el nivel de tus personajes (la media del equipo).","Cada etapa tiene un poder recomendado: es el MÍNIMO para ganar jugando bien (habilidades, pociones, magias). Por debajo (rojo), el enemigo te dará una paliza; justo (amarillo); con margen (verde).","Toca el Poder para ver el de cada personaje desglosado y cómo subirlo.",{"h":"⚔️ El Clan es otro juego"},"Desde el Clan Musaäshi (etapa 31) los enemigos son mucho más duros: hay que farmear, fabricar y mejorar equipo. Con pociones solas no basta.","Subir del nivel 30 al 40 cuesta bastante más; antes del 30, algo menos.","La etapa 40 pide varias piezas moradas y la 50, el protagonista entero en legendario.",{"h":"🛡️ Equipo y Taller"},"8 piezas legendarias nuevas para el protagonista (nombres provisionales). La Escama de dragón cae mucho más.","Mejorar piezas pide menos oro. Las piedras de mejora caen el doble y su coste sube nivel a nivel (mucho cerca del 50).","Las recetas ya no piden materiales de enemigos que todavía no has visto (por ejemplo, los guantes verdes ya no piden Ceniza ardiente).","El Murciélago alfa (etapa 35) suelta su propio material, el Ala de murciélago alfa.",{"h":"🌳 Habilidades y combate"},"Las tres redes de habilidades tienen ahora los mismos nodos (72, 12 de cada estadística) y cada nodo da más. Nuevo cuadro «Poder del árbol».","La vida ya no se llena al pasar de etapa: solo se cura del todo al repetir la misma.","Aviso con pausa al llegar a una etapa sin superar con las habilidades en automático.","Botones bloqueados con el candado nuevo."]},{"v": "Alfa 0.2.5", "d": "2 de diciembre de 2026", "n": [{"h": "🧍 Personajes y equipo"}, "Equipo para todos: cada personaje tiene 10 huecos, las piezas se comparten y Lyra lleva bastón.", "Nueva estadística Sanación: la cura de Lyra depende de su ataque (el bastón da ataque).", "Destruir equipo sobrante da piedras según la rareza y la mitad de lo gastado en subirlo.", "Taller: armas en Espadas y Bastones, y piezas azules y moradas de todos los tipos.", "Provocar de Lyra gasta 1 segmento y reduce un 30 % el daño que recibe.", "Habilidades: eliges la habilidad desde el hueco libre y se confirma antes de quitar una equipada.", {"h": "🎨 Pantallas más bonitas"}, "Nueva cabecera con marco dorado, título pequeño y los contadores debajo.", "Cartas del equipo con doble marco dorado y un círculo brillante a los pies. El nivel ya no tapa la cabeza.", "Estadísticas, Colección, Invocación y Mochila usan el mismo círculo brillante y marco.", "Cuando un personaje cae en combate, su carta se pone en gris y lo muestra de rodillas, igual que en la arena.", "Menú de farmeo con fondos nuevos de bosque y mina.", {"h": "🎁 Cofre y farmeo"}, "Al volver atrás entre zonas puede salir un cofre con pergaminos de farmeo (x2 durante 30 min). Cada victoria desde el último cruce sube un 2 % la probabilidad (máximo 50 %) y hay un tope de 3 cofres al día.", "Fundir 50 Acero del Clan en 1 Sello del Clan; tutorial guiado la primera vez que consigues Acero del Clan.", {"h": "🦇 Etapa 35"}, "Murciélago alfa: nuevo jefe con ataque propio (chupasangre), punto de control y mascota.", {"h": "💰 Comercio y oro"}, "Se puede vender a Daren y a Orin; los comerciantes tienen oro máximo y se rellenan a medianoche.", "Límites diarios de botín y de compra de objetos.", "Oro reequilibrado: jefes x8 solo la primera vez y precios de materiales mucho mayores."]},{"v": "Alfa 0.2.1", "d": "1 de diciembre de 2026", "n": [{"h": "🌟 Redes de habilidades"}, "Cada personaje tiene ahora su propia red de habilidades, con un laberinto distinto: Kuro una telaraña, Valerius un laberinto circular con murallas y Lyra una espiral.", "Ganas 2 puntos por nivel. Los nodos son más pequeños y hay muchos más; algunos caminos están cortados y hay que rodear.", "Cada personaje tiene 7 habilidades repartidas por su red. Las que todavía no existen salen en gris con «Próximamente».", "Puedes desbloquear todas las habilidades que quieras, pero solo llevar 4 equipadas a la vez. Se equipan solas si hay hueco; toca una equipada para quitarla.", "El Ataque final de Valerius, la Bendición de Lyra y Provocar ahora se desbloquean en sus redes. Si ya los tenías, te los he dejado puestos.", "Nueva habilidad de Kuro, Sombras (el golpe ignora la defensa), y nodos de barra amarilla en el borde de la red (hasta 4 segmentos).", "El mapa de la red se puede mover con el dedo y acercar o alejar (pellizco, rueda del ratón o barra de zoom). Restablecer es gratis.", {"h": "⚔️ Combate"}, "Nueva habilidad de Valerius, el Golpe quebrantador: carga un momento y da dos cortes en cruz que bajan la defensa del enemigo un 75 % durante 3 turnos suyos. Gasta 1 segmento.", "Cada habilidad, magia y objeto muestra cuántos segmentos de barra amarilla gasta.", "Submenú «Habilidades» en el menú de combate, con tus habilidades equipadas.", "El modo automático se configura por personaje: «Inteligente» o tus propias prioridades. Solo funciona en etapas e incursiones ya superadas.", "Combate más ágil: las barras de turno ya no se paran y las animaciones van más rápido. Con el menú de órdenes abierto todo va en cámara lenta.", "Gesto al lanzar magias, con dibujos para Kuro, Lyra y Valerius, y también al usar objetos.", "Los personajes ya no desaparecen un instante al atacar o lanzar una habilidad.", "Los enemigos sin dibujos de ataque embisten al aliado para que se vea quién ataca.", "Orin pausa el combate al tocarlo y dice «¡Viajero, ven aquí!».", {"h": "🐾 Mascotas y magias"}, "Cada mascota tiene su propia pasiva (velocidad, crítico, defensa, veneno…). Las que aún no has descubierto ocultan su pasiva y sus subestadísticas.", "Las gemas de magia tienen su propia pestaña, «Magias», dentro de Personajes.", {"h": "🎨 Iconos y pantallas"}, "Iconos propios en el menú, la cabecera, materiales, objetos, magias, equipo, estados y la red de habilidades.", "La pestaña «Acerca de» pasa a llamarse «Novedades». La música de inicio suena más baja.", "En el mapa, la etapa que aún no has superado se marca con ⚔ y un brillo.", "Se han eliminado las cartas Radiantes.", {"h": "🪵 Farmeo y equipo"}, "Menú de farmeo táctil: toca el árbol o la mina, el cajón para recoger y la burbuja para quitar. Tocando la carta de quien está farmeando lo traes al combate.", "Las recetas del Taller muestran la madera, con botones «Ir a talar» e «Ir a minar».", "Cada pieza muestra su nivel en la esquina. La Mochila brilla cuando tienes piezas nuevas y cada objeto indica su probabilidad de botín.", "Subir de nivel una pieza cuesta el triple de piedras. La Piedra de Ascensión de los jefes cae un 10 % al repetir y una segura solo la primera vez.", {"h": "⚖️ Equilibrio"}, "El principio es más duro; la dificultad es media de la etapa 11 a la 30 y alta desde la 31.", "El Ataque final de Valerius se ha rebajado un poco.", {"h": "🔧 Arreglos"}, "Las piezas azules guardadas cuando eran verdes ya no se quedan sin estadísticas.", "Varios arreglos de ventanas apiladas al volver de estar ausente."]},{"v": "Alfa 0.2", "d": "30 de noviembre de 2026", "n": [{"h": "🏰 Incursiones"}, "Primera incursión: el Cubil de Nika, la guarida del Lobo alfa. Son 5 combates seguidos, con 2 entradas al día y 3 dificultades. Tiene su propio tutorial.", "La velocidad x2 se desbloquea en una incursión cuando la superas entera una vez.", {"h": "🛡️ Equipo"}, "Nueva Piedra de Ascensión: la sueltan todos los monstruos y, junto con oro, sirve para subir de nivel las piezas que llevas puestas.", "Cada rareza de equipo tiene ahora su propio nivel máximo.", "Nuevas armaduras del Clan y del Jabalí alfa en el Taller. La katana legendaria pasa a llamarse «Rompecráneos».", "Las dos últimas recompensas de equipo de Orin (niveles 25 y 30) ahora son azules.", "La moneda del juego pasa a llamarse «oro».", {"h": "👤 Protagonista"}, "El nombre que se propone para el protagonista en las partidas nuevas es ahora «Kuro» (se puede cambiar). Si ya tenías partida, tu nombre no cambia.", {"h": "🔧 Arreglos"}, "Si Lyra se queda sola, ya no cura con su ataque básico (así el combate no se atasca), pero sigue pudiendo usar objetos, como pociones o la Pluma de fénix para revivir a un compañero.", "El tutorial del golpe crítico para el combate y espera a que toques: ya no se puede perder."]},{"v": "Alfa 0.1","d": "30 de noviembre de 2026", "n": [{"h": "⚔️ Combate y enemigos"}, "Nuevo estado «Aturdido»: el personaje pierde 3 turnos (💫 sobre la cabeza). La Panacea lo cura.", "La Bestia invocada (etapa 30) es ahora un jefe animado, enorme, con aura. Se carga temblando antes de atacar, golpea con fuerza y ruge al empezar el combate. Tiene un segundo ataque en área, «Caída del cielo»: sale volando, deja una sombra sobre el equipo y cae con una onda de choque (al 50 % y al 25 % de su vida).", "Orin sale en una escena especial la primera vez que vas a enfrentarte a la Bestia (también para quien ya la había pasado).", "Monstruos nuevos con dibujo y animación propios: murciélago, serpiente, araña y oso. La Llamarada (monstruo de fuego volador) sustituye a la Bomba.", "Ataques nuevos con efectos para el lobo (zarpazo con arrancada), el jabalí (embestida con cabezazo), el murciélago (picado con ondas sonoras) y la serpiente (se enrosca y muerde). Cada monstruo ataca a su manera, con polvo, estelas y golpes con peso.", "Lobo alfa: aúlla con ondas antes de atacar, su aura late y salta con más fuerza.", "Nuevo jefe: el Jabalí alfa (etapa 20), con su ataque «Carga devastadora», su mascota y el Colmillo del Jabalí alfa.", "Los enemigos que saltan o embisten ya no se pasan del aliado ni se salen de la arena.", "El aro azul de la esquiva perfecta se cierra justo en el momento del golpe de cada enemigo, y el aro del golpe crítico sale en el cuerpo del enemigo.", {"h": "👥 Personajes y mascotas"}, "Valerius y el protagonista ya no cambian de tamaño al atacar: se ven igual que cuando están parados.", "Cuando un personaje cae, Valerius queda más pequeño y solo celebran la victoria los aliados que siguen vivos.", "Si caen los tres, sale un cartel triste con el mensaje del punto de control y una pausa antes de reaparecer.", "Nuevas mascotas: Murciélago, Serpiente, Araña, Oso, Bestia invocada y Jabalí alfa. Cada enemigo nuevo con buen dibujo se puede coleccionar.", {"h": "🔮 Magias y gemas"}, "Magias comunes (Escudo de luz, Relámpago, Hielo y Foco) y raras (Prisa y Reflejos). Las comunes gastan media barra amarilla y las raras la barra entera.", "La fusión de esquirlas da una gema al azar: casi siempre una común y, con algo de suerte, una rara.", "Foco dura 3 turnos de cada personaje, con 80 % de crítico y mucho más daño crítico.", "El apartado de gemas sale en gris y bloqueado hasta que consigues tu primera gema.", {"h": "🗺️ Progreso y menús"}, "En las etapas ya superadas, tras cada victoria el equipo se cura por completo.", "El resumen al volver de estar fuera muestra las misiones completadas, el avance de las que siguen en marcha y la barra de experiencia de cada personaje.", "La experiencia se ve en la carta del personaje y en Estadísticas, y hay un tutorial de la carta (también se puede ver desde Pruebas).", "Mochila: las piezas nuevas que mejoran tu equipo salen marcadas como «NUEVO».", "Orin: la charla nueva del secreto brilla hasta que se lea.", "El botón de ir atrás en un tramo sin superar te lleva a la primera etapa del tramo, no al punto de control.", {"h": "🎬 Pantalla de inicio y juego"}, "El juego pasa a llamarse «Sombra de Ángel: Réquiem», con logo, icono propio y logo al compartir el enlace.", "Pantalla de inicio con música, fundido al entrar y menú: Continuar / Comenzar, Nueva partida (con aviso), Cargar partida y Opciones de música.", "Aviso de versión de prueba (Alfa 0.1) en la pantalla de inicio.", "Nueva pestaña «Novedades» con la versión, estas notas y los derechos de autor."]}];
function aboutInit(){var e=$("aboutv");if(!e)return;
 e.innerHTML='<h3>Sombra de Ángel: Réquiem</h3><p class="dim">Versión '+VERSION+'</p><h3>Notas de la versión</h3>'+VERNOTES.map(function(x){return'<p><b>Versión '+x.v+'</b> · <span class="dim">'+x.d+'</span></p><ul class="vn">'+x.n.map(function(t){return typeof t==='string'?'<li>'+t+'</li>':'</ul><h4>'+t.h+'</h4><ul>'}).join("")+'</ul>'}).join("")+'<h3>Derechos de autor</h3><p>© 2026 ErosRa. Todos los derechos reservados.</p><p class="dim">Sombra de Ángel: Réquiem, su historia, personajes, textos, imágenes y música son obra de su autor, que es titular de los derechos de autor. No se permite copiarlo, distribuirlo, modificarlo ni utilizarlo con fines comerciales (venderlo o ganar dinero con él) sin permiso expreso y por escrito del autor.</p>'}
function initTut(){buildTut(-1);$("p-tut").addEventListener("click",function(e){var pb=e.target.closest("button[data-pop]");if(pb){POPS[+pb.dataset.pop][3]();return}var b=e.target.closest("button[data-t]");if(!b)return;buildTut(+b.dataset.t)})}
var npcOpen=-1,npcTab="",npcKey="",sayT=0,orinOpen=false;
var DLN=0;
function darenLine(){
 var L=(S.gnu>0||(S.mats.esquirla||0)>0)?["¡Esas esquirlas! Cuando reúnas bastantes, fúndelas en la Mochila y saldrá una gema de magia. Equípala en Magias (Personajes → Magias) y tendrás magia en combate.","Los viejos del clan decían que la magia pide paciencia… y mucho mineral."]:["Hmm… Dicen que del mineral nace una energía…","Quizás, si lo picas lo suficiente…","…y con la suficiente maestría, claro…","(Daren padre se queda pensando, mirando el mineral que llevas.)"];
 return L[DLN++%L.length]}
function say(t){clearInterval(sayT);var e=$("npcsay"),i=0;e.textContent="";sayT=setInterval(function(){i++;e.textContent=t.slice(0,i);if(i>=t.length)clearInterval(sayT)},25)}
function npcQuestLine(q){var o=qs(q);if(q.kind==="craft")return o.st===0?"Tengo un encargo que te enseñará a forjar. ¿Te interesa?":o.st===1?"¿Ya has forjado la katana? Mira en el Taller lo que te falta.":o.st===2?"¡Mira qué buena pieza! Toma tu recompensa.":"Ya sabes forjar. Por ahora no tengo más encargos.";return o.st===0?"Tengo un encargo para ti. ¿Te interesa?":o.st===1?"¿Cómo va el encargo? Aún te faltan "+(q.goal-o.n)+".":o.st===2?"¡Lo lograste! Toma tu recompensa.":"Gracias por tu ayuda. Por ahora no tengo más encargos."}
function craftQBox(q,o){
 var rc=RCP.filter(function(x){return x[0]===q.item})[0],cost=rc?rc[1]:{},e=EQ[q.item];
 return '<div class="qbox"><b style="color:var(--gold)">📜 '+q.n+'</b><div class="dim qtut">'+q.d+'</div><div class="dim">Recompensa: '+fmt(q.gil)+' oro · '+q.cry+' cristales · 1 pieza forjada de nivel 32 (anillo o pendientes)</div>'+
  (o.st===1?'<div style="margin-top:6px"><b>Objetivo:</b> fabricar la '+e[2]+' '+e[0]+'. Materiales:</div><div class="crm">'+Object.keys(cost).map(function(m){var n=S.mats[m]||0;return '<span class="'+(n>=cost[m]?"ok":"no")+'">'+MAT[m][1]+' '+MAT[m][0]+' '+n+'/'+cost[m]+'</span>'}).join("")+'</div>':"")+
  (o.st===0?'<div class="sumrow"><button class="btn" data-q="acc" data-id="'+q.id+'">Aceptar misión</button></div>':o.st===1?'<div class="sumrow"><button class="btn" data-q="go" data-id="'+q.id+'">Ir al Taller</button></div>':o.st===2?'<div class="sumrow"><button class="btn" data-q="claim" data-id="'+q.id+'">Recoger recompensa</button></div>':'<div class="dim" style="color:#7be07b">✔ Completada · recibiste '+(o.got||"")+'</div>')+'</div>'}
function updNpc(){
 var k=npcOpen+"|"+npcTab+"|"+(S.npc?1:0)+(S.mt?1:0)+(orinOpen?1:0)+"|"+Math.floor(orinCdLeft()/60000)+"|"+(npcOpen===0?JSON.stringify(S.mats):"")+"|"+QS.map(function(q){var o=qs(q);return o.st+"."+o.n}).join(",");if(k===npcKey)return;npcKey=k;
 $("npcl").hidden=npcOpen>=0;$("npcv").hidden=npcOpen<0;
 if(npcOpen<0){$("npcl").innerHTML=NPCS.map(function(n,i){
   if(i===1){if(!S.mt)return"";return orinCard()}
   if(!S.npc)return"";
   var f=QS.some(function(q){return q.npc===i&&qs(q).st<=0||q.npc===i&&qs(q).st===2});return '<div class="up"><div><span class="npcmini">'+n.img()+'</span><b style="color:var(--gold)">'+n.n+'</b> <span class="dim">'+n.r+'</span>'+(f?' <b style="color:#ff8">❗</b>':'')+'</div><button class="btn" data-hab="'+i+'">Hablar</button></div>'}).join("");return}
 var n=NPCS[npcOpen];$("npcshop").hidden=npcTab!=="shop";$("npcquest").hidden=npcTab!=="quest";
 var h="";QS.forEach(function(q){if(q.npc!==npcOpen)return;var o=qs(q);
  if(q.kind==="craft"){h+=craftQBox(q,o);return}
  h+='<div class="qbox"><b style="color:var(--gold)">📜 '+q.n+'</b><div class="dim">'+q.d+'</div><div class="bar"><i style="width:'+(o.n/q.goal*100)+'%;background:var(--hp)"></i></div><div class="dim">Progreso: '+o.n+' / '+q.goal+'</div><div class="dim">Recompensa: '+fmt(q.gil)+' oro · '+q.cry+' cristales · 1 pieza de equipo al azar</div>'+
  (o.st===0?'<div class="sumrow"><button class="btn" data-q="acc" data-id="'+q.id+'">Aceptar misión</button></div>':o.st===1?'<div class="sumrow"><button class="btn" data-q="go" data-id="'+q.id+'">Viajar a la Selva</button></div><div class="dim">Se combate en la pestaña Batalla. También puedes usar ◀ ▶ y «Repetir etapa» allí. Con el juego cerrado o en segundo plano también cuenta (a la mitad de velocidad), pero solo en etapas ya superadas.</div>':o.st===2?'<div class="sumrow"><button class="btn" data-q="claim" data-id="'+q.id+'">Recoger recompensa</button></div>':'<div class="dim" style="color:#7be07b">✔ Completada · recibiste '+(o.got||"")+'</div>')+'</div>'});
 $("npcquest").innerHTML=h;
}
/* Ficha de Orin en la pestaña NPCs: no se le puede «hablar» desde aquí; hay que encontrarlo en combate. */
function orinCard(){
 var n=NPCS[1],done=orinDone(),stages=Object.keys(APP).map(Number).sort(function(a,b){return a-b}),nxt=-1;
 var rows=stages.map(function(e,i){
  var qa=QS.filter(function(q){return q.npc===1&&q.at===e})[0],used=e===ORIN_END?done:(qa&&qs(qa).st>=1); /* en la 30 solo entrega la última misión; después ya no vuelve a esa etapa, solo hace visitas de paso */
  if(!used&&nxt<0)nxt=e;
  var pc='siempre';
  return used?'<div style="color:#7be07b">✔ Etapa '+e+' <span class="dim">· ya la visitaste</span></div>':'<div>'+(e===nxt?'👉':'🔒')+' Etapa '+e+' · '+pc+'</div>'}).join("");
 var act=QS.filter(function(q){return q.npc===1&&qs(q).st===1})[0],hint=act?'<div class="dim" style="margin-top:6px">Cuando termines «'+act.n+'» ('+qs(act).n+' / '+act.goal+'), búscalo en la etapa '+act.dv+' para entregarla. '+msTxt(act)+'</div>':'';
 var ql=QS.filter(function(q){return q.npc===1}).map(function(q){var o=qs(q);
  return !qOpen(q)?'<div class="dim">🔒 ???</div>':o.st===3?'<div style="color:#7be07b">✔ '+q.n+' <span class="dim">· '+(o.got||"")+'</span></div>':o.st===2?'<div><b style="color:#ff8">❗ '+q.n+'</b> · ¡completada! Entrégasela a Orin en la etapa '+q.dv+'.</div>':o.st===1?'<div>📜 '+q.n+' <span class="dim">· '+o.n+' / '+q.goal+' · desde la etapa '+q.ms+'</span></div>':'<div><b style="color:#ff8">❗ '+q.n+'</b> <span class="dim">· sin aceptar</span></div>'}).join("");
 var pend=QS.some(function(q){return q.npc===1&&qs(q).st===2});
 return '<div class="up"><div><span class="npcmini">'+n.img()+'</span><b style="color:var(--gold)">'+n.n+'</b> <span class="dim">'+n.r+'</span>'+(pend?' <b style="color:#ff8">❗</b>':'')+'</div><button class="btn" data-orin="1">'+(orinOpen?'▴ Ocultar':'▾ Ver info')+'</button></div>'+
  (orinOpen?'<div class="qbox" style="margin:0 0 8px"><div class="dim">Da misiones, reparte equipo hasta nivel 30 y <b>vende materiales de la Selva</b> (los raros, muy caros) cada vez que lo encuentres. No se le habla desde aquí: búscalo <b>en combate</b>, asoma por un lateral («Tss…»; tócalo). Cada etapa de su recorrido sirve una vez y solo sale si tiene algo que darte o recoger. Además, <b>de vez en cuando se deja ver de paso</b> por cualquier etapa de la Selva (como mucho una vez cada 2 horas, también con el juego cerrado): entonces puedes comprarle y entregarle misiones ya cumplidas, y te da la siguiente solo si ya has llegado a su etapa.</div><div class="dim" style="margin-top:4px">'+(orinCdLeft()?"⏳ Próxima visita de paso posible en "+afkHours(orinCdLeft()/1000)+".":"✨ Ya puede dejarse ver de paso: entra en un combate de la Selva.")+'</div>'+
  '<div style="margin-top:6px"><b>Dónde encontrarlo</b> <span class="dim">(en estas etapas sale seguro si tiene algo para ti)</span></div><div style="margin-top:4px">'+rows+'</div>'+hint+'<div style="margin-top:8px"><b>Misiones</b></div>'+ql+'</div>':'');
}
function initNpc(){
 $("npcl").addEventListener("click",function(e){if(e.target.closest("button[data-orin]")){orinOpen=!orinOpen;npcKey="";render();return}var b=e.target.closest("button[data-hab]");if(!b)return;npcOpen=+b.dataset.hab;npcTab="";var n=NPCS[npcOpen];$("npcface").innerHTML=n.img();bob($("npcface").firstChild,1400);$("npcname").textContent=n.n+" · "+n.r;say(n.hi);npcKey="";render()});
 $("npcmenu").addEventListener("click",function(e){var b=e.target.closest("button[data-n]");if(!b)return;var d=b.dataset.n;
  if(d==="exit"){say("¡Hasta luego!");npcOpen=-1;npcTab=""}
  else if(d==="talk"){npcTab="";say(darenLine());if(S.tutEsq===1){S.tutEsq=2;dirty=true}}
  else{npcTab=d;say(d==="shop"?"Mira lo que tengo. ¡Todo a buen precio!":npcQuestLine(QS.filter(function(q){return q.npc===npcOpen})[0]))}
  npcKey="";render()});
 $("npcquest").addEventListener("click",function(e){var b=e.target.closest("button[data-q]");if(!b)return;var q=qById(b.dataset.id)||QS[0],o=qs(q),d=b.dataset.q;
  if(d==="acc"){o.st=1;o.n=0;log("Misión aceptada: "+q.n+".")}
  else if(d==="claim"){qClaim(q)}
  else if(d==="go"){if(q.kind==="craft"){crCat="arma";crSub="arma";crOpen=q.item;crKey="";document.querySelector('.tab[data-p="craft"]').click();return}S.loop=true;S.lpR=0;travel(24);document.querySelector('.tab[data-p="battle"]').click();return}
  say(npcQuestLine(q));npcKey="";render()});
}
var AFK_SLOW=.5;
/* AFK (equilibrio 2026-11-29, copia en tools/equilibrio/afkfn.js): estima la duración REAL de un combate (turnos, animaciones y defensa del enemigo; el ×1,35 +3 s lo ajusta al combate de verdad) y la divide por AFK_SLOW (= la mitad de rápido que jugando).
 w = 0..1 = si tu equipo aguanta: vida del equipo frente al daño que recibe mientras mata al enemigo (con la cura de la sanadora). Por debajo de 0,6 no hay victorias; desde 1,2, todas. Antes contaba victorias contra jefes que de verdad se ganaban el 4 % de las veces. */
function afkRate(){var f=foeOf(S.stage),tm=team(),dps=0,hp=0,heal=0,red=0,fd=foeDefAt(f,f.lv);
 tm.forEach(function(id){var s=st(id),turn=300/s.vel;hp+=s.hp;red+=dred(s.def,f.lv)/tm.length;
  if(s.heal){var tot=0;tm.forEach(function(j){tot+=s.atk*LYK*(1+s.sa/100)});heal+=tot/(turn+2.35)}
  else dps+=s.atk*3*(1-dred(fd,S.own[id].lv||1))/(turn+(id===26?1.33:.76))+(id===24?s.atk*ULTM/CMDT[24]:0)});
 var T=eMaxOf(f)/Math.max(1e-9,dps)+4,ed=eAtkOf(f)*3*(1-red)/(300/foeVelOf(f)+.56),sv=ed<=heal?99:hp/((ed-heal)*(T-4));
 return{t:(T*1.35+3)/AFK_SLOW,w:Math.max(0,Math.min(1,(sv-.6)/.6))}}
/* Resumen al volver del AFK: foto del estado antes y después; si cambió algo sale una ventana con oro, victorias, experiencia, materiales, misiones… */
function afkSnap(){var o={pets:JSON.parse(JSON.stringify(S.pets||{})),bag:S.bag.length,gil:S.gil,kills:S.kills,cry:S.cry,mats:JSON.parse(JSON.stringify(S.mats)),lv:{},xp:{},fm:{},q:{},qn:{},items:JSON.parse(JSON.stringify(S.items))};
 Object.keys(S.own).forEach(function(id){o.lv[id]=S.own[id].lv||1;o.xp[id]=S.own[id].xp||0});
 JOBK.forEach(function(j){o.fm[j]=S.farm[j].store});QS.forEach(function(q){o.q[q.id]=qs(q).st;o.qn[q.id]=qs(q).n||0});return o}
function afkHours(t){t=Math.round(t/60);var h=Math.floor(t/60),m=t%60;return(h?h+" h":"")+(h&&m?" ":"")+(m||!h?m+" min":"")}
function afk(away){
 var full=Math.min(away,8*3600);if(full<=30)return;
 var b=afkSnap(),msg=afkCore(away);farmTick();
 var a=afkSnap(),ln=[],g=a.gil-b.gil,k=a.kills-b.kills,mt=[],xl=[],i;
 if(k>0)ln.push("<li>⚔️ <b>"+fmt(k)+"</b> victorias</li>");
 if(g>0)ln.push("<li>💰 <b>+"+fmt(g)+"</b> oro</li>");
 if(a.cry>b.cry)ln.push("<li>🔮 <b>+"+(a.cry-b.cry)+"</b> cristales</li>");
 Object.keys(S.own).forEach(function(id){var l0=b.lv[id],l1=a.lv[id];if(l0===undefined)return;var t=a.xp[id]-b.xp[id],l;for(l=l0;l<l1;l++)t+=xpNeed(l);if(t>0||l1>l0){var o1=S.own[id],cap=l1>=lvMax(o1),pc0=Math.min(100,b.xp[id]/xpNeed(l0)*100),pc1=cap?100:Math.min(100,a.xp[id]/xpNeed(l1)*100),up=l1>l0; /* barra de experiencia (2026-11-30): morado fuerte = lo que tenías; morado flojo = lo que has subido; si subes de nivel, la 1.ª barra se llena hasta el máximo y sale una 2.ª con el trozo del nivel nuevo */
  xl.push('<li class="xrow"><div><b>'+esc(CH[id][0])+'</b> <span class="dim">Nv '+l0+(up?' → ':'')+(up?'<b>'+l1+'</b>':'')+(cap&&up?' (tope)':'')+'</span>'+(up?' <span class="xup">+'+(l1-l0)+'</span>':'')+'</div><div class="afkx"><i class="a0" style="width:'+pc0+'%"></i><i class="a1" style="left:'+pc0+'%;width:'+((up?100:pc1)-pc0)+'%"></i></div>'+(up&&!cap?'<div class="afkx"><i class="a1" style="width:'+pc1+'%"></i></div>':'')+'</li>')}});
 Object.keys(a.mats).forEach(function(m){var d=(a.mats[m]||0)-(b.mats[m]||0);if(d>0&&MAT[m])mt.push(MAT[m][1]+" "+MAT[m][0]+" ×"+d)});
 var pl=[]; /* MASCOTAS EN EL RESUMEN (2026-12-04, pedido del usuario): estrellas nuevas, mascota nueva y niveles ganados mientras estabas fuera (antes solo salía en el registro) */
 PKEYS.forEach(function(k){var a0=S.pets[k],b0=b.pets[k]||{n:0,lv:1,xp:0};if(!a0||!PETS[k])return;var s0=petStars(k,b0.n),s1=petStars(k,a0.n),l0=b0.lv||1,l1=a0.lv||1,t=[];
  if(s1>s0)t.push(s0?'★'+s0+' → <b>★'+s1+'</b>':'<b>¡Nueva mascota!</b> ★'+s1);
  if(a0.n>b0.n){var nx=PETS[k].s[s1];t.push(fmt(b0.n)+' → <b>'+fmt(a0.n)+'</b> victorias <b>(+'+fmt(a0.n-b0.n)+')</b>'+(nx?' · '+(s1?'★'+(s1+1):'1.ª ★')+' a las '+fmt(nx):''))} /* progreso hacia la siguiente estrella aunque no la hayas conseguido (2026-12-04, pedido del usuario) */
  if(l1>l0)t.push('Nv '+l0+' → <b>'+l1+'</b>'+([10,20,30].some(function(v){return l0<v&&l1>=v})?' · ¡nueva subestadística!':''));
  if(t.length)pl.push('<li>🐾 <b>'+PETS[k].n+'</b> <span class="dim">'+t.join(' · ')+'</span></li>')});
 if(a.bag>b.bag)mt.push("🎁 Piezas de equipo ×"+(a.bag-b.bag)+" <span class='dim'>(en la Mochila)</span>");
 JOBK.forEach(function(j){var d=a.fm[j]-b.fm[j];if(d>0)mt.push((j==="wood"?"🪵 Madera":"⛏️ Mineral")+" ×"+d+" <span class='dim'>(en el almacén de Farmeo)</span>")});
 var qd=QS.filter(function(q){return b.q[q.id]!==undefined&&b.q[q.id]<2&&a.q[q.id]>=2}).map(function(q){return "<li>✅ Misión completada: <b>"+esc(q.n)+"</b></li>"});
 /* Misiones de derrotar enemigos que siguen en marcha: cuánto se ha avanzado mientras estabas fuera (2026-11-30) */
 QS.forEach(function(q){if(q.goal&&a.q[q.id]===1&&b.q[q.id]===1&&(a.qn[q.id]-b.qn[q.id])>0)qd.push("<li>📜 Misión en marcha: <b>"+esc(q.n)+"</b> · <b>"+a.qn[q.id]+" / "+q.goal+"</b> <span class='dim'>(+"+(a.qn[q.id]-b.qn[q.id])+" mientras estabas fuera)</span></li>")});
 if(!ln.length&&!xl.length&&!pl.length&&!mt.length&&!qd.length&&!msg)return;
 ST0(function(){[].forEach.call(document.querySelectorAll(".ovl.afkov"),function(x){x.remove()}); /* nunca dos resúmenes apilados */
  var o=document.createElement("div");o.className="ovl afkov";
  o.innerHTML='<div class="win long"><h2>💤 Mientras estabas fuera</h2><p class="dim" style="text-align:center">Has estado fuera <b>'+afkHours(away)+'</b>'+(away>8*3600?" (se cuentan 8 h como máximo)":"")+'.</p>'+(msg?'<p>'+msg+'</p>':"")+(ln.length?'<ul>'+ln.join("")+'</ul>':"")+(xl.length?'<h3>Experiencia</h3><ul>'+xl.join("")+'</ul>':"")+(pl.length?'<h3>Mascotas</h3><ul>'+pl.join("")+'</ul>':"")+(mt.length?'<h3>Materiales</h3><ul><li>'+mt.join("</li><li>")+'</li></ul>':"")+(qd.length?'<h3>Misiones</h3><ul>'+qd.join("")+'</ul>':"")+'<p><button class="btn">'+(msg?"Entendido":"¡Genial!")+'</button></p></div>';
  o.addEventListener("click",function(e){if(e.target.closest("button"))o.remove()});document.body.appendChild(o)},1200)}
/* AFK con bucle por trayecto (2026-12-03): las victorias se reparten entre las etapas elegidas (una vuelta = la suma de sus tiempos); si el equipo no aguanta la MÁS difícil (menor `w`), no hay victorias. Cada etapa da su oro, materiales, experiencia y mascotas. */
function afkRoute(away){
 var st0=S.stage,T=0,w=1,g=0,k=0,mt={};S.route.forEach(function(n){S.stage=n;var r=afkRate();T+=r.t;w=Math.min(w,r.w)});
 if(w<=0){S.stage=st0;var m2="Tu equipo no pudo con alguna etapa de tu trayecto: sin conexión no consiguió victorias. Antes de salir, quita del bucle las etapas que le cuesten.";log(m2);return m2}
 var kc=away/T*w,b=Math.floor(kc),rm=kc-b;
 S.route.forEach(function(n){var ki=b+(Math.random()<rm?1:0);if(ki<1)return;S.stage=n;g+=ki*rew();k+=ki;S.kills+=ki;qCount(ki);petKill(ki);giveXp(ki,true);var o=matBulk(ki);Object.keys(o).forEach(function(m){mt[m]=(mt[m]||0)+o[m]})});
 S.stage=st0;if(k<1)return "";S.gil+=g;
 log("Mientras no estabas (bucle de "+S.route.length+" etapas): +"+fmt(g)+" oro y "+fmt(k)+" victorias."+(Object.keys(mt).length?" Materiales: "+matTxt(mt)+".":""));return ""
}
function afkCore(away){
 away=Math.min(away,8*3600);if(away<=30||!team().length||INC)return "";
 if(S.stage>cp()){var m1="Estabas en un tramo sin superar el punto de control: sin conexión solo se avanza repitiendo una etapa anterior al último punto de control (◀ y «Repetir etapa»).";log(m1);return m1}
 if(rtOn())return afkRoute(away);
 var r=afkRate(),k=Math.floor(away/r.t*r.w);
 if(r.w<=0){var m2="Tu equipo no pudo con esta etapa: sin conexión no consiguió victorias. Antes de salir, déjalo en una etapa que gane con soltura.";log(m2);return m2}
 if(k<1)return "";
 var g=k*rew();S.gil+=g;S.kills+=k;qCount(k);petKill(k);giveXp(k,true);
 PZN=0;var mt=matBulk(k),pz=PZN;log("Mientras no estabas: +"+fmt(g)+" oro y "+fmt(k)+" victorias."+(Object.keys(mt).length?" Materiales: "+matTxt(mt)+".":"")+(pz?" Piezas de equipo: "+pz+".":""));
}
function cp(){return S.best>=35&&S.best<40?35:S.best>=10?Math.floor(S.best/10)*10:S.best>=5?5:0}
function nxc(){return S.best<5?5:(S.best>=30&&S.best<35)?35:(Math.floor(S.best/10)+1)*10}
function canGo(n){return n>=1&&n<=S.best+1&&(n<=cp()||(n===S.best+1&&(S.stage>=S.best||S.best<=cp()))||n===cp()+1)} /* a la etapa nueva solo desde la anterior: tras caer no se puede saltar directo al jefe */
function canLoop(){return S.stage<=cp()}
/* BUCLE POR TRAYECTO (2026-12-03, pedido del usuario): S.route = etapas sueltas elegidas en el mapa (solo anteriores o iguales al último punto de control), S.lpR=1 = el bucle es un trayecto. Al ganar se pasa a la siguiente etapa elegida y tras la última se vuelve a la primera, sin parar. */
function rtOn(){return !INC&&S.loop&&S.lpR&&S.route.length>0&&canLoop()}
function rtNext(n){var r=S.route,i;for(i=0;i<r.length;i++)if(r[i]>n)return r[i];return r[0]}
var RSEL=null; /* etapas marcadas mientras eliges el trayecto en el mapa (null = no eligiendo) */
function rsUpd(){var b=$("rsbar");if(!b)return;b.hidden=!RSEL||!!INC;if(!RSEL)return;var l=RSEL.slice().sort(function(a,c){return a-c});$("rstx").innerHTML="🗺️ Toca en el mapa las etapas del bucle (sueltas, solo hasta la 🚩 "+cp()+").<br>"+(l.length?"Elegidas: <b>"+l.join(", ")+"</b>":"<span class='dim'>Ninguna todavía.</span>")}
function rsDone(){var l=RSEL.slice().sort(function(a,c){return a-c});if(!l.length){log("Toca al menos una etapa del mapa.");return}RSEL=null;
 if(l.length===1){S.lpR=0;S.loop=true;if(S.stage!==l[0])travel(l[0]);log("Repites la etapa "+l[0]+".")}
 else{S.route=l;S.lpR=1;S.loop=true;if(l.indexOf(S.stage)<0)travel(l[0]);log("Bucle por trayecto: etapas "+l.join(", ")+". Al ganar la última vuelve a empezar. Tócalo otra vez para pararlo.")}
 dirty=true;render()}
/* Al tocar «Repetir etapa» apagado: tarjeta con las opciones (solo esta etapa · repetir el trayecto anterior · escoger etapas). Desde un tramo sin superar solo deja escoger etapas (avisa de que se pierde el avance). */
function loopAsk(){var fr=canLoop(),tt=lpOn(),o=document.createElement("div");o.className="ovl";
 o.innerHTML='<div class="win"><h2>🔁 Repetir en bucle</h2>'+(fr?"":'<p class="dim">Estás en un tramo sin superar: al empezar el bucle volverás atrás y perderás el avance de este tramo.</p>')+(tt?'<p>Puedes repetir etapas en bucle, sin parar: para farmear experiencia, oro y materiales.</p><div class="lpo"><button class="btn tuth ht" data-l="3">🗺️ Escoger etapas en el mapa</button></div></div>':'')+(tt?'<div hidden>':'')+'<div class="lpo">'+(fr?'<button class="btn" data-l="1">🔁 Solo esta etapa ('+S.stage+')</button>':"")+(S.route.length>1?'<button class="btn" data-l="2">▶ Mi trayecto anterior: '+S.route.join(", ")+'</button>':"")+'<button class="btn" data-l="3">🗺️ Escoger etapas en el mapa</button><button class="btn" data-l="0">Cancelar</button></div>'+(tt?'</div>':'')+'</div>';
 o.addEventListener("click",function(e){var b=e.target.closest("button");if(!b&&e.target!==o)return;if(tt&&(!b||b.dataset.l!=="3"))return;o.remove();var v=b?b.dataset.l:"0";
  if(v==="1"){S.lpR=0;S.loop=true}else if(v==="2"){S.lpR=1;S.loop=true;if(S.route.indexOf(S.stage)<0)travel(S.route[0])}else if(v==="3"){RSEL=tt?[]:fr&&!S.route.length?[S.stage]:S.route.slice();$("map").scrollIntoView({block:"center",behavior:"smooth"})}
  dirty=true;render()});document.body.appendChild(o)}
function rtOff(){if(S.lpR){S.lpR=0;S.loop=false;log("Bucle por trayecto desactivado.")}}
/* AUTO HABILIDADES BLOQUEADO LA PRIMERA VEZ (2026-12-01, idea del usuario): solo funciona en etapas ya superadas alguna vez (aunque no llegues al punto de control) y en incursiones ya superadas enteras. No se borra la preferencia `S.auto`. */
function autoOk(){return INC?fastOk():S.stage<=S.best}
function autoLockTxt(){return INC?"La primera vez que haces una incursión, las habilidades se lanzan <b>a mano</b>. El modo automático se abre cuando la superas entera.":"La primera vez que juegas una etapa, las habilidades se lanzan <b>a mano</b>. El modo automático se abre en las etapas que ya has superado."}
function autoLockPop(){popup('<h2>🔒 Habilidades a mano</h2><p>'+autoLockTxt()+'</p><p>Toca la carta de un personaje, entra en <b>«Habilidades»</b> y elige una. Puedes hacerlo antes de que se llene la barra amarilla: se usará sola en cuanto esté lista.</p>')}
function LKI(t){return t+'<img class="ic" alt="" src="'+IC.lock+'">'} /* botones bloqueados con el candado nuevo puesto directamente (2026-12-02), sin esperar al cambio automático de emojis */
var FRW=0; /* aviso al llegar a la etapa sin superar (2026-12-02, pedido del usuario): si el modo automático estaba en SÍ, el combate se PAUSA con una ventana «Continuar» (una vez por llegada: se rearma al estar en una etapa ya superada). Distinto del aviso de `tutAuto`, que no pausa. */
function frontWarn(){if(INC||!S.auto)return;if(S.stage<=S.best){FRW=0;return}if(FRW)return;FRW=1;frontShow()}
function frontShow(){if(document.querySelector(".ovl")){ST(frontShow,1500);return}tutPause=true;var o=document.createElement("div");o.className="ovl";o.innerHTML='<div class="win"><h2>⚔ ¡Has llegado a tu etapa '+S.stage+'!</h2><p>Aquí <b>no puedes usar habilidades automáticas</b>: es una etapa que aún no has superado y las habilidades se lanzan <b>a mano</b>.</p><p class="dim">Toca la carta de un personaje → «Habilidades» y elige una cuando su barra amarilla esté llena. El combate está en pausa hasta que continúes.</p><p><button class="btn">Continuar</button></p></div>';o.addEventListener("click",function(e){if(e.target.closest("button")){o.remove();tutPause=false}});document.body.appendChild(o)}
function travel(n){if(INC){log("En una incursión no se puede viajar.");return}n=Math.max(1,Math.min(S.best+1,n));if(n!==S.stage){if(!canGo(n)){log("No puedes volver a esa etapa hasta superar el punto de control de la etapa "+nxc()+".");render();return}var back=n<S.stage,zc=zoneIx(n)!==zoneIx(S.stage)&&S.best>=zoneStart(1);S.stage=n;
  /* Hacia atrás: combate nuevo con todos vivos y a tope. Hacia delante: se mantiene la vida y los caídos reviven con el 30 %. */
  team().forEach(function(id){var m=mhp(id);if(back){AH[id]=m;delete PSN[id];delete STN[id]}else if((AH[id]||0)<=0)AH[id]=Math.ceil(m*.3)});
  if(back){BF={};HT={};SHL={};FOT={};ICE=0;team().forEach(function(id){delete CQ[id]})}
  spawn();log("Viajas a la etapa "+n+(back?": tu equipo se recupera por completo.":"."));if(zc){var cpb=chestP();S.chW=0;if(cpb&&Math.random()<cpb)chestEvent()}}render()}
var SHOPB={potion:50,antidote:80,panacea:160,ultra:220,phoenix:1500,elixir:600} /* 2026-11-29: precio según lo raro que es el botín (pluma 1 % → 1500, antes 300) */,SHOPO=["potion","ultra","antidote","panacea","elixir","phoenix"];
/* LÍMITES DIARIOS DE OBJETOS (2026-12-01, pedido del usuario): de cada objeto de combate se pueden CONSEGUIR como botín `ITLIM[k][0]` al día y COMPRAR a Daren `ITLIM[k][1]` al día (a Daren «se le acaban» las existencias). Se renuevan a medianoche (mismo reloj anti-trampa que las incursiones, `incDay`). Estado: `S.itd={d:día,g:{k:botín de hoy},b:{k:compras de hoy}}`. Los objetos no caen en el AFK ni en incursiones. */
var ITLIM={potion:[30,20],antidote:[16,12],panacea:[10,8],ultra:[10,6],elixir:[6,4],phoenix:[4,2]};
function itDay(){var d=incDay(),o=S.itd;if(!o||o.d!==d)o=S.itd={d:d,g:{},b:{}};return o}
function itDropLeft(k){return Math.max(0,ITLIM[k][0]-(itDay().g[k]||0))}
function itBuyLeft(k){return Math.max(0,ITLIM[k][1]-(itDay().b[k]||0))}
function price(k){return Math.ceil(SHOPB[k]*Math.pow(1.08,Math.max(S.stage,S.best)-1))} /* por la etapa más lejana: viajar a la etapa 1 ya no abarata */
function buildShop(){
 var u=$("shopl");u.innerHTML="";
 SHOPO.forEach(function(k){
  var d=document.createElement("div");d.className="up";
  d.innerHTML='<div><div style="color:var(--gold)">'+ITEMS[k].n+' <span class="dim" data-own="'+k+'"></span></div><div class="dim">'+ITEMS[k].d+'</div></div><div class="sumrow"><button class="btn" data-buy="'+k+'" data-q="1"></button><button class="btn" data-buy="'+k+'" data-q="5"></button></div>';
  u.appendChild(d);
 });
 var sh=$("shops");if(sh){sh.addEventListener("click",sellClick);sh.addEventListener("input",sellInput);sh.addEventListener("change",function(e){var i=e.target.closest("input[data-sin]");if(i)sellRowUpd(i.closest("[data-sm]"),true)})}
 u.addEventListener("click",function(e){
  var b=e.target.closest("button[data-buy]");if(!b||b.disabled)return;
  var k=b.dataset.buy,q=+b.dataset.q,c=price(k)*q;
  if(itBuyLeft(k)<q){log("A Daren se le han acabado las existencias de "+ITEMS[k].n+" por hoy. Vuelve mañana.");render();return}
  if(S.gil>=c&&(S.items[k]||0)+q<=99){S.gil-=c;S.items[k]=(S.items[k]||0)+q;var itb=itDay();itb.b[k]=(itb.b[k]||0)+q;dirty=true;log("Compras "+ITEMS[k].n+" ×"+q+" por "+fmt(c)+" oro.");render()}
 });
}
function updShop(){
 $("shopgil").textContent=fmt(S.gil);updSell();
 [].forEach.call($("shopl").querySelectorAll("[data-own]"),function(x){x.textContent="(tienes "+(S.items[x.dataset.own]||0)+" · "+(itBuyLeft(x.dataset.own)?"hoy quedan "+itBuyLeft(x.dataset.own):"AGOTADO hoy")+")"});
 [].forEach.call($("shopl").querySelectorAll("button[data-buy]"),function(b){
  var k=b.dataset.buy,q=+b.dataset.q,c=price(k)*q;
  b.textContent="Comprar ×"+q+" · "+fmt(c)+" oro";
  b.disabled=S.gil<c||(S.items[k]||0)+q>99||itBuyLeft(k)<q;
 });
}
/* ===== Menú agrupado: los botones de abajo son grupos y las pestañas de cada grupo salen en una fila arriba. Los .tab originales (dentro de #tabs, ocultos) siguen siendo los que mandan: aquí solo se les reenvía el clic. ===== */
var ICTAB={battle:"battle",inc:"raid",stats:"stats",sk:"skills",mg:"magic",pet:"pet",farm:"farm",craft:"workshop",eq:"bag",col:"book",sum:"summon",npc:"npc",save:"save",tut:"help",about:"news",test:"test"},ICGR={battle:"battle",per:"chars",fab:"craft",inv:"bag",obt:"summon",npc:"npc",mas:"more"},GROUPS=[["battle","⚔️","Batalla",["battle","inc"]],["per","👥","Personajes",["stats","sk","mg","pet"]],["fab","🔨","Fabricar",["farm","craft"]],["inv","🎒","Mochila",["eq"]],["mkt","🏪","Mercado",["mkt"]],["obt","🔮","Obtener",["col","sum"]],["npc","🧙","NPCs",["npc"]],["soc","🤝","Social",["fri","chat","rank"]],["mas","⚙️","Más",["save","tut","about","test"]]],lastIn={};
function tabEl(p){return document.querySelector('#tabs .tab[data-p="'+p+'"]')}
function goPanel(p){var t=tabEl(p);if(t)t.click()}
function syncNav(){
 var cs=document.querySelector('#tabs .tab[aria-selected="true"]'),cur=cs?cs.dataset.p:"battle",h="",sub="",cg=null;
 GROUPS.forEach(function(g){var vis=g[3].filter(function(p){var t=tabEl(p);return t&&!t.hidden});if(!vis.length)return;
  var on=g[3].indexOf(cur)>-1,glow=vis.some(function(p){return tabEl(p).classList.contains("glow")}),lk=vis.every(function(p){return tabEl(p).classList.contains("lk")}),gc=gcur(),gdg=!!gc&&vis.indexOf(gc[0]==="map"?"battle":gc[0])>-1&&!(gc[0]==="map"&&!$("p-battle").hidden);if(on){cg=g;lastIn[g[0]]=cur}
  h+='<button class="tab'+(glow?" glow":"")+(lk?" lk":"")+(gdg?" gd":"")+'" role="tab" aria-selected="'+on+'" data-g="'+g[0]+'" aria-label="'+g[2]+'"><span class="ti">'+(ic(ICGR[g[0]])||g[1])+'</span><span class="tl">'+g[2]+'</span></button>'});
 var gt=$("gtabs");if(gt.dataset.h!==h){gt.dataset.h=h;gt.innerHTML=h}
 if(cg){var vs=cg[3].filter(function(p){var t=tabEl(p);return t&&!t.hidden});
  if(vs.length>1)sub=vs.map(function(p){var t=tabEl(p);return '<button class="crsub'+(p===cur?" on":"")+(t.classList.contains("glow")?" glow":"")+(t.classList.contains("lk")?" lk":"")+(gcur()&&gcur()[0]===p?" gd":"")+'" data-p="'+p+'">'+(ic(ICTAB[p])||t.querySelector(".ti").textContent)+' '+t.querySelector(".tl").textContent+'</button>'}).join("")}
 var st=$("subtabs");if(st.dataset.h!==sub){st.dataset.h=sub;st.innerHTML=sub}st.hidden=!sub;tapHint();
}
/* BRUMA DE INCURSIÓN (2026-12-01): jirones de niebla dibujados con ruido en un canvas (sin imágenes), que se repiten sin costura en horizontal. `--fogb` = bruma densa a ras de suelo; `--fogt` = jirones altos. Se crean una sola vez. */
var fogOk=0;
function fogInit(ar){if(fogOk)return;fogOk=1;
 function tex(seed,gx,gy,env,col,col2){var w=280,h=150,c=document.createElement("canvas");c.width=w;c.height=h;var g=c.getContext("2d"),im=g.createImageData(w,h),d=im.data,x,y,o;
  function rnd(i,j){var s=Math.sin(i*127.1+j*311.7+seed*74.7)*43758.5453;return s-Math.floor(s)}
  function vn(u,v,p){var i=Math.floor(u),j=Math.floor(v),a=u-i,b=v-j;a=a*a*(3-2*a);b=b*b*(3-2*b);var i0=i%p,i1=(i+1)%p,t=rnd(i0,j)+(rnd(i1,j)-rnd(i0,j))*a,l=rnd(i0,j+1)+(rnd(i1,j+1)-rnd(i0,j+1))*a;return t+(l-t)*b}
  for(y=0;y<h;y++)for(x=0;x<w;x++){var n=0,am=.55,f=1;for(o=0;o<4;o++){n+=am*vn(x/w*gx*f,y/h*gy*f,gx*f);am*=.5;f*=2}
   var k=Math.max(0,Math.min(1,(n/1.03-.34)/.34));k=k*k*(3-2*k);var q=(y*w+x)*4,m=k*k;
   d[q]=col[0]+(col2[0]-col[0])*m;d[q+1]=col[1]+(col2[1]-col[1])*m;d[q+2]=col[2]+(col2[2]-col[2])*m;d[q+3]=255*env(y/h,k)}
  g.putImageData(im,0,0);return "url("+c.toDataURL()+")"}
 ar.style.setProperty("--fogb",tex(3,4,5,function(v,k){var e=Math.max(0,Math.min(1,(v-.48)/.4));return e*(.3+.7*k)},[170,20,36],[255,150,140]));
 ar.style.setProperty("--fogt",tex(11,3,6,function(v,k){return k*(.45+.55*Math.sin(v*3.1416))},[190,28,44],[255,130,125]))}
var prevCry;/* S.sumNew: la pestaña Invocar brilla al pasar de <3 a ≥3 cristales, hasta entrar en ella */
function render(){spdUpd();unlCheck();syncNav();
 fitArena();
 if(!S.npc&&zoneIx(S.stage)>=1){S.npc=1;S.npcSeen=0;log("¡Has llegado al Clan Musaäshi! Un NPC quiere verte.");guide("daren")}
 $("ttest").hidden=!devOk();if(!devOk()&&!$("p-test").hidden)document.querySelector('.tab[data-p="battle"]').click();$("tnpc").hidden=!(S.npc||S.mt);$("tnpc").classList.toggle("glow",!!(S.npc||S.mt)&&!S.npcSeen);$("tloop").innerHTML=canLoop()?(rtOn()?"🔁 Bucle: "+S.route.length+" etapas":"Repetir etapa: "+(S.loop?"SÍ":"NO")):LKI("Repetir etapa ");rsUpd();$("tprev").disabled=S.stage<=1||(S.stage>cp()?cp()<1:!canGo(S.stage-1));$("tnext").disabled=S.stage>S.best||!canGo(S.stage+1);$("tspd").innerHTML=fastOk()?"Velocidad x2: "+(S.fast?"SÍ":"NO"):LKI("Velocidad x2 ");
 if(!$("p-npc").hidden)updNpc();
 $("gil").textContent=fmt(S.gil);$("cry").textContent=S.cry;$("lv").textContent=S.own[24]?"Bloquear a Valerius (prueba)":"Desbloquear a Valerius (prueba)";$("ly").textContent=S.own[25]?"Bloquear a Lyra (prueba)":"Desbloquear a Lyra (prueba)";$("ln").textContent=(S.own[26]?"Bloquear a ":"Desbloquear a ")+CH[26][0]+" (prueba)";
 var tot=Object.keys(S.own).filter(function(k){return +k!==26}).length;
 $("cc").textContent=tot+"/"+(CH.filter(Boolean).length-1);
 var t=tstats(),z=ZN[zoneIx(S.stage)].n;
 $("zone").textContent=z;
 var zi=INC?INC.zone:zoneIx(S.stage),ar=$("arena"),zb=ZN[zi].bg;
 ar.classList.toggle("incd",!!INC);if(INC)fogInit(ar); /* en una incursión: tono rojo y bruma por encima de todo (capas .hz, CSS .arena.incd) */
 if(ar.dataset.z!==""+zi){ar.dataset.z=zi;
  if(zb){ar.style.backgroundImage='url("'+zb+'")';ar.style.backgroundSize="cover";ar.style.backgroundPosition="center bottom";ar.style.backgroundRepeat="no-repeat"}
  else{ar.style.backgroundImage=ar.style.backgroundSize=ar.style.backgroundPosition=ar.style.backgroundRepeat=""}}var pwp=teamPow(),pwr=recPow(S.stage),pwh=(val()?"Rival · ":boss()?"Guardián · ":"")+"Etapa "+S.stage+" · "+S.kills+" victorias · <span class=\"pw\" style=\"color:"+powCol(pwp,pwr)+";cursor:pointer;text-decoration:underline dotted\">💪 Poder "+fmt(pwp)+" / "+fmt(pwr)+"</span>"+(S.stage>cp()?" · 🚩 etapa "+(cp()+1):"");if(pwh!==powKey){powKey=pwh;$("stage").innerHTML=pwh}
 setFoe();buildMap();
 $("ehp").style.width=Math.max(0,eHP/eMax()*100)+"%";$("ehp").style.background=boss()?"var(--bad)":"var(--hp)";
 $("ehpt").textContent="PV "+fmt(Math.max(0,eHP))+" / "+fmt(eMax())+" · Premio "+fmt(rew())+" oro";
 buildParty();arena();updParty();updShop();renderSk();renderMg();renderCraft();renderStats();$("tsk").classList.toggle("glow",skPending());
 $("sc").textContent="Invocar · 3 cristales";$("sc").disabled=S.cry<3;var sp=sumPending();if(S.cry<3||!$("p-sum").hidden)S.sumNew=0;else if(prevCry!==undefined&&prevCry<3)S.sumNew=1;prevCry=S.cry;tabEl("sum").classList.toggle("glow",sp||!!S.sumNew);$("sc").classList.toggle("glow",sp);tabEl("eq").classList.toggle("glow",(S.tutEq===1&&S.bag.length>0)||(ul("eqp")&&S.bag.some(function(p){return p.n&&eqBetter(p)})));eqCheck(); /* el botón Mochila brilla mientras haya dentro una pieza marcada «NUEVO» (nueva y que mejora), hasta tocarla o equiparla */
 $("pity").textContent="Invocaciones: "+S.pulls;
 $("res").innerHTML=lastRes.map(function(r){var c=CH[r.id];return '<div class="card" style="--c:var(--r'+c[2]+');cursor:default"><div class="e">'+art(r.id)+'</div><div class="n">'+c[0]+'</div><div class="s '+(r.isNew?"new":"")+'">'+(r.isNew?"¡Nuevo!":"+1 estrella")+'</div></div>'}).join("");
 if(dirty){buildGrid();dirty=false}
 updFarm();renderInv();renderInc();renderPets();$("tpet").classList.toggle("glow",!!S.petNew);
 if(!$("p-about").hidden&&S.verSeen!==VERSION){S.verSeen=VERSION;dirty=true;save()} /* NOVEDADES (2026-12-01): la pestaña brilla (y su grupo «Más») mientras no abras las notas de la versión actual; al subir VER en index.html vuelve a brillar sola */
 tabEl("about").classList.toggle("glow",S.verSeen!==VERSION);tabEl("fri").classList.toggle("glow",frN>0||frUnT()>0);tabEl("mkt").classList.toggle("glow",mkG>0);
}
var ANI=[["lunge","#cfd6e0"],["cast","#a070ff","✦"],["arrow","#6bd06b","➳"],["punch","#ffb060","💥"],["heal","#ff8fb0","💗"],["bash","#c8a24a"],["cast","#ff7a3a","🔥"],["dash","#dfe6f0"],["heal","#9a7aff","♪"],["shot","#ffd24a","•"],["jump","#9ad0ff"],["heal","#9ad0ff","✨"],["dash","#8a2ac0","✴"],["lunge","#ff4a6a","🌹"],["cast","#6ad0e0","🌀"],["punch","#ff6a2a","🔥"],["lunge","#9ab8ff","✨"],["cast","#c8a0ff","⏳"],["lunge","#e8eef8"],["lunge","#ffe14a","⚡"],["lunge","#aef0ff","💫"],["serafiel","#a020ff","🌑"],["heal","#ffb0d0","🌸"],["bash","#aef0ff","🌋"],["lunge","#9a8aff","✦"],["heal","#7be0a0","✚"],["lunge","#6ab4ff","✦"]];
var SK=["Tajo","Magia arcana","Flecha certera","Puñetazo","Sanar","Embestida","Bola de fuego","Doble corte","Canción curativa","Disparo","Salto dragón","Luz sagrada","Golpe sombra","Estocada rosa","Invocación","Puño ígneo","Tajo sagrado","Parada temporal","Iaijutsu","Relámpago","Gran tajo","Corte oscuro","Lluvia de flores","Terremoto","Filo del Olvido","Plegaria curativa","Carrera relámpago"];
var arenaKey="",AT=[],eNext=0;
var K={drp:[{transform:"translateY(14px) scale(.3)",opacity:0},{transform:"translateY(-14px) scale(1.3)",opacity:1,offset:.2},{transform:"translateY(-30px) scale(1)",opacity:1,offset:.7},{transform:"translateY(-64px) scale(1)",opacity:0}],slash:[{transform:"rotate(-70deg) scale(.4)",opacity:1},{transform:"rotate(40deg) scale(1.2)",opacity:0}],burst:[{transform:"scale(.3)",opacity:1},{transform:"scale(1.6)",opacity:0}],dmg:[{transform:"translateY(0)",opacity:1},{transform:"translateY(-40px)",opacity:0}],ghost:[{transform:"translateY(0)",opacity:1},{transform:"translateY(-50px) rotate(30deg) scale(.5)",opacity:0}]};K.fxp=K.dmg;K.ring=[{transform:"scale(.3)",opacity:.9},{transform:"scale(2.2)",opacity:0}];K.arc=[{transform:"rotate(-35deg) scaleX(.2)",opacity:1},{transform:"rotate(15deg) scaleX(1)",opacity:1,offset:.5},{transform:"rotate(30deg) scaleX(1.1)",opacity:0}];K.skill=[{transform:"translateY(0)",opacity:1},{transform:"translateY(-24px)",opacity:0}];
var TCW=null,BSPD=1,VSLOW=.35,TM={},TMN=0,SPD=1,spdOn=false,GTv=0,GTl=Date.now();
function GT(){var n=Date.now();GTv+=(n-GTl)*SPD;GTl=n;return GTv}
/* RELOJ DEL COMBATE: ST guarda cada temporizador (TM) con el tiempo de juego que le queda para poder frenarlo o acelerarlo A MITAD (setSpd). Cancelar con STC(id), nunca con clearTimeout. SPD = ritmo visual (BSPD x1/x2, y x VSLOW con el menú de órdenes abierto); BSPD = ritmo de las barras (ver tick). */
function ST(f,ms){var id=++TMN;TM[id]={f:f,rem:ms||0};tmArm(id);return id}
function tmArm(id){var o=TM[id];o.at=Date.now();o.h=setTimeout(function(){delete TM[id];o.f()},o.rem/SPD)}
function STC(id){var o=TM[id];if(o){clearTimeout(o.h);delete TM[id]}}
function setSpd(v){if(v===SPD)return;GT();var old=SPD,n=Date.now(),p=performance.now(),ks=Object.keys(TM);ks.forEach(function(id){var o=TM[id];clearTimeout(o.h);o.rem=Math.max(0,o.rem-(n-o.at)*old)});SPD=v;ks.forEach(tmArm);[CR.win,DG.win,TCW].forEach(function(w){if(w&&w.t>p)w.t=p+(w.t-p)*old/v});syncAnim()} /* las ventanas de crítico, esquiva y tutorial se mueven con el golpe */
function inArena(e){return !!(e&&e.closest&&!e.closest('.nospd')&&(e.closest('#aw')||!e.closest('.panel')))} /* .nospd = ventana que NO debe ir a velocidad x2 aunque cuelgue del body (2026-12-04: perfil de un amigo/ranking, `frView`; antes sus personajes se movían a x2 si tenías la velocidad x2 puesta) */
function clk(e){return inArena(e)?GT():Date.now()}
function syncAnim(){if(SPD===1&&!spdOn)return;document.getAnimations().forEach(function(a){var t=a.effect&&a.effect.target,v=!t||inArena(t)?SPD:1;if(a.playbackRate!==v)a.playbackRate=v});spdOn=SPD!==1}
function fastOk(){return INC?!!((S.inc.done&&S.inc.done[INC.id])||(S.inc.u[INC.id]||0)>0):canLoop()} /* velocidad x2: en etapas libres; en una incursión, solo cuando ya la has superado una vez entera (2026-11-30) */
function spdUpd(){if(S.fast&&!INC&&!canLoop()){S.fast=false;log("Velocidad x2 desactivada: este tramo aún no está superado.")}BSPD=(S.fast&&fastOk())?2:1;setSpd(BSPD*(cmdFor!==null&&!hdn()?VSLOW:1)*(busy&&ACTOR==="e"&&ICE>0&&!hdn()?ICEM:1))} /* con HIELO el ataque del enemigo se ve en cámara lenta (ICEM = .5; 2026-12-04): se frena todo el combate (animaciones y temporizadores) mientras él actúa; las barras y el reloj del hielo usan BSPD, no SPD, así que no cambian */
function A(el,kf,ms,o){try{var a=el.animate(kf,Object.assign({duration:ms,easing:"ease-out"},o||{}));if(SPD!==1)a.playbackRate=SPD;return a}catch(e){}}
function bob(el,ms){A(el,[{transform:"translateY(0)"},{transform:"translateY(-5px)"}],ms,{iterations:Infinity,direction:"alternate",easing:"ease-in-out"})}
function KF(k,d){
 var N={transform:"none"};
 return {
  lunge:[N,{transform:"translateX("+d+"px) rotate(8deg)",offset:.4},N],
  dash:[N,{transform:"translateX("+(d+30)+"px) skewX(-20deg)",opacity:.7,offset:.5},N],
  punch:[N,{transform:"translateX("+d+"px)",offset:.3},{transform:"translateX("+(d-50)+"px)",offset:.5},{transform:"translateX("+d+"px)",offset:.7},N],
  cast:[N,{transform:"translate("+(d*.3)+"px,-22px) scale(1.15)",offset:.4},N],
  arrow:[N,{transform:"translateX("+(d*.25)+"px)",offset:.35},N],
  shot:[N,{transform:"translateX("+(d*.2)+"px)",offset:.25},{transform:"translateX("+(d*.1)+"px)",offset:.5},N],
  jump:[N,{transform:"translate("+(d*.5)+"px,-100px) rotate(-20deg)",offset:.4},{transform:"translate("+d+"px,0) rotate(40deg)",offset:.7},N],
  heal:[N,{transform:"translateY(-20px) scale(1.2)",offset:.45},N],
  bash:[N,{transform:"translateX("+d+"px) scale(1.12)",offset:.4},N],
  serafiel:[N,{transform:"translateX("+d+"px) scale(1.1)",offset:.35},{transform:"translateX("+d+"px) scale(1.1)",offset:.55},N]
 }[k];
}
/* Caída: el dibujo de pie se cambia por el agachado (`KOI`, `.kox`), que baja con un pequeño golpe contra el suelo. Solo si ya estaba en pie (no al volver a pintar la arena). */
function koFall(x){var i=x.querySelector(".kox");if(i)A(i,[{translate:"-50% -30px",transform:"scale(1.03,1.14)",opacity:0},{translate:"-50% 0",transform:"scale(1.07,.9)",opacity:1,offset:.5},{translate:"-50% 0",transform:"none",opacity:1}],520)}
function hurtAlly(x){if(x.dataset.id==="24"){var gi=x.querySelector(".vp");if(gi){gi.src=VIMG.guard;STC(x._g);x._g=ST(function(){gi.src=VIMG.idle},600)}}
 A(x,[{transform:"none",filter:"none"},{transform:"translateX(-8px)",filter:"brightness(2.2) sepia(1) hue-rotate(-40deg)",offset:.2},{transform:"translateX(5px)",offset:.6},{transform:"none",filter:"none"}],400)}
function wingImg(){
 var cv=document.createElement("canvas");cv.width=32;cv.height=20;var x=cv.getContext("2d");
 for(var y=0;y<18;y++){var l=Math.max(0,14-Math.floor(Math.abs(y-5)*1.1));
  x.fillStyle=y%3===0?"#7a2ac0":"#2a1a3a";x.fillRect(14-l,y,l,1);x.fillRect(18,y,l,1);
  x.fillStyle="#cfc6ff";x.fillRect(14-l,y,1,1);x.fillRect(17+l,y,1,1)}
 return fin(cv);
}
function arena(){
 var ids=team(),Wa=$("arena").offsetWidth||560,gz=(ZN[INC?INC.zone:zoneIx(S.stage)]||ZN[0]).gnd||46,key=ids.join(",")+"|"+Wa+"|"+gz;if(key===arenaKey)return;arenaKey=key;
 /* Colocación: se ordenan de delante a atrás (con 3, el protagonista va en medio), juntos pero sin tocarse y
    pegados a la izquierda, lejos del enemigo. Si no caben (móvil), se encogen todos a la vez. */
 var n=ids.length,SC=[[1],[1,.88],[1,.9,.8]][Math.max(0,Math.min(2,n-1))],BT=[[14],[12,Math.round(gz*.65)],[12,Math.round(12+(gz-12)/2),gz]][Math.max(0,Math.min(2,n-1))],
  VW={26:89,24:88,25:75},PD={24:25},sl=ids.map(function(_,i){return i});
 if(n===3&&ids[0]===26)sl=[1,0,2]; /* el protagonista, en medio de los otros dos */
 var GAP=4,R=Wa-24-120-14,need=0,k,f,cur,P=[];
 for(k=0;k<n;k++)need+=(VW[ids[sl.indexOf(k)]]||88)*SC[k]+(k?GAP:0);
 f=Math.max(.6,Math.min(1,(R-8)/need));R=Math.min(R,need*f+14);cur=R;
 for(k=0;k<n;k++){var j=sl.indexOf(k),id=ids[j],w=(VW[id]||88)*SC[k]*f;
  P[j]=[Math.round(cur-w-(PD[id]||0)*SC[k]*f-4),BT[k],+(SC[k]*f).toFixed(3),Math.round(w*1.25),[1,.93,.86][k]];cur-=w+GAP}
 $("allies").innerHTML=ids.map(function(id,i){return '<div class="ally" data-i="'+i+'" data-id="'+id+'" style="--sc:'+P[i][2]+';--vw:'+P[i][3]+'px;--dk:'+P[i][4]+';left:'+P[i][0]+'px;bottom:'+P[i][1]+'px;z-index:'+(9-sl[i])+'">'+art(id)+(KOI[id]?'<img class="kox k'+id+'" alt="" src="'+KOI[id]+'">':'')+'</div>'}).join("");
 [].forEach.call($("allies").children,function(el,i){el.style.position="absolute";el.style.left=P[i][0]+"px";el.style.bottom=P[i][1]+"px";el.style.zIndex=9-sl[i]});
 [].forEach.call($("allies").children,function(el,i){if(ids[i]===21)el.insertAdjacentHTML("afterbegin",'<img class="wing" alt="" src="'+wingImg()+'">')});
}
var arK=1;
function fitArena(){
 var aw=$("aw"),ar=$("arena"),W=aw.clientWidth;if(!W)return;
 var k=W>560?Math.min(W/560,1.75):1,w=k>1?560:W,tf=k>1?"scale("+k+")":"none",hh=Math.round(300*k)+"px",lf=Math.max(0,Math.round((W-w*k)/2))+"px";
 if(ar.style.width!==w+"px")ar.style.width=w+"px";
 if(ar.style.transform!==tf)ar.style.transform=tf;
 if(ar.style.left!==lf)ar.style.left=lf;
 if(aw.style.height!==hh)aw.style.height=hh;
 arK=k;
}
function C(el){var ar=$("arena"),a=ar.getBoundingClientRect(),r=el.getBoundingClientRect(),k=(a.width/ar.offsetWidth)||1;
 if(el.id==="foe"){var im=el.firstChild,sp=im&&im.dataset&&im.dataset.sp?EN[im.dataset.sp]:null; /* EN[x].cx/.cy (opcionales): centro del CUERPO en px del lienzo; el aro de crítico y los golpes salen ahí y no en el centro de la imagen (la Bestia tiene un lienzo muy ancho) */
  if(sp&&sp.cx!==undefined){var ir=im.getBoundingClientRect();return{x:(ir.left-a.left+sp.cx*ir.width/sp.w)/k,y:(ir.top-a.top+sp.cy*ir.height/sp.h)/k}}}
 return{x:(r.left-a.left+r.width/2)/k,y:(r.top-a.top+r.height/2)/k}}
function mk(cls,txt,pos,col,dur){
 var s=document.createElement("span");s.className=cls;if(txt&&txt.indexOf("<img")>-1)s.innerHTML=txt;else s.textContent=txt||"";s.style.left=pos.x+"px";s.style.top=pos.y+"px";
 if(col)s.style.setProperty("--c",col);$("fx").appendChild(s);
 var k=K[cls.split(" ")[0]];if(k)A(s,k,dur||700,{fill:"forwards"});
 ST(function(){s.remove()},dur||700);return s;
}
function foeHurt(){var fo=$("foe"),fi=fo.firstChild;if(fo.dataset.v&&fi&&fi.tagName==="IMG"){fi.src=VIMG.guard;STC(foeHurt.t);foeHurt.t=ST(function(){fi.src=VIMG.idle},450)}
 A($("foe"),[{transform:"none",filter:"none"},{transform:"translateX(10px)",filter:"brightness(2.5)",offset:.25},{transform:"translateX(-6px)",offset:.6},{transform:"none",filter:"none"}],300)}
function impact(kind,col,par,dmg){
 var to=C($("foe"));foeHurt();
 if(kind==="skb"||kind==="skv"){skHit(kind,to,col,+par);mk("dmg","-"+fmt(dmg),{x:to.x+Math.random()*40-20,y:to.y-40},null,800);return}
 if(kind==="lunge"||kind==="bash"||kind==="dash"||kind==="jump")mk("slash","",to,col,400);
 else mk("burst",kind==="punch"?"💥":par,to,col,500);
 mk("dmg","-"+fmt(dmg),{x:to.x+Math.random()*40-20,y:to.y-40},null,800);
}
var vict=0,victT=0,buffUntil=0,eUlt=false,eSlam=0,eUltBusy=false,ultBusy=false,CD=30,UH={u1:125.7,u1b:125.7,u2:125.7,u3:125.7,u4:125.7,u5:125.7,u6:125.7,ua:125.7,uf:125.7};
/* Efecto del golpe final: tres tamaños de media luna con estrella, en fondo negro mezclado con 'screen' (el negro no se ve) */
/* Chispas que salen disparadas de un punto de impacto */
function sparks(x,y,n,col){for(var i=0;i<n;i++)(function(){var e=document.createElement("span"),an=Math.random()*6.283,d=34+Math.random()*70;e.className="spk";e.style.cssText="left:"+x+"px;top:"+y+"px;"+(col?"box-shadow:0 0 8px "+col:"");$("fx").appendChild(e);
 A(e,[{transform:"translate(0,0) scale(1.2)",opacity:1},{transform:"translate("+Math.cos(an)*d+"px,"+Math.sin(an)*d*.8+"px) scale(.2)",opacity:0}],320+Math.random()*260,{easing:"ease-out",fill:"forwards"});ST(function(){e.remove()},640)})()}
/* El enemigo sale empujado hacia atrás por el golpe */
function foeKnock(px){A($("foe"),[{transform:"none"},{transform:"translateX("+px+"px) scale(.9,1.08)",offset:.22},{transform:"translateX("+px*.35+"px)",offset:.6},{transform:"none"}],400)}
/* Imagen fantasma del sprite del ataque final (estela del lanzamiento) */
function ghostSp(sp){var f=$("fx"),fr=f.getBoundingClientRect(),k=(fr.width/f.offsetWidth)||1,r=sp.getBoundingClientRect(),g=document.createElement("img");
 g.src=sp.src;g.className="us gh2";g.style.cssText="left:"+(r.left+r.width/2-fr.left)/k+"px;top:"+(r.top+r.height/2-fr.top)/k+"px;height:"+r.height/k+"px";f.insertBefore(g,sp);
 A(g,[{opacity:.6},{opacity:0}],280,{fill:"forwards"});ST(function(){g.remove()},320)}
/* Efectos de impulso del ataque final: onda en el suelo, bocanadas de energía, motas que suben y líneas de velocidad */
function puffs(x,y,n,z,dir){for(var i=0;i<n;i++)(function(i){var e=document.createElement("span"),sz=(14+Math.random()*14)*z,dx=dir?dir*(20+Math.random()*50)*z:(i%2?1:-1)*(16+Math.random()*44)*z,dy=-(4+Math.random()*16)*z;
 e.className="pfv";e.style.cssText="left:"+x+"px;top:"+y+"px;width:"+sz+"px;height:"+sz+"px";$("fx").appendChild(e);
 A(e,[{transform:"translate(0,0) scale(.4)",opacity:.85},{transform:"translate("+dx+"px,"+dy+"px) scale(1.6)",opacity:0}],420+Math.random()*260,{easing:"ease-out",fill:"forwards"});ST(function(){e.remove()},720)})(i)}
function groundFx(x,y,z){var r=document.createElement("span");r.className="gring";r.style.cssText="left:"+x+"px;top:"+y+"px;width:"+26*z+"px;height:"+10*z+"px";$("fx").appendChild(r);
 A(r,[{transform:"scale(.3)",opacity:.95},{transform:"scale(4.4)",opacity:0}],540,{easing:"ease-out",fill:"forwards"});ST(function(){r.remove()},580);puffs(x,y,7,z)}
function motes(x,y,z,ms){var t0=Date.now(),iv=setInterval(function(){if(Date.now()-t0>ms/SPD){clearInterval(iv);return}
 var e=document.createElement("span");e.className="mote";e.style.cssText="left:"+(x+(Math.random()-.5)*46*z)+"px;top:"+y+"px";$("fx").appendChild(e);
 A(e,[{transform:"translateY(0)",opacity:.9},{transform:"translateY("+-(50+Math.random()*70)*z+"px)",opacity:0}],520+Math.random()*300,{easing:"ease-out",fill:"forwards"});ST(function(){e.remove()},900)},42)}
function streak(sp,z){var f=$("fx"),fr=f.getBoundingClientRect(),k=(fr.width/f.offsetWidth)||1,r=sp.getBoundingClientRect(),e=document.createElement("span"),w=(60+Math.random()*60)*z;
 e.className="spd";e.style.cssText="left:"+((r.left+r.width*.35-fr.left)/k-w)+"px;top:"+((r.top+r.height*(.25+Math.random()*.5)-fr.top)/k)+"px;width:"+w+"px";f.insertBefore(e,sp);
 A(e,[{transform:"translateX(0) scaleX(1)",opacity:.85},{transform:"translateX(-34px) scaleX(.3)",opacity:0}],260,{fill:"forwards"});ST(function(){e.remove()},300)}
function buzz(p){try{if(navigator.vibrate)navigator.vibrate(p)}catch(e){}}
function ultFx(x,y,n){var i,H=VEF.map(function(v){return v[1]*(n===1?.36:.38)});n=n||3;
 for(i=0;i<n;i++)(function(i){ST(function(){var im=document.createElement("img");im.src=VEF[n===1?1:i][0];im.className="ui";im.style.cssText="left:"+x+"px;top:"+y+"px;height:"+H[n===1?1:i]+"px;mix-blend-mode:screen";$("fx").appendChild(im);
  A(im,i<2||n===1?[{transform:"scale(.7)",opacity:0},{transform:"scale(1)",opacity:1,offset:.5},{transform:"scale(1.08)",opacity:0}]:[{transform:"scale(.8)",opacity:0},{transform:"scale(1.05)",opacity:1,offset:.25},{transform:"scale(1.12)",opacity:1,offset:.7},{transform:"scale(1.25)",opacity:0}],i<2||n===1?(n===1?260:170):900,{fill:"forwards"});ST(function(){im.remove()},i<2||n===1?300:950)},i*110)})(i)}
function ult(done){
 var vi=team().indexOf(24),el=$("allies").children[vi];if(vi<0||!el){if(done)done();return}
 ultBusy=true;
 var fx=$("fx"),from=C(el),to=C($("foe")),uz=zf(el),dim=document.createElement("div"),sp=document.createElement("img");
 el.style.visibility="hidden";
 dim.style.cssText="position:absolute;inset:0;background:rgba(10,0,30,.65)";fx.appendChild(dim);A(dim,[{opacity:0},{opacity:1}],400,{fill:"forwards"});
 sp.className="us";fx.appendChild(sp);
 function pose(k,x,y){sp.src=VIMG[k];sp.style.height=(UH[k]*1.15*uz)+"px";sp.style.left=x+"px";sp.style.top=y+"px"}
 var hx=to.x-85-reach(),lift=34*uz,feetY=from.y+el.offsetHeight/2-3,gl=null,dmg=st(24).atk*ULTM*bm(24)*(1-foeRed(24)),d1=dmg*.3,d2=dmg*.7;
 pose("u1",from.x,from.y);
 mk("skill","Ataque final: Filo del Olvido",{x:Math.max(110,from.x+60),y:30},"#9a8aff",2600);
 var T=[
  [0,function(){A(sp,[{transform:"scale(1)"},{transform:"scale(1.1)"},{transform:"scale(1)"}],500);mk("ring","",from,"#9a8aff",600)}],
  [300,function(){pose("u1b",from.x,from.y)}],
  [550,function(){pose("u2",from.x,from.y);A(sp,[{transform:"scale(1)"},{transform:"scale(1.06)"}],550,{fill:"forwards"});mk("ring","",from,"#d8b04a",700)}],
  [1100,function(){ /* se eleva en vertical, sin avanzar */
   sp.getAnimations().forEach(function(x){x.cancel()});pose("u2",from.x,from.y);dust(el,6);
   groundFx(from.x,feetY,uz);motes(from.x,feetY-4*uz,uz,520);
   gl=document.createElement("span");gl.className="hglow";gl.style.cssText="left:"+from.x+"px;top:"+feetY+"px;width:"+78*uz+"px;height:"+24*uz+"px";fx.insertBefore(gl,sp);
   A(gl,[{opacity:.55,transform:"scale(.7)"},{opacity:1,transform:"scale(1)"}],300,{fill:"forwards"});
   A(sp,[{top:from.y+"px"},{top:(from.y-lift)+"px"}],250,{easing:"ease-out",fill:"forwards"});
   ST(function(){A(sp,[{top:(from.y-lift)+"px"},{top:(from.y-lift-5*uz)+"px"},{top:(from.y-lift)+"px"}],420,{easing:"ease-in-out"})},260)}],
  [1480,function(){ /* se lanza recto y rapido, con estela, la espada como un pinchazo */
   sp.getAnimations().forEach(function(x){x.cancel()});pose("u3",from.x,from.y-lift);
   if(gl){var g0=gl;A(g0,[{opacity:1},{opacity:0}],200,{fill:"forwards"});ST(function(){g0.remove()},220);gl=null}
   puffs(from.x-10*uz,from.y-lift+10*uz,6,uz,-1);groundFx(from.x,feetY,uz*.7);
   A(sp,[{left:from.x+"px",transform:"scale(.93,1.05)"},{left:from.x+(hx-from.x)*.25+"px",transform:"scale(1.1,.97)",offset:.25},{left:hx+"px",transform:"none"}],200,{easing:"cubic-bezier(.45,0,.9,.55)",fill:"forwards"});
   for(var t=0;t<=170;t+=34)ST(function(){ghostSp(sp);streak(sp,uz)},t)}],
  [1700,function(){ /* primer impacto: el choque */
   sp.getAnimations().forEach(function(x){x.cancel()});pose("u3",hx,from.y-lift);
   eHP=Math.max(1,eHP-d1);mk("dmg","-"+fmt(d1),{x:to.x+14,y:Math.max(40,to.y-50)},null,900);foeHurt();foeKnock(26);
   mk("ring","",{x:to.x-35,y:to.y},"#ffffff",380);mk("slash","",to,"#cfd6ff",400);ultFx(to.x-30,to.y,1);sparks(to.x-35,to.y,12,"#b99aff");
   var f1=document.createElement("div");f1.style.cssText="position:absolute;inset:0;background:#fff";fx.appendChild(f1);A(f1,[{opacity:.65},{opacity:0}],160);ST(function(){f1.remove()},160);
   A($("arena"),[{translate:"0 0"},{translate:"-6px 3px"},{translate:"6px -3px"},{translate:"-4px 2px"},{translate:"2px -1px"},{translate:"0 0"}],280);buzz(40);render()}],
  [1920,function(){pose("u4",hx,from.y)}],
  [2050,function(){pose("u5",hx,from.y);mk("arc","",{x:to.x-30,y:to.y},"#9a8aff",500)}],
  [2180,function(){pose("u6",hx,from.y);mk("arc","",{x:to.x,y:to.y-10},"#d8b04a",500)}],
  [2330,function(){ /* segundo impacto: el fuerte */
   ultFx(to.x,to.y+10);
   mk("ring","",{x:to.x-20,y:to.y},"#ffffff",450);ST(function(){mk("ring","",{x:to.x-20,y:to.y},"#9a8aff",550)},90);sparks(to.x-20,to.y,22,"#b99aff");
   var fl=document.createElement("div");fl.style.cssText="position:absolute;inset:0;background:#fff";fx.appendChild(fl);A(fl,[{opacity:.95},{opacity:0}],380);ST(function(){fl.remove()},380);
   A($("arena"),[{translate:"0 0"},{translate:"-9px 4px"},{translate:"9px -4px"},{translate:"-6px 3px"},{translate:"0 0"}],350,{iterations:2});
   eHP-=d2;mk("dmg big","-"+fmt(d2),{x:to.x,y:Math.max(40,to.y-80)},null,1100);foeHurt();foeKnock(36);render();buzz([60,30,70]);
   if(eHP<=0)ST(function(){if(eHP<=0&&!vict)win()},800) /* el cartel de victoria espera a que acabe el efecto */
  }],
  [3500,function(){pose("ua",hx,from.y)}],
  [3900,function(){pose("uf",from.x,from.y)}],
  [4450,function(){sp.remove();A(dim,[{opacity:1},{opacity:0}],300);ST(function(){dim.remove()},300);el.style.visibility="";ultBusy=false;if(done)done()}]
 ];
 T.forEach(function(t){ST(t[1],t[0])});
}
/* Escala de un aliado respecto al tamaño con el que se dibujaron sus animaciones (protagonista 140, Lyra 114, Valerius 130): así las poses de correr, golpear y curar miden lo mismo que el personaje quieto en su sitio */
function zf(el){var v=el&&el.querySelector&&el.querySelector(".vp");if(!v||!v.offsetHeight)return 1;return v.offsetHeight/(v.classList.contains("ln")?140:v.classList.contains("ly")?114:130)}
function valSlash(el,vi,flip){
 var z=zf(el),done=false,ks=["a","b","c"],ims=null;
 /* los 3 dibujos se decodifican ANTES de esconder el de reposo y se cambian mostrando/ocultando (2026-12-01: antes cambiaba `src` y Valerius «desaparecía» un instante al atacar) */
 imgSet(ks.map(function(k){return VX[k].u}),function(l){if(!done)ims=l});
 function place(k){var p=VX[ks[k]],im=ims[k];im.style.imageRendering="";im.style.height=p.h*(flip?1.6:.86)*z+"px";im.style.transform=flip?"translateX(-"+(100-p.ax)+"%) scaleX(-1)":"translateX(-"+p.ax+"%)"}
 function show(k){if(!ims||!el.isConnected)return;ims.forEach(function(im,i){im.style.visibility=i===k?"":"hidden"})}
 ST(function(){if(!el.isConnected||!ims)return;ims.forEach(function(im,k){place(k);el.appendChild(im)});show(0);vi.style.visibility="hidden"},195);
 ST(function(){show(1)},325);
 ST(function(){show(2)},480);
 ST(function(){done=true;if(ims)ims.forEach(function(im){im.remove()});vi.style.visibility=""},700);
}
function eUltGo(cb){
 var foe=$("foe"),al=$("allies").children;if(!al.length||!foe.dataset.v)return;
 eUlt=true;eUltBusy=true;
 var st0=S.stage,fx=$("fx"),from=C(foe),front=C(al[0]),tx=0,i;
 for(i=0;i<al.length;i++)tx+=C(al[i]).x;tx/=al.length;
 var uz=1,to={x:tx,y:front.y},hx=front.x+85,dim=document.createElement("div"),sp=document.createElement("img");
 dim.style.cssText="position:absolute;inset:0;background:rgba(40,0,10,.6)";fx.appendChild(dim);A(dim,[{opacity:0},{opacity:1}],400,{fill:"forwards"});
 sp.className="us";sp.style.scale="-1 1";sp.style.filter="drop-shadow(0 0 8px #ff4a6a)";fx.appendChild(sp);
 foe.style.visibility="hidden";
 function pose(k,x,y){sp.src=VIMG[k];sp.style.height=(UH[k]*1.15*uz)+"px";sp.style.left=x+"px";sp.style.top=y+"px"}
 function done(){sp.remove();A(dim,[{opacity:1},{opacity:0}],300);ST(function(){dim.remove()},300);foe.style.visibility=vict?"hidden":"";eUltBusy=false;if(cb)cb()}
 function ok(){if(S.stage!==st0||eHP<=0||!eUltBusy){if(eUltBusy)done();return false}return true}
 pose("u1",from.x,from.y);
 mk("skill","¡Valerius: Filo del Olvido!",{x:Math.max(40,$("arena").clientWidth/2-140),y:30},"#ff4a6a",2600);
 var T=[
  [0,function(){A(sp,[{transform:"scale(1)"},{transform:"scale(1.1)"},{transform:"scale(1)"}],500);mk("ring","",from,"#ff4a6a",600)}],
  [550,function(){pose("u2",from.x,from.y);A(sp,[{transform:"scale(1)"},{transform:"scale(1.15)"}],600,{fill:"forwards"});mk("ring","",from,"#d8b04a",700)}],
  [1200,function(){sp.getAnimations().forEach(function(x){x.cancel()});pose("u3",from.x,from.y);A(sp,[{left:from.x+"px",top:from.y+"px"},{left:hx+"px",top:to.y+"px"}],330,{easing:"ease-in",fill:"forwards"})}],
  [1550,function(){sp.getAnimations().forEach(function(x){x.cancel()});pose("u4",hx,to.y)}],
  [1700,function(){pose("u5",hx,to.y);mk("arc","",{x:to.x+30,y:to.y},"#ff4a6a",500)}],
  [1850,function(){pose("u6",hx,to.y);mk("arc","",{x:to.x,y:to.y-10},"#d8b04a",500)}],
  [2050,function(){
   ultFx(to.x,to.y+10);
   var fl=document.createElement("div");fl.style.cssText="position:absolute;inset:0;background:#fff";fx.appendChild(fl);A(fl,[{opacity:.9},{opacity:0}],350);ST(function(){fl.remove()},350);
   A($("arena"),[{translate:"0 0"},{translate:"-7px 3px"},{translate:"7px -3px"},{translate:"-4px 2px"},{translate:"0 0"}],350,{iterations:2});
   [].forEach.call($("allies").children,function(x){var id=+x.dataset.id;if(!alive(id))return;dealAlly(id,Math.min(mhp(id)*.35,AH[id]*.7))});
   mk("dmg big","-"+fmt(tstats().hp*.2),{x:to.x,y:Math.max(40,to.y-80)},null,1100);render();
  }],
  [3150,function(){pose("ua",hx,to.y)}],
  [3550,function(){pose("uf",from.x,from.y)}],
  [4100,function(){if(eUltBusy)done()}]
 ];
 T.forEach(function(t){ST(function(){if(ok())t[1]()},t[0])});
 ST(function(){if(eUltBusy)done()},4300);
}
/* Efectos de Lyra (curación en verde, bendición en dorado: todo dibujado por el juego, sin imágenes) */
function fxEl(cls,x,y,css){var e=document.createElement("span");e.className=cls;e.style.cssText="left:"+x+"px;top:"+y+"px;"+(css||"");$("fx").appendChild(e);return e}
function fxGo(e,k,ms){A(e,k,ms,{easing:"ease-out",fill:"forwards"});ST(function(){e.remove()},ms+40)}
function plusFx(x,y,w){var e=fxEl("lyp",x,y,"width:"+w+"px;height:"+w+"px");e.appendChild(document.createElement("b"));
 fxGo(e,[{transform:"translateY(0) scale(.4)",opacity:0},{transform:"translateY(-12px) scale(1)",opacity:1,offset:.25},{transform:"translateY(-30px) scale(1)",opacity:1,offset:.75},{transform:"translateY(-44px) scale(.8)",opacity:0}],1000)}
function lyGlow(x,y,w,h,ms,peak,gold){fxGo(fxEl(gold?"lyg lyo":"lyg",x,y,"width:"+w+"px;height:"+h+"px"),[{transform:"scale(.4)",opacity:0},{transform:"scale(1)",opacity:1,offset:peak||.5},{transform:"scale(1.15)",opacity:0}],ms)}
function lyRing(x,y,z,gold){fxGo(fxEl(gold?"gring lyr lyo":"gring lyr",x,y,"width:"+30*z+"px;height:"+11*z+"px"),[{transform:"scale(.3)",opacity:1},{transform:"scale(4.6)",opacity:0}],620)}
function lyMotes(x,y,z,n,gap,gold){for(var i=0;i<n;i++)(function(i){ST(function(){var dx=(Math.random()-.5)*90*z;
 fxGo(fxEl(gold?"mote lym lyo":"mote lym",x+dx,y-Math.random()*8),[{transform:"translate(0,0)",opacity:0},{opacity:1,offset:.25},{transform:"translate("+-dx*.55+"px,"+-(45+Math.random()*75)*z+"px)",opacity:0}],520+Math.random()*320)},i*gap)})(i)}
var LS=.88,BLCD=30,BLDUR=10;
function lyMake(p,el){
 var z=zf(el),LZ=LS*z,im=document.createElement("img"),off=(LY.iax/100-.5)*LY.iw*LZ;im.className="vx";im.alt="";im.style.imageRendering="auto";
 im.src=p.u;im.style.height=(p.h*LZ)+"px";im.style.left="calc(50% + "+off+"px)";im.style.bottom=(-(p.bo||0)*LZ)+"px";im.style.transform="translateX(-"+p.ax+"%)";return im;
}
function lyPose(el,vi,k){var im=lyMake(typeof k==="string"?LY[k]:k,el);el.appendChild(im);vi.style.visibility="hidden";return im}
function lyEnd(el,vi){[].forEach.call(el.querySelectorAll(".vx"),function(x){x.remove()});vi.style.visibility="";el._ly=false}
/* Curación: se prepara, se agacha cargando energía, se levanta y alza el bastón (ahí llega la cura en tres pulsos) */
function lyraHeal(el,vi,from,al,done){
 var col="#7be0a0",F=LY.heal,cur,ids=allyEls(),z=zf(el),LZ=LS*z,fy=from.y+el.offsetHeight/2-4;el._ly=true;
 function at(t,f){ST(function(){if(el.isConnected)f()},t)}
 function sw(k){var n=lyPose(el,vi,F[k]);if(cur)cur.remove();cur=n}
 /* punta del bastón en cada pose: (rx,ry) = posición dentro del dibujo, de 0 a 1 */
 function tip(k,rx,ry){var p=F[k],h=p.h*LZ,w=h*307/498;return{x:from.x+(LY.iax/100-.5)*LY.iw*LZ+(rx-p.ax/100)*w,y:fy+4-h*(1-ry)}}
 mk("skill","Plegaria curativa",{x:Math.max(70,from.x),y:from.y-85},col,2000);
 sw(0);
 at(220,function(){sw(1);var c=tip(1,.89,.76);dust(el,4);lyGlow(from.x,fy,130*z,40*z,950,.8);lyGlow(c.x,c.y,44*z,44*z,730,.85);lyMotes(from.x,fy,z,16,42)});
 at(950,function(){sw(2);lyRing(from.x,fy,z);lyMotes(from.x,fy,z,6,25)});
 at(1130,function(){sw(3);var c=tip(3,.86,.05);lyGlow(c.x,c.y,110*z,110*z,750,.2);sparks(c.x,c.y,16,col);lyRing(from.x,fy,z*1.3);
  lyGlow(from.x,fy-70*z,90*z,190*z,950,.3);lyGlow(from.x,fy,170*z,52*z,1000,.2);buzz(25)});
 [1200,1450,1700].forEach(function(t,i){at(t,function(){
  ids.forEach(function(x,j){var id=+x.dataset.id;if(!alive(id))return;var g=healNow(id,lyHeal()/3),p=C(x),b=p.y+x.offsetHeight/2-4;if(g>.5)mk("dmg g","+"+fmt(g),{x:p.x+(i-1)*14,y:p.y-40-i*6},null,900);
   ST(function(){plusFx(p.x+(Math.random()-.5)*44,p.y-5-Math.random()*30,(i===1?22:16)*z);if(i===0){lyGlow(p.x,b,100*z,32*z,800,.3);lyMotes(p.x,b,z,5,60)}},j*90)});
  plusFx(from.x+(i-1)*34*z,from.y-35*z-i*10,20*z);
  ids.forEach(function(x){A(x,[{filter:"none"},{filter:"drop-shadow(0 0 10px "+col+") brightness(1.3)"},{filter:"none"}],600)});
  render();
 })});
 at(2150,function(){sw(0)});
 ST(function(){lyEnd(el,vi);if(done)done()},2350);
}
/* Bendición: se concentra (luz dorada), sale su primer plano, apunta con el bastón y suelta la bendición sobre el equipo */
function lyraBuff(el,vi,from,al,done){
 var col="#ffd870",fx=$("fx"),z=zf(el),LZ=LS*z,fy=from.y+el.offsetHeight/2-4,P=LY.buff,cur;el._ly=true;actFx(el,2250);
 function at(t,f){ST(function(){if(el.isConnected)f()},t)}
 mk("skill","Bendición celestial",{x:Math.max(70,from.x),y:from.y-85},col,1900);
 lyGlow(from.x,fy,140*z,44*z,1100,.8,1);lyMotes(from.x,fy,z,18,48,1);
 at(220,function(){
  var band=fxEl("lyband",0,92),ci=document.createElement("img");ci.src=LY.bust;ci.className="lyc";ci.style.left=(fx.clientWidth/2)+"px";fx.appendChild(ci);
  fxGo(band,[{transform:"translateY(-50%) scaleY(0)",opacity:0},{transform:"translateY(-50%) scaleY(1)",opacity:1,offset:.18},{transform:"translateY(-50%) scaleY(1)",opacity:1,offset:.82},{transform:"translateY(-50%) scaleY(0)",opacity:0}],920);
  A(ci,[{transform:"translateX(-90px)",opacity:0},{transform:"translateX(-8px)",opacity:1,offset:.22},{transform:"translateX(10px)",opacity:1,offset:.8},{transform:"translateX(90px)",opacity:0}],920,{fill:"forwards"});
  ST(function(){ci.remove()},940)});
 /* punta del cristal en la pose de apuntar */
 function tip(){var h=P.h*LZ,w=h*377/347;return{x:from.x+(LY.iax/100-.5)*LY.iw*LZ+(.93-P.ax/100)*w,y:fy+4-h*(1-.23)}}
 at(1100,function(){cur=lyPose(el,vi,P);dust(el,5);var c=tip();lyGlow(c.x,c.y,50*z,50*z,420,.8,1)});
 at(1350,function(){var c=tip();lyGlow(c.x,c.y,130*z,130*z,650,.15,1);sparks(c.x,c.y,18,col);lyRing(from.x,fy,z*1.3,1);
  fxGo(fxEl("lypulse",c.x,c.y,"width:"+40*z+"px;height:"+40*z+"px"),[{transform:"scale(.2)",opacity:1},{transform:"scale(7)",opacity:0}],700);buzz(25)});
 at(1470,function(){
  bless();log("Bendición celestial: +30% de ataque durante "+BUFT+" turnos de cada uno.");
  [].forEach.call(al,function(x,j){ST(function(){if(!x.isConnected)return;var p=C(x),b=p.y+x.offsetHeight/2-4;lyRing(p.x,b,z,1);lyGlow(p.x,b-55*z,60*z,150*z,850,.3,1);lyGlow(p.x,b,100*z,32*z,850,.3,1);lyMotes(p.x,b,z,9,40,1);
   mk("fxp","⚔ +30%",{x:p.x,y:p.y-30},col,1000);A(x,[{filter:"none"},{filter:"drop-shadow(0 0 12px "+col+") brightness(1.4)"},{filter:"none"}],800)},j*90)});
  render();
 });
 at(1950,function(){if(cur)cur.remove();vi.style.visibility=""});
 ST(function(){lyEnd(el,vi);if(done)done()},2250);
}
/* Nubecita de polvo en los pies de un aliado (al arrancar y al frenar una carrera) */
function dust(el,n){var c=C(el);dustAt(c.x,c.y+el.offsetHeight/2-3,n,zf(el))}
function dustAt(x,y,n,sc){var i; /* nube de polvo en un punto (la usa también el aterrizaje de la Araña) */
 for(i=0;i<(n||5);i++){var d=document.createElement("span"),sz=(9+Math.random()*9)*sc,dir=i%2?1:-1,dxx=dir*(8+Math.random()*22)*sc;
  d.className="dst";d.style.cssText="width:"+sz+"px;height:"+sz+"px;left:"+(x+dir*4)+"px;top:"+y+"px";$("fx").appendChild(d);
  A(d,[{transform:"translate(0,0) scale(.4)",opacity:.85},{transform:"translate("+dxx+"px,"+(-6-Math.random()*10)+"px) scale(1.5)",opacity:0}],420+Math.random()*220,{fill:"forwards",easing:"ease-out"});
  (function(d){ST(function(){d.remove()},700)})(d)}}
/* Imagen fantasma tras un aliado que se mueve rápido (rastro del dash de Valerius) */
function ghost(el,col,dr){var ar=$("arena"),L=$("ghl"),im=[].slice.call(el.querySelectorAll("img.vp,img.vx,img[data-sp]")).filter(function(x){return getComputedStyle(x).visibility!=="hidden"}).pop();
 if(!im)return;if(!L){L=document.createElement("div");L.id="ghl";L.style.cssText="position:absolute;inset:0;pointer-events:none";ar.insertBefore(L,ar.firstChild)}
 var a=L.getBoundingClientRect(),k=(a.width/L.offsetWidth)||1,r=im.getBoundingClientRect(),g=document.createElement("img");
 g.src=im.src;g.className="gh";g.style.cssText="left:"+(r.left-a.left)/k+"px;top:"+(r.top-a.top)/k+"px;width:"+r.width/k+"px;height:"+r.height/k+"px";
 if(col)g.style.filter="drop-shadow(0 0 7px "+col+") brightness(1.4) saturate(1.4)";L.appendChild(g);A(g,[{opacity:col?.65:.5,transform:"none"},{opacity:0,transform:"translateX("+(dr||-12)+"px)"}],340,{fill:"forwards"});
 ST(function(){g.remove()},380)}
function trail(el,t0,t1,col,dr){for(var t=t0;t<t1;t+=38)ST(function(){if(el.isConnected)ghost(el,col,dr)},t)} /* dr = hacia dónde se desliza la copia (px); los ENEMIGOS la usan con EN[x].trl (copias teñidas que se quedan atrás al saltar) */
function clawFx(x,y,col){[-16,0,16].forEach(function(o,i){ST(function(){var e=fxEl("claw",x+o,y+i*3-4,"--c:"+col);fxGo(e,[{transform:"rotate(-28deg) scaleY(0)",opacity:1},{transform:"rotate(-28deg) scaleY(1)",opacity:1,offset:.3},{transform:"rotate(-28deg) scaleY(1)",opacity:.85,offset:.6},{transform:"rotate(-28deg) scaleY(1)",opacity:0}],420)},i*55)})} /* EN[x].claw: tres zarpazos paralelos sobre el aliado (lobo) */
/* ---- Efectos de las habilidades del protagonista (sangrado = rojo, veneno = verde). Todo por código, sin imágenes. ---- */
function skAura(x,y,w,h,col,ms,a){fxGo(fxEl("skg",x,y,"width:"+w+"px;height:"+h+"px;background:radial-gradient(ellipse at center,"+col+" 0,"+col+"00 68%)"),[{transform:"scale(.5)",opacity:0},{transform:"scale(1)",opacity:a||.8,offset:.45},{transform:"scale(1.25)",opacity:0}],ms)}
function skRing(x,y,z,col,ms,inward){var e=fxEl("gring",x,y,"width:"+34*z+"px;height:"+12*z+"px;border-color:"+col+";box-shadow:0 0 10px "+col+",inset 0 0 8px "+col+"66");
 fxGo(e,inward?[{transform:"scale(4.6)",opacity:0},{transform:"scale(.5)",opacity:1}]:[{transform:"scale(.4)",opacity:1},{transform:"scale(4.6)",opacity:0}],ms)}
/* Gotas: "blood" salen despedidas y caen; "bub" burbujas huecas que suben; "ember" motas que suben */
function skDrops(x,y,col,n,kind,z){z=z||1;for(var i=0;i<n;i++)(function(i){ST(function(){
 var e=document.createElement("span"),sz=(kind==="bub"?7+Math.random()*7:3+Math.random()*4)*z,dx=(Math.random()-.5)*(kind==="ember"?40:110)*z;
 e.className="skd"+(kind==="bub"?" bub":"");e.style.cssText="left:"+x+"px;top:"+y+"px;width:"+sz+"px;height:"+sz+"px;"+(kind==="bub"?"border-color:"+col+";box-shadow:0 0 6px "+col:"background:"+col+";box-shadow:0 0 6px "+col);$("fx").appendChild(e);
 var k=kind==="blood"?[{transform:"translate(0,0)",opacity:1},{transform:"translate("+dx*.6+"px,"+-(14+Math.random()*28)*z+"px)",opacity:1,offset:.4},{transform:"translate("+dx+"px,"+(26+Math.random()*26)*z+"px)",opacity:0}]
  :[{transform:"translate(0,0) scale(.6)",opacity:.9},{transform:"translate("+dx*.5+"px,"+-(34+Math.random()*50)*z+"px) scale(1.1)",opacity:0}];
 A(e,k,kind==="blood"?520+Math.random()*240:700+Math.random()*400,{easing:"ease-out",fill:"forwards"});ST(function(){e.remove()},1300)},i*(kind==="blood"?8:35))})(i)}
/* Tajo: barra fina con núcleo blanco que se estira de golpe */
function skGash(x,y,ang,len,col,delay,th){ST(function(){var e=fxEl("skx",x,y,"width:"+len+"px;height:"+(th||5)+"px;background:linear-gradient(90deg,"+col+"00,"+col+" 25%,#fff 50%,"+col+" 75%,"+col+"00);box-shadow:0 0 10px "+col+";rotate:"+ang+"deg");
 fxGo(e,[{transform:"scaleX(.1)",opacity:1},{transform:"scaleX(1)",opacity:1,offset:.3},{transform:"scaleX(1.05) scaleY(.5)",opacity:0}],420)},delay)}
/* Carga antes del golpe: el aura crece, anillos de energía se cierran sobre los pies y suben motas */
function skCharge(el,z,col,k,ms,nm){
 var c=C(el),fy=c.y+el.offsetHeight/2-3,bub=k==="venom";
 mk("skill",nm||(bub?"Estocada venenosa":"Tajo sangrante"),{x:Math.max(70,c.x),y:c.y-el.offsetHeight/2-14},col,Math.min(1500,ms+500));
 skAura(c.x,c.y,120*z,170*z,col,ms+160,.75);
 [0,.35].forEach(function(f){ST(function(){skRing(c.x,fy,z*1.2,col,ms*.7,true)},ms*f)});
 skDrops(c.x,fy,col,Math.round(ms/60),bub?"bub":"ember",z);
 ST(function(){skRing(c.x,fy,z*1.6,col,520,false);sparks(c.x,fy-20*z,10,col)},ms-20);
}
/* Impactos: n=1 primer golpe, n=2 golpe fuerte */
function skHit(kind,to,col,n){
 var z=1,bl=kind==="skb";
 if(bl){
  if(n===1){skGash(to.x,to.y,-38,120,col,0);skGash(to.x,to.y,38,120,col,70);skDrops(to.x,to.y,col,10,"blood");sparks(to.x,to.y,6,col);buzz(14)}
  else{skGash(to.x,to.y,-8,170,col,0,7);skGash(to.x,to.y,60,110,col,60);skDrops(to.x,to.y,col,18,"blood");sparks(to.x,to.y,12,col);skAura(to.x,to.y,150,110,col,520,.55);skRing(to.x,to.y+34,1.5,col,520);foeKnock(18);buzz(28)}
 }else{
  if(n===1){skGash(to.x,to.y-8,-62,70,col,0,4);skGash(to.x+10,to.y-8,-62,70,col,40,4);skRing(to.x,to.y+30,1.1,col,480);skDrops(to.x,to.y+10,col,9,"bub");buzz(14)}
  else{skAura(to.x,to.y,170,130,col,700,.6);skRing(to.x,to.y+34,1.7,col,600);skDrops(to.x,to.y+14,col,16,"bub",1.2);skDrops(to.x,to.y,col,6,"blood");sparks(to.x,to.y,8,col);foeKnock(14);buzz(28)}
 }
}
function leonRun(el,vi,dx,hit1,hit2,o){
 var z=zf(el),zs=z*140/118.3, /* zs: tamaño de los dibujos de carrera/ataque (`LN`, medidos para 118,3 de alto): igualado al del protagonista parado (126 px); antes usaban `z` y se veía ~16 % más pequeño al correr y atacar (arreglado el 2026-11-30) */ im=document.createElement("img"),im2=null,P=o?o.pre:0,off=(LN.iax/100-.5)*LN.iw*zs,idx=0,tm=0,a1,a2,T=[];
 el._ln=true;im.className="vx";im.alt="";im.style.imageRendering="auto";im.style.left="calc(50% + "+off+"px)";im.style.bottom="0px";
 function at(t,f){T.push(ST(function(){if(el.isConnected)f()},t+P))}
 function runF(flip){im.style.height=LN.rh*zs+"px";im.style.bottom="0px";im.style.left="calc(50% + "+off+"px)";im.src=LN.run[idx%6];idx++;im.style.transform=flip?"translateX(-"+(100-LN.ax)+"%) scaleX(-1)":"translateX(-"+LN.ax+"%)"}
 function cyc(flip){clearInterval(tm);runF(flip);var lt=GT();tm=setInterval(function(){if(!el.isConnected){clearInterval(tm);return}if(GT()-lt>=62){lt=GT();runF(flip)}},20)}
 /* En las habilidades, los fotogramas con el arco azul del tajo se superponen con una copia teñida (solo la zona del arco, para no teñir la cara). */
 function atkF(i){var f=LN.atk[i];im.src=f.u;im.style.height=f.h*zs+"px";im.style.bottom=(-f.bo*zs)+"px";im.style.left="calc(50% + "+(off+LN.atx[i]*zs)+"px)";im.style.transform="translateX(-"+f.ax+"%)";
  if(im2){if(i===3||i===4){im2.style.cssText=im.style.cssText;im2.src=f.u;im2.style.filter=o.hue;im2.style.clipPath="inset(24% 0 0 60%)";im2.style.display=""}else im2.style.display="none"}}
 function go(){cyc(false);dust(el,o?8:4);if(o){trail(el,0,360,o.col);buzz(12)}a1=el.animate([{transform:"none"},{transform:"translateX("+dx+"px)"}],{duration:o?300:360,easing:"cubic-bezier(.3,.05,.5,1)",fill:"forwards"})}
 el.appendChild(im);vi.style.visibility="hidden";
 if(o){im2=document.createElement("img");im2.className="vx";im2.alt="";im2.style.display="none";el.appendChild(im2)}
 if(P){atkF(2);im.style.filter="drop-shadow(0 0 3px "+o.col+")";A(im,[{filter:"drop-shadow(0 0 2px "+o.col+")"},{filter:"drop-shadow(0 0 14px "+o.col+") brightness(1.35)"}],P,{fill:"forwards",easing:"ease-in"});
  A(el,[{transform:"translate(0,0)"},{transform:"translate(-1.5px,1px)",offset:.2},{transform:"translate(1.5px,1px)",offset:.4},{transform:"translate(-2px,2px)",offset:.6},{transform:"translate(2px,2px)",offset:.8},{transform:"translate(0,2px)"}],P);
  skCharge(el,z,o.col,o.k,P);ST(go,P)}
 else go();
 at(370,function(){clearInterval(tm);atkF(0);dust(el,6)});
 at(440,function(){atkF(1)});
 at(510,function(){atkF(2)});
 at(620,function(){atkF(3);hit1()});
 at(710,function(){atkF(4);hit2()});
 at(800,function(){atkF(5)});
 at(960,function(){dust(el,4);cyc(true);a1.cancel();a2=el.animate([{transform:"translateX("+dx+"px)"},{transform:"none"}],{duration:330,easing:"ease-in-out",fill:"forwards"})});
 ST(function(){T.forEach(STC);clearInterval(tm);im.remove();if(im2)im2.remove();vi.style.visibility="";if(a2)a2.cancel();else if(a1)a1.cancel();el._ln=false;dust(el,5)},1300+P);
}
function bm(id){return BF[id]>0?1.3:1}
function bless(){team().forEach(function(i){if(alive(i))BF[i]=BUFT+(i===25?1:0)})}
var AH={},YB={},TGA={},PSN={},STN={},CQ={},TGE=0,busy=false,ACTOR=null,gen=0,BF={},BUFT=3,cmdFor=null,cmdStep=0,cmdIt=null,partyKey="";
var CMDT={24:28,25:24,26:20},IBAR=.5; /* los objetos gastan media barra amarilla (antes la entera: usar pociones hacía perder el ataque final y la Bendición) */
function mgBar(m){return MG[m]&&MG[m].r?1:IBAR} /* magia común = media barra amarilla (1 segmento); rara = la barra entera (2) */
function skCost(id,s){if(id===25&&lKey(s)==="rev")return 1.5;return(id===24&&vKey(s)==="cross")||(id===25&&lKey(s)==="prov")?IBAR:1} /* barra amarilla que gasta una habilidad: el Golpe quebrantador y Provocar solo 1 segmento (media barra), el resto la barra entera */
function qReady(id,q){return (YB[id]||0)>=(q&&q.t==="item"?IBAR:q&&q.t==="magic"?mgBar(q.m):q&&q.t==="skill"?skCost(id,q.s):1)}
/* Habilidades del protagonista (26): se desbloquean en su red de habilidades (ver «ÁRBOL DE HABILIDADES DE KURO» más abajo). */
var HSK={bleed:{k:"bleed",n:"Tajo sangrante",ic:ic("bleed"),col:"#e0314b",par:"🩸",d:"Tu golpe hace sangrar al enemigo: 3 turnos de daño según tu ataque. Se acumula (hasta 4 a la vez). Ideal contra enemigos normales."},venom:{k:"venom",n:"Estocada venenosa",ic:ic("venom"),col:"#5be06a",par:"☠",d:"Tu golpe envenena al enemigo: 5 turnos de daño del 3% de su vida máxima (la mitad en jefes) y su ataque baja un 10%. No se acumula, se renueva. Ideal contra jefes."},shadow:{k:"shadow",n:"Sombras",ic:ic("shadow"),col:"#9a7bff",par:"🌑",d:"Kuro se esfuma entre las sombras y reaparece junto al enemigo con un tajo de ×1,8 de daño que ignora su defensa. Ideal contra enemigos con mucha defensa."}};
/* Habilidades de Valerius (24) en su red: `ult` (Ataque final, ver `ult()`) y `cross` (Golpe quebrantador, ver `crossCut()`). */
var VSK={ult:{k:"ult",n:"Ataque final",ic:ic("ultimate"),col:"#9a8aff",d:"Valerius se eleva y se lanza contra el enemigo con el Filo del Olvido: dos golpes que, juntos, hacen 5 veces el daño de su ataque normal."},cross:{k:"cross",n:"Golpe quebrantador",ic:ic("cross"),col:"#a58bff",d:"Dos cortes en cruz (1,5 veces el daño de su ataque normal) que le bajan la defensa al enemigo un 75 % durante 3 turnos suyos: todo el equipo le hace más daño. Gasta solo 1 segmento de la barra amarilla."}};
/* Habilidades de Lyra (25) en su red: `bless` (Bendición celestial, ver `lyraBuff()`) y `prov` (Provocar, ver `provoke()`). */
var LSK={bless:{k:"bless",n:"Bendición celestial",ic:ic("bless"),col:"#ffd36a",d:"Lyra bendice al equipo: +30 % de ataque durante 3 turnos de cada uno."},prov:{k:"prov",n:"Provocar",ic:ic("taunt"),col:"#ffc840",d:"Durante 2 turnos del enemigo, sus ataques van contra Lyra y ella recibe un 30 % menos de daño. Gasta solo 1 segmento de la barra amarilla."},rev:{k:"rev",n:"Revivir",ic:ic("revive")||"🕊️",col:"#fff1a8",d:"Lyra devuelve a la vida a todos los aliados caídos con la vida completa. Gasta 3 segmentos de la barra amarilla y solo se puede usar una vez por combate."}};
function skl(id){if(id===26){var k=kuroSk()[0];return k?HSK[k]:null}if(id===24){var k2=vSk()[0];return k2?VSK[k2]:null}if(id===25){var k3=lSk()[0];return k3?LSK[k3]:null}return null}
/* ===== ÁRBOL DE HABILIDADES DE KURO (2026-12-01, pedido del usuario) =====
 Versión 1 (2026-12-01): red de 8 brazos × 5 anillos (41 nodos), 1 punto por nivel, 3 habilidades, antes árbol de 2 ramas (S.sk[26][5], SKT). Versión 2 (2026-12-01, pedido del usuario: más grande y laberíntica): 12 brazos × 7 anillos = 84 nodos + centro, 2 PUNTOS POR NIVEL, nodos pequeños con la mitad de valor, «paredes» (`TRWALL`) y enlaces entre brazos solo en algunos sitios (hay que rodear), cada brazo con su estilo (`TRARM`). 7 habilidades repartidas por brazos distintos: 3 reales (Tajo sangrante, Estocada venenosa, Sombras; 6 puntos) y 4 «Próximamente» en gris (`soon1..4`, aún sin diseñar, no se pueden desbloquear). 2 nodos de barra amarilla (10 puntos, en el anillo exterior). Solo se puede desbloquear un nodo pegado a uno ya desbloqueado (o al centro). Se pueden DESBLOQUEAR todas las habilidades pero solo llevar EQUIPADAS 4 a la vez (`TREQ`, `S.tq[26]`). Restablecer es gratis. S.tr[id] = nodos desbloqueados (solo Kuro por ahora). Coste total ≈ 133 puntos > 80 de nivel 40: hay que elegir. */
/* ICONOS PROPIOS (2026-12-01): `ic(id)` = <img class="ic"> del icono `IC[id]` (sprites.js, hojas de Gemini); sin icono devuelve "" y se usa el emoji provisional (ver docs/arte.md). Los emojis de datos (MAT, ITEMS, MG, HSK, EQ, JOBS) se sustituyen por la imagen en un bloque tras `WOODC`; los textos de LOG no llevan icono (log usa textContent). */
function ic(id,c){var u=IC[id];return u?'<img class="ic'+(c?" "+c:"")+'" src="'+u+'" alt="">':""}
var TRDF=4,TRDV=45,TRSTAT={a:["Ataque",ic("atk"),15],h:["Vida",ic("hp"),90],d:["Defensa",ic("def"),4],pc:["Prob. de crítico",ic("crit"),.5],c:["Daño crítico",ic("critdmg"),3],v:["Velocidad",ic("speed"),.5]},
 TREQ=4,TRPL=2,TRCS=6,TRCB=10, /* máx. de habilidades equipadas; puntos por nivel; coste por defecto de una habilidad y de un nodo de barra */
 /* UNA RED PROPIA POR PERSONAJE (2026-12-01, pedido del usuario: «que el diseño del laberinto sea diferente en cada personaje»). `mode`: "web" = telaraña (Kuro: brazos con enlaces entre brazos sueltos y «paredes» en los brazos); "maze" = laberinto circular (Valerius: cada anillo es un muro con huecos y solo se pasa de un anillo al siguiente por unas pocas «puertas»). `arm[brazo]` = [estadística principal, secundaria] (la secundaria sale en los anillos 3, 6, 9); `sk` = habilidades por «brazo_anillo» (soonN = aún sin diseñar, gris «Próximamente»); `bar` = nodos de barra amarilla; `cost` = coste propio de una habilidad. */
 TRCFG={
  26:{mode:"web",na:12,nr:7,cx:640,r0:120,rs:75,del:["2_7","7_7","11_7"],
   sk:{"1_3":"bleed","5_5":"shadow","8_4":"venom","3_7":"soon1","6_7":"soon2","10_6":"soon3","0_7":"soon4"},bar:{"4_7":"bar1","9_7":"bar2"},
   wall:["0_3","2_2","3_5","4_3","6_4","7_2","9_4","10_3","11_5","1_5","5_2","8_6"]}, /* «paredes»: trozos de brazo SIN camino entre el anillo r y r+1 */
  24:{mode:"maze",na:8,nr:10,cx:720,r0:110,rs:62,ex:["1_11"],
   sk:{"3_1":"ult","6_4":"cross","1_5":"soon1","4_6":"soon2","7_8":"soon3","2_9":"soon4","5_10":"soon5"},bar:{"0_10":"bar1","4_10":"bar2"},cost:{ult:2}},
  25:{mode:"spiral",na:10,nr:8,cx:780,r0:100,rs:8,ex:["1_9"],entry:[0,3,6,8],brk:[8,17,26,33,41,49,58,66,74], /* ESPIRAL (Lyra): un solo camino largo que gira alrededor del centro (10 nodos por vuelta, 8 vueltas) con 9 cortes en el camino y atajos entre vueltas vecinas; al centro se entra por 4 sitios */
   sk:{"3_1":"bless","7_5":"prov","8_2":"soon1","3_4":"soon2","1_5":"soon3","6_7":"rev","4_8":"soon5"},bar:{"9_8":"bar1","0_8":"bar2"},cost:{bless:2}}},
 TRG={},TR0={a:0,h:0,d:0,v:0,c:0,pc:0,seg:0};
function trN(v){return String(v).replace(".",",")}
function trBuild(id){
 var c=TRCFG[id],na=c.na,nr=c.nr,N={},E=[],A={},d,r;
 function pos(d,r){var a=d*2*Math.PI/na,R=c.mode==="spiral"?c.r0+((r-1)*na+d)*c.rs:c.r0+(r-1)*c.rs;return{x:Math.round(c.cx+R*Math.sin(a)),y:Math.round(c.cx-R*Math.cos(a))}}
 function kid(d,r){d=(d%na+na)%na;var k=d+"_"+r;return c.sk[k]||c.bar[k]||"n"+k}
 N.c={id:"c",x:c.cx,y:c.cx,ic:ic("treecenter"),t:"Inicio",d:"El centro del árbol. Desde aquí se abren todas las ramas: solo puedes desbloquear un nodo si está pegado a uno que ya tengas.",cost:0,kind:"c"};
 var CELLS=[],STT={},sm=[];for(d=0;d<na;d++)for(r=1;r<=nr;r++)if(!(c.del&&c.del.indexOf(d+"_"+r)>-1))CELLS.push([d,r]);(c.ex||[]).forEach(function(k){var p=k.split("_");CELLS.push([+p[0],+p[1]])});CELLS.forEach(function(cl){var k=cl[0]+"_"+cl[1];if(!c.sk[k]&&!c.bar[k])sm.push(k)});
 var sd=id*9301+49297,SQ=["a","h","d","v","c","pc"];sm.sort();for(var i=sm.length-1;i>0;i--){sd=(sd*9301+49297)%233280;var j=Math.floor(sd/233280*(i+1)),tt=sm[i];sm[i]=sm[j];sm[j]=tt}sm.forEach(function(k,i){STT[k]=SQ[i%6]}); /* MISMO NÚMERO DE NODOS DE CADA TIPO EN LAS TRES REDES (2026-12-02): 72 pequeños = 12 de cada estadística, repartidos al azar (siempre igual, por personaje) */
 var FD={},ks=Object.keys(STT).sort(),isF=function(k){return +k.split("_")[1]>=nr-1},fd=ks.filter(function(k){return STT[k]==="d"&&isF(k)}),nd=ks.filter(function(k){return STT[k]==="d"&&!isF(k)}),fo=ks.filter(function(k){return STT[k]!=="d"&&isF(k)}),nn=ks.filter(function(k){return STT[k]!=="d"&&!isF(k)}),a1,b1;
 while(fd.length<TRDF&&nd.length&&fo.length){a1=nd.pop();b1=fo.pop();STT[a1]=STT[b1];STT[b1]="d";fd.push(b1)}
 while(fd.length>TRDF&&nn.length){b1=fd.pop();a1=nn.pop();STT[b1]=STT[a1];STT[a1]="d"}
 fd.forEach(function(k){FD[k]=1}); /* DEFENSA FUERTE (2026-12-04, pedido del usuario): TRDF=4 de los 12 nodos de defensa se colocan en los 2 anillos de fuera (end game) y dan TRDV=45 en vez de 4 (180 + 8x4 = 212 de defensa con toda la red, una pieza legendaria); solo se intercambian tipos, siguen siendo 12 de cada */
 CELLS.forEach(function(cl){var d=cl[0],r=cl[1];
  var key=d+"_"+r,p=pos(d,r),sk=c.sk[key],br=c.bar[key],st=STT[key],i2=kid(d,r);
  if(sk&&skInfo(id,sk))N[i2]={id:i2,x:p.x,y:p.y,kind:"k",sk:sk,cost:(c.cost&&c.cost[sk])||TRCS};
  else if(sk)N[i2]={id:i2,x:p.x,y:p.y,kind:"z",ic:"🔒",t:"Habilidad por descubrir",d:"Próximamente: aquí irá una habilidad nueva de este personaje. De momento está bloqueada y no se puede desbloquear.",cost:TRCS};
  else if(br)N[i2]={id:i2,x:p.x,y:p.y,kind:"b",ic:ic("barnode"),t:"Segmento de barra amarilla",d:"+1 segmento a la barra amarilla (de 2 a "+(br==="bar1"?3:4)+" en total si los desbloqueas los dos). Más barra = más habilidades, magias y objetos seguidos. Cuesta "+TRCB+" puntos y está muy lejos del centro.",cost:TRCB};
  else N[i2]={id:i2,x:p.x,y:p.y,kind:"s",st:st,val:FD[key]?TRDV:TRSTAT[st][2],big:!!FD[key],ic:TRSTAT[st][1],t:"+"+trN(FD[key]?TRDV:TRSTAT[st][2])+" "+TRSTAT[st][0],d:FD[key]?"Mejora FUERTE de defensa, de las últimas de la red. Cuesta 1 punto.":"Mejora pequeña y fija. Cuesta 1 punto.",cost:1};
  N[i2].key=key;N[i2].dir=d;N[i2].ring=r});
 Object.keys(N).forEach(function(k){A[k]=[]});
 function add(a,b){if(!A[a]||!A[b])return;E.push([a,b]);A[a].push(b);A[b].push(a)}
 for(d=0;d<na;d++){if(!c.entry||c.entry.indexOf(d)>-1)add("c",kid(d,1));for(r=1;r<=nr;r++){
  if(c.mode==="spiral"){var ix=(r-1)*na+d;if(c.brk.indexOf(ix)<0){if(d<na-1)add(kid(d,r),kid(d+1,r));else if(r<nr)add(kid(d,r),kid(0,r+1))}if(r<nr&&[1,6].indexOf((d*7+r*3)%10)>-1)add(kid(d,r),kid(d,r+1))}
  else if(c.mode==="web"){if(r<nr&&c.wall.indexOf(d+"_"+r)<0)add(kid(d,r),kid(d,r+1));if((d*5+r*3)%7<3)add(kid(d,r),kid(d+1,r))}
  else{if(!((d+r*3)%na===0||(d+r*5)%na===na/2))add(kid(d,r),kid(d+1,r)); /* muro del anillo: 2 huecos por anillo */
   var m=(d*3+r*2+r*r)%na;if(r<nr&&(m===3||m===4||m===7))add(kid(d,r),kid(d,r+1))}}} /* puertas entre anillos */
 (c.ex||[]).forEach(function(k){var p=k.split("_");add(kid(+p[0],+p[1]),kid(+p[0],+p[1]-1))});
 function reach(){var D={c:0},q=["c"],x;while(q.length){x=q.shift();if(N[x].kind==="z")continue;A[x].forEach(function(y){if(!(y in D)){D[y]=1;q.push(y)}})}return D}
 var D=reach(),un;while((un=Object.keys(N).filter(function(k){return !(k in D)}).sort())[0]){ /* seguridad: las habilidades «Próximamente» (grises) no se pueden atravesar; si algún nodo queda aislado detrás de una o sin camino, se abre una puerta hasta uno ya alcanzado */
  var n0=N[un[0]],cand=[kid(n0.dir,n0.ring-1),kid(n0.dir,n0.ring+1),kid(n0.dir-1,n0.ring),kid(n0.dir+1,n0.ring)].filter(function(k){return N[k]&&N[k].kind!=="z"&&(k in D)&&!(c.mode==="spiral"&&Math.abs(N[k].dir-n0.dir)>1)});
  if(!cand.length)break;add(un[0],cand[0]);D=reach()}
 TRG[id]={N:N,E:E,A:A,cx:c.cx}}
Object.keys(TRCFG).forEach(function(k){trBuild(+k)});
function trL(id){return(S.tr&&S.tr[id])||[]}
function trHas(id,n){return trL(id).indexOf(n)>-1}
function trSpent(id){var N=TRG[id].N;return trL(id).reduce(function(s,n){return s+(N[n]?N[n].cost:0)},0)}
function trPts(id){return((S.own[id]&&S.own[id].lv)||1)*TRPL-trSpent(id)}
function trAvail(id,n){var g=TRG[id];return !!g&&!!g.N[n]&&n!=="c"&&!trHas(id,n)&&g.A[n].some(function(m){return m==="c"||trHas(id,m)})}
function trNeed(id,n){var N=TRG[id]&&TRG[id].N[n];return N&&N.kind==="k"&&N.sk==="rev"&&trBonus(id).seg<1?"Para esta habilidad necesitas 3 segmentos de barra amarilla. Desbloquea primero un segmento extra de barra en el árbol (los nodos de barra, muy lejos del centro).":""} /* requisito de una habilidad (2026-12-04): Revivir gasta 3 segmentos, así que no se puede desbloquear sin algún nodo de barra */
function trCan(id,n){return trAvail(id,n)&&TRG[id].N[n].kind!=="z"&&!trNeed(id,n)&&trPts(id)>=TRG[id].N[n].cost}
var trCache={};
function trBonus(id){
 if(!TRG[id])return TR0;var l=trL(id),k=l.join(","),c=trCache[id];if(c&&c.k===k)return c.v;
 var v={a:0,h:0,d:0,v:0,c:0,pc:0,seg:0},N=TRG[id].N;l.forEach(function(n){var x=N[n];if(!x)return;if(x.kind==="s")v[x.st]+=x.val;else if(x.kind==="b")v.seg++});
 trCache[id]={k:k,v:v};return v}
function ybMax(id){return 1+.5*trBonus(id).seg} /* barra amarilla: 1 = 2 segmentos; cada nodo de barra suma medio (1 segmento) */
function skInfo(id,k){return id===26?HSK[k]:id===24?VSK[k]:id===25?LSK[k]:null} /* ficha de una habilidad de la red (nombre n, icono ic, color col, texto d) */
function trLearned(id){var t=id===26?HSK:id===24?VSK:LSK;return Object.keys(t).filter(function(k){return trHas(id,k)})} /* desbloqueadas en el árbol */
function eqSk(id){return((S.tq&&S.tq[id])||[]).filter(function(k){return trHas(id,k)}).slice(0,TREQ)} /* EQUIPADAS (máx. TREQ): las que salen en combate */
function kuroLearned(){return trLearned(26)}
function kuroSk(){return eqSk(26)}
function vSk(){return eqSk(24)}
function lSk(){return eqSk(25)}
function trEquip(id,k){var l=eqSk(id);if(!trHas(id,k)||l.indexOf(k)>-1||l.length>=TREQ)return;S.tq[id]=l.concat([k]);dirty=true;skKey="";save();render()}
/* ELEGIR HABILIDAD DESDE EL HUECO (2026-12-02, pedido del usuario): tocar un hueco libre de «Equipadas» abre la lista de las desbloqueadas sin equipar (antes había que buscar el nodo en el árbol y pulsar «Equipar»); tocar una equipada pide confirmación Sí/No antes de quitarla. */
function skPick(id){
 var eqs=eqSk(id),l=trLearned(id).filter(function(k){return eqs.indexOf(k)<0});if(!l.length||eqs.length>=TREQ||document.querySelector(".ovl"))return;
 var o=document.createElement("div");o.className="ovl";
 o.innerHTML='<div class="win long"><h2>🎯 Elegir habilidad</h2><div class="dim">Toca la que quieras equipar ('+eqs.length+'/'+TREQ+'):</div>'+l.map(function(k){var i=skInfo(id,k);return '<button class="btn" data-k="'+k+'" style="display:block;width:100%;text-align:left;margin:4px 0;border-color:'+i.col+'"><b>'+i.ic+' '+i.n+'</b><br><small class="dim">'+i.d+'</small></button>'}).join("")+'<p style="text-align:center"><button class="btn" data-k="">Cancelar</button></p></div>';
 o.addEventListener("click",function(e){var b=e.target.closest("button");if(!b&&e.target!==o)return;o.remove();if(b&&b.dataset.k)trEquip(id,b.dataset.k)});document.body.appendChild(o)}
function skAskDel(id,k){
 if(document.querySelector(".ovl"))return;var i=skInfo(id,k),o=document.createElement("div");o.className="ovl";
 o.innerHTML='<div class="win"><h2>'+i.ic+' '+i.n+'</h2><p>¿Quitar esta habilidad de las equipadas?</p><p class="dim">Sigue desbloqueada: podrás volver a equiparla cuando quieras.</p><p style="text-align:center"><button class="btn" data-y="1">Sí, quitar</button> <button class="btn" data-y="0">No</button></p></div>';
 o.addEventListener("click",function(e){var b=e.target.closest("button");if(!b&&e.target!==o)return;o.remove();if(b&&b.dataset.y==="1")trUnequip(id,k)});document.body.appendChild(o)}
function trUnequip(id,k){S.tq[id]=eqSk(id).filter(function(x){return x!==k});if(CQ[id]&&CQ[id].t==="skill"&&CQ[id].s===k)delete CQ[id];dirty=true;skKey="";save();render()}
function trUnlock(id,n){
 var N=TRG[id].N[n];if(!trCan(id,n))return;(S.tr[id]=S.tr[id]||[]).push(n);if(N.kind==="k"&&eqSk(id).length<TREQ)S.tq[id]=eqSk(id).concat([N.sk]);dirty=true;skKey="";mgKey="";initHP();
 log(CH[id][0]+" desbloquea "+(N.kind==="k"?skInfo(id,N.sk).n:N.t)+".");save();render()}
function trCost(id,p){var c=0;p.forEach(function(n){c+=TRG[id].N[n].cost});return c}
function trGo(id,n){ /* CAMINO RÁPIDO (2026-12-04, pedido del usuario): desbloquea de golpe todos los nodos que faltan hasta `n` por el camino más corto (`trPath`) si llegan los puntos */
 var p=trPath(id,n),N=TRG[id].N[n];if(!p||!p.length||trNeed(id,n)||trPts(id)<trCost(id,p))return;
 p.forEach(function(x){(S.tr[id]=S.tr[id]||[]).push(x)});if(N.kind==="k"&&eqSk(id).length<TREQ)S.tq[id]=eqSk(id).concat([N.sk]);dirty=true;skKey="";mgKey="";initHP();
 log(CH[id][0]+" desbloquea "+(N.kind==="k"?skInfo(id,N.sk).n:N.t)+" ("+p.length+" nodos, "+trCost(id,p)+" puntos).");save();render()}
function trReset(id){S.tr[id]=[];S.tq[id]=[];if(CQ[id]&&CQ[id].t==="skill")delete CQ[id];dirty=true;skKey="";mgKey="";initHP();log("Árbol de "+CH[id][0]+" restablecido: recuperas todos los puntos.");save();render()}
function trPath(id,k){ /* camino más corto del centro a la habilidad k pasando solo por nodos pequeños; devuelve los nodos que faltan por desbloquear (o null) */
 var G=TRG[id],prev={c:null},q=["c"],path=[],m,x;
 while(q.length){x=q.shift();if(x===k)break;G.A[x].forEach(function(y){if(!(y in prev)&&(G.N[y].kind==="s"||y===k||trHas(id,y))){prev[y]=x;q.push(y)}})}
 if(!(k in prev))return null;for(m=k;m&&m!=="c";m=prev[m])if(!trHas(id,m))path.unshift(m);return path}
function trBuy(id,ks){ks.forEach(function(k){var p=trPath(id,k),cost=0;if(!p)return;p.forEach(function(n){cost+=TRG[id].N[n].cost});if(trPts(id)<cost)return;p.forEach(function(n){S.tr[id].push(n)});if(eqSk(id).length<TREQ)S.tq[id]=eqSk(id).concat([k])})} /* desbloquea, si llegan los puntos, el camino y la habilidad */
function trMigrate(){ /* Kuro: red nueva de 12 brazos (2026-12-01, `trV`=2): se devuelven todos los puntos y se vuelven a desbloquear, si llegan, el camino y las habilidades que ya tenías (también la elegida con el árbol viejo, S.sk[26][5]) */
 if(!S.tr||typeof S.tr!=="object"||Array.isArray(S.tr))S.tr={};if(!S.tq||typeof S.tq!=="object"||Array.isArray(S.tq))S.tq={};
 trInit24();trInit25();
 if(S.trV===2)return;S.trV=2;
 var old=(S.tr[26]||[]).filter(function(n){return HSK[n]}),ch=S.sk&&S.sk[26]&&S.sk[26][5],had=!!(S.tr[26]&&S.tr[26].length);
 if(!old.length&&HSK[ch]&&S.own[26]){old=[ch];had=true}
 S.tr[26]=[];S.tq[26]=[];if(!S.own[26])return;
 trBuy(26,old);if(had)S.trNew=1}
function trInit25(){ /* Lyra (2026-12-01): igual que Valerius: se le desbloquea la Bendición (2 puntos) y, si ya tenía Nv ≥ 10, también Provocar si llegan los puntos */
 if(!S.own[25]||S.trV25)return;S.trV25=1;if(!S.tr)S.tr={};if(!S.tq)S.tq={};S.tr[25]=[];S.tq[25]=[];
 trBuy(25,(S.own[25].lv||1)>=10?["bless","prov"]:["bless"])}
function trInit24(){ /* Valerius (2026-12-01): al tener red propia, sus habilidades dejan de venir «gratis»; la primera vez se le desbloquea el Ataque final (cuesta 2 puntos, pegado al centro) y, si ya tenía nivel 10, también el Golpe quebrantador si llegan los puntos */
 if(!S.own[24]||S.trVal)return;S.trVal=1;if(!S.tr)S.tr={};if(!S.tq)S.tq={};S.tr[24]=[];S.tq[24]=[];
 trBuy(24,(S.own[24].lv||1)>=10?["ult","cross"]:["ult"])}
var FB=[],FP=0;
/* PROVOCAR (Lyra, Nv PRLV; 2026-12-01): durante PRT turnos del enemigo sus ataques van contra Lyra y ella recibe x PRRED de daño. PROV = turnos que quedan; PVA = true mientras dura un turno enemigo provocado. */
var REVU=false; /* REVIVIR (Lyra, 2026-12-04): REVU = ya se usó en este combate (una vez por combate; se guarda con la pelea y se limpia en `spawn`) */
var PRT=2,PRRED=.7,PROV=0,PVA=false,PRSK={n:LSK.prov.n,d:LSK.prov.d};
function provOk(id){return id===25&&!!S.own[25]&&lSk().indexOf("prov")>-1}
function revCan(id){return id===25&&alive(25)&&!REVU&&team().some(function(i){return !alive(i)})}
function revive(id,done){
 var dead=team().filter(function(i){return !alive(i)}),g=gen,el=elOf(id);REVU=true;
 function apply(){dead.forEach(function(i){AH[i]=mhp(i);TGA[i]=0;delete CQ[i]});render()}
 log(CH[id][0]+" usa Revivir: "+dead.map(function(i){return CH[i][0].split(" ")[0]}).join(" y ")+" vuelve"+(dead.length>1?"n":"")+" a la vida con la vida completa.");
 if(hdn()||!el){apply();done();return}
 var vp=el.querySelector(".vp"),z=zf(el),from=C(el),fy=from.y+el.offsetHeight/2-4,col="#fff1a8",cur;el._ly=true;actFx(el,1700);
 mk("skill","🕊️ Revivir",{x:Math.max(70,from.x),y:from.y-85},col,1500);
 A(vp,[{transform:"none"},{transform:"translateY(-18px)",offset:.5},{transform:"none"}],500);
 cur=lyPose(el,vp,LY.buff);dustAt(from.x,fy,8,z*1.2);lyRing(from.x,fy,z*2,1);lyGlow(from.x,fy-55*z,120*z,170*z,900,.3,1);skRing(from.x,fy,2.4,col,700);
 ST(function(){if(g!==gen)return;dead.forEach(function(i){var te=elOf(i);if(!te)return;var tp=C(te);lyGlow(tp.x,tp.y,110*z,170*z,800,.3,1);skRing(tp.x,tp.y+20,2,col,600);plusFx(tp.x,tp.y-30,24);mk("fxp","🕊️ ¡Revive!",{x:tp.x,y:tp.y-60},col,1000);A(te,[{filter:"none"},{filter:"drop-shadow(0 0 14px "+col+") brightness(1.5)"},{filter:"none"}],800)});apply();buzz([30,30,60])},650);
 ST(function(){if(cur)cur.remove();vp.style.visibility="";lyEnd(el,vp);if(done)done()},1500)}
function lKey(s){var l=lSk();if(s&&l.indexOf(s)>-1)return s;return l.indexOf("bless")>-1?"bless":l[0]||null} /* Lyra: habilidad que se lanzaría con la orden `s` ("" = la Bendición si la lleva, si no la primera equipada) */
function skName(id,k){return id===25?(LSK[lKey(k)]||{n:"Habilidad"}).n:id===24?(VSK[vKey(k)]||{n:"Habilidad"}).n:id===26?(HSK[kKey(k)]||{n:"Habilidad"}).n:skl(id).n}
function provoke(id,done){
 PROV=PRT;log(CH[id][0]+" usa Provocar: el enemigo irá a por ella en sus "+PRT+" siguientes turnos.");
 var el=elOf(id);if(hdn()||!el){done();return}
 var vp=el.querySelector(".vp"),z=zf(el),from=C(el),fy=from.y+el.offsetHeight/2-4,col="#ffc840",cur;el._ly=true;actFx(el,1200);
 mk("skill","🛡️ Provocar",{x:Math.max(70,from.x),y:from.y-85},col,1300);
 A(vp,[{transform:"none"},{transform:"translateY(-24px)",offset:.55},{transform:"translateY(0) scale(1.06,.9)",offset:.8},{transform:"none"}],420);
 ST(function(){if(!el.isConnected)return;cur=lyPose(el,vp,LY.buff);dustAt(from.x,fy,9,z*1.2);lyRing(from.x,fy,z*1.8,1);lyGlow(from.x,fy-55*z,110*z,160*z,700,.25,1);skRing(from.x,fy,2.2,col,600);
  A($("arena"),[{translate:"0 0"},{translate:"-5px 3px"},{translate:"5px -3px"},{translate:"-3px 1px"},{translate:"0 0"}],300);buzz([30,30,50])},400);
 ST(function(){var f=C($("foe"));mk("ring","",f,"#ff5a4a",560);mk("fxp","❗",{x:f.x,y:Math.max(50,f.y-80)},"#ff5a4a",800);A($("foe"),[{filter:"none"},{filter:"drop-shadow(0 0 14px #ff3a2a) brightness(1.25)"},{filter:"none"}],600)},620);
 ST(function(){if(cur)cur.remove();vp.style.visibility="";lyEnd(el,vp);if(done)done()},1150)}
/* GOLPE QUEBRANTADOR (Valerius, se desbloquea en su red; 2026-12-01, elegido por el usuario entre 4 ideas; usa el icono y la animación de «Tajo en cruz»): dos cortes violeta en X que hacen XRM veces el daño de su ataque normal y ROMPEN la defensa del enemigo: durante BRT turnos del enemigo (BRK = los que quedan) su defensa BAJA un BRKD=75 % (se multiplica su defensa por 0,25 antes de calcular la reducción de daño) y TODO el equipo le hace más daño directo (no afecta a sangrado ni veneno). Gasta la barra amarilla entera. */
var XRM=1.5,BRT=3,BRKD=.75,BRK=0,XRCOL="#a58bff",XRSK={n:VSK.cross.n,d:VSK.cross.d};
function crossOk(id){return id===24&&!!S.own[24]&&vSk().indexOf("cross")>-1}
function vKey(s){var l=vSk();if(s&&l.indexOf(s)>-1)return s;return l.indexOf("ult")>-1?"ult":l[0]||null} /* Valerius: habilidad que se lanzaría con la orden `s` ("" = el Ataque final si lo lleva equipado, si no la primera equipada) */
function xCut(x,y,ang){var e=fxEl("xcut",x,y);A(e,[{transform:"rotate("+ang+"deg) scaleX(0)",opacity:1},{transform:"rotate("+ang+"deg) scaleX(1)",opacity:1,offset:.35},{transform:"rotate("+ang+"deg) scaleX(1.08)",opacity:0}],420,{fill:"forwards"});ST(function(){e.remove()},460)}
function crossCut(id,done){
 var el=elOf(id),raw=st(id).atk*3*bm(id),d=raw*XRM*(1-foeRed(id));
 function brk(){BRK=BRT;log("¡Defensa rota! La defensa del enemigo baja un 75 % durante "+BRT+" turnos suyos.")}
 log(CH[id][0]+" usa "+XRSK.n+".");
 if(hdn()||!el){dealFoe(d);brk();done();return}
 var from=C(el),to=C($("foe")),dx=Math.max(60,to.x-from.x-70-reach()),vp=el.querySelector(".vp"),col=XRCOL,N0={transform:"none"},cx=to.x-20,cy=to.y,z=zf(el),P=560; /* P = carga antes de salir (como las habilidades de Kuro) */
 actFx(el,1150+P);
 skCharge(el,z,col,"cross",P,XRSK.n);
 vp.style.filter="drop-shadow(0 0 3px "+col+")";A(vp,[{filter:"drop-shadow(0 0 2px "+col+")"},{filter:"drop-shadow(0 0 14px "+col+") brightness(1.35)"}],P,{fill:"forwards",easing:"ease-in"});
 A(el,[{transform:"translate(0,0)"},{transform:"translate(-1.5px,1px)",offset:.2},{transform:"translate(1.5px,1px)",offset:.4},{transform:"translate(-2px,2px)",offset:.6},{transform:"translate(2px,2px)",offset:.8},{transform:"translate(0,2px)"}],P);
 ST(function(){vp.getAnimations().forEach(function(x){x.cancel()});vp.style.filter="";dust(el,5);trail(el,0,260,col);[60,120,190].forEach(function(t){ST(function(){dust(el,2)},t)});
  A(el,[N0,{transform:"translateX("+dx+"px)",offset:.3},{transform:"translateX("+dx+"px)",offset:.82},N0],1000)},P);
 ST(function(){vp.src=VIMG.atk;A(vp,[{transform:"rotate(0)"},{transform:"rotate(-16deg)",offset:.5},{transform:"rotate(0)"}],300,{easing:"ease-in-out"});
  xCut(cx,cy,38);mk("ring","",{x:cx,y:cy},col,380);hitFoe(d*.5,"lunge",col,"✦");foeKnock(10);buzz(30)},P+330);
 ST(function(){vp.src=VIMG.atk2;A(vp,[{transform:"rotate(0)"},{transform:"rotate(14deg)",offset:.5},{transform:"rotate(0)"}],300,{easing:"ease-in-out"});
  xCut(cx,cy,-38);var gl=fxEl("hglow",cx,cy,"width:"+150*z+"px;height:"+110*z+"px");A(gl,[{opacity:0,transform:"scale(.6)"},{opacity:1,transform:"scale(1)",offset:.3},{opacity:0,transform:"scale(1.3)"}],520,{fill:"forwards"});ST(function(){gl.remove()},560);
  mk("ring","",{x:cx,y:cy},"#ffffff",420);ST(function(){mk("ring","",{x:cx,y:cy},col,520)},80);sparks(cx,cy,20,"#b99aff");
  A($("arena"),[{translate:"0 0"},{translate:"-6px 3px"},{translate:"6px -3px"},{translate:"-4px 2px"},{translate:"0 0"}],300);buzz([40,30,60]);
  hitFoe(d*.5,"dash",col,"✦");foeKnock(18);if(eHP>0){brk();mk("fxp","💢 ¡Defensa rota!",{x:to.x,y:Math.max(50,to.y-85)},col,1000)}},P+580);
 ST(function(){vp.src=VIMG.idle},P+920);
 ST(done,P+1050)}
var ITEMS={
 potion:{n:"Poción",d:"restaura el 35% de PV"},
 ultra:{n:"Ultra poción",d:"restaura el 80% de PV"},
 panacea:{n:"Panacea",d:"cura todos los estados alterados"},
 elixir:{n:"Elixir",d:"restaura todos los PV y recarga la barra amarilla"},
 antidote:{n:"Antídoto",d:"cura el veneno"},
 phoenix:{n:"Pluma de fénix",d:"revive a un aliado caído (30% de PV)"}
};
(function(){var em={potion:"🧪",ultra:"⚗️",panacea:"🌿",elixir:"🍷",antidote:"💧",phoenix:"🪶"};Object.keys(em).forEach(function(k){ITEMS[k].i=ic(k)||em[k]})})();
var DROPS=[["potion",.1],["antidote",.05],["panacea",.025],["ultra",.025],["elixir",.014],["phoenix",.01]]; /* 2026-11-29: un 65 % menos (antes se acumulaban 200-350 pociones) */
function itemDropTxt(k){var d=DROPS.filter(function(x){return x[0]===k})[0];if(!d)return"";function p(v){return String(Math.round(v*1000)/10).replace(".",",")+" %"}return '<div class="dim">🎲 Botín al ganar un combate: <b>'+p(d[1])+'</b> en enemigos normales y <b>'+p(d[1]*3)+'</b> en jefes.'+(k==="ultra"?" Si un jefe no suelta ningún objeto, te da una segura.":"")+' No cae en el AFK ni en las incursiones. Límite de botín: <b>'+ITLIM[k][0]+' al día</b> (hoy quedan '+itDropLeft(k)+').</div>'}
function mhp(id){return st(id).hp}
function alive(id){return (AH[id]||0)>0}
function allyEls(){return [].slice.call($("allies").children)}
function elOf(id){return allyEls().filter(function(x){return +x.dataset.id===id})[0]}
function turnTime(id){return 300/st(id).vel}
function eTime(){return 300/foeVel()}
function hdn(){return $("p-battle").hidden}
function initHP(){team().forEach(function(id){var m=mhp(id);if(AH[id]===undefined||AH[id]>m)AH[id]=m;if(YB[id]===undefined)YB[id]=.35;if(TGA[id]===undefined)TGA[id]=Math.random()*.35})}
function fitTeam(){initHP()}
var LD=[];
function dropFx(){
 if(hdn()||!LD.length)return;var f=$("foe"),n=LD.length,p=C(f),w=$("arena").clientWidth;
 LD.forEach(function(ic,i){ST(function(){var x=Math.min(Math.max(p.x+(i-(n-1)/2)*56,30),w-30);mk("drp",ic+" +1",{x:x,y:Math.max(70,p.y-30)},null,1600)},200+i*260)});
}
/* AVISO DISCRETO EN LA ARENA (2026-12-01, pedido del usuario): cartelito arriba, como el de «se oyen ruidos más atrás» de Orin (`.rum`), que sale unos 5 s y se va solo; si hay varios, salen uno detrás de otro. No sale con el combate oculto (AFK). */
var NOTEQ=[],noteBusy=false;
function arenaNote(txt,cls){if(hdn())return;NOTEQ.push([txt,cls]);if(!noteBusy)noteNext()}
function noteNext(){var n=NOTEQ.shift(),a=$("arena");if(!n||!a||hdn()){NOTEQ=[];noteBusy=false;return}noteBusy=true;var e=document.createElement("div");e.className="rum "+(n[1]||"");e.textContent=n[0];a.appendChild(e);setTimeout(function(){e.remove();noteNext()},5300)}
function itGot(k,r){S.items[k]=(S.items[k]||0)+1;r.push(k);var o=itDay();o.g[k]=(o.g[k]||0)+1;if(o.g[k]>=ITLIM[k][0]){log("Has llegado al límite diario de botín de "+ITEMS[k].n+" ("+ITLIM[k][0]+"). Se renueva a medianoche.");arenaNote("Límite diario de «"+ITEMS[k].n+"» alcanzado: no caerá más hasta medianoche.","lim")}}
function dropItems(first){
 var r=[],b=boss(),nm=[];LD=[];
 DROPS.forEach(function(d){if(Math.random()<d[1]*(b?3:1)&&itDropLeft(d[0])>0)itGot(d[0],r)});
 if(b&&!r.length&&itDropLeft("ultra")>0)itGot("ultra",r)
 r.forEach(function(k){nm.push(ITEMS[k].n);LD.push(ITEMS[k].i)});
 matDrops(foeOf(S.stage)).forEach(function(d){if((first&&d[0]==="piedra_mejora")||Math.random()<d[1]){S.mats[d[0]]=(S.mats[d[0]]||0)+1;nm.push(MAT[d[0]][1]+" "+MAT[d[0]][0]);LD.push(MAT[d[0]][1])}});
 pzDrops(b).forEach(function(id){S.bag.push(rollPiece(id,RLV[EQ[id][3]][0]));nm.push(EQ[id][2]+" "+EQ[id][0]);LD.push(EQ[id][2]);invKey=""});
 if(nm.length&&!S.unl.bag){S.unl.bag=1;S.tutBag=2;dirty=true;guide("bag")}
 return nm.join(", ");
}
function win(){if(vict)return;if(INC)return incWin();evt("win");fightClear();
 var rg=rew(),rc=0;S.gil+=rg;S.kills++;S.chW=(S.chW||0)+1;
 var nw=S.stage>S.best;
 if(val()){dirty=true;if(nw){log("¡Valerius derrotado! Recibes 3 cristales.");S.cry+=3;rc=3}else log("¡Valerius derrotado otra vez! Sin cristales: ya los recibiste.")}else if(boss()){if(nw){rc=2+Math.floor(S.stage/10);S.cry+=rc;log("¡Guardián derrotado! Recibes cristales.")}else log("¡Guardián derrotado otra vez! Sin cristales: ya los recibiste.")}
 S.best=Math.max(S.best,S.stage);qCount(1);petKill(1);
 var dr=dropItems(nw&&boss());dropFx();giveXp();
 var cpn=nw&&cpAt(S.stage),dur=cpn?4200:1800;
 vict=Date.now()+dur;vShow(rg,rc,dr,cpn,dur);if(sumPending())ST(sumCheck,dur+300);victT=ST(cpn&&!S.tutCp?function(){S.tutCp=1;S.unl.farm=1;dirty=true;cpTut(function(){guide("farm");guide("map");nextStage()})}:nextStage,dur);if(cpn)log("🚩 Punto de control: si caes, reaparecerás en la etapa "+(S.stage+1)+".");
}
function nextStage(){
 if(S.stage===29&&!S.cineB){orinCine(function(){S.cineB=1;dirty=true;nextStage()});return} /* primera vez: cinemática de Orin ANTES de saltar a la etapa 30 (la Bestia); `vict` sigue puesto, así que el combate está en pausa */
 vict=0;var free=canLoop(); /* «Repetir etapa» (2026-12-02, pedido del usuario): SOLO si repites la misma etapa (S.loop en etapa libre) todos se curan al máximo y los caídos reviven llenos; al PASAR a la siguiente etapa (también en las ya superadas) la vida se mantiene: +25 % y los caídos al 30 %. Antes: en cualquier etapa libre se curaba todo al pasar a la siguiente. */
 if(rtOn())S.stage=rtNext(S.stage);else if(!(S.loop&&free))S.stage++; /* trayecto: a la siguiente etapa elegida (tras la última, a la primera); con S.loop la vida se llena igual que en «Repetir etapa» */
 team().forEach(function(id){var m=mhp(id);if(free&&S.loop)AH[id]=m;else if((AH[id]||0)<=0)AH[id]=Math.ceil(m*.3);else AH[id]=Math.min(m,AH[id]+m*.25);delete PSN[id];delete STN[id]});
 spawn();render();frontWarn();
 var f=$("foe");if(f&&!$("p-battle").hidden)A(f,[{opacity:0,transform:"translateX(40px) scale(.9)"},{opacity:1,transform:"none"}],450);
}
/* Combate en curso guardado aparte (cada ~0,4 s y al cerrar): si recargas la página en un tramo sin superar, se recupera la vida de aliados y enemigo en vez de empezar de cero (antes era una forma de saltarse el punto de control). */
var FK="crystal-chronicles-fight",fsT=0;
function fightClear(){try{localStorage.removeItem(FK)}catch(e){}}
function fightSave(force){if(clNoSave){fightClear();return}
 var n=Date.now();if(!force&&n-fsT<400)return;fsT=n;
 try{if(INC||vict||lose||S.stage<=cp()||!team().length){localStorage.removeItem(FK);return}
  localStorage.setItem(FK,JSON.stringify({st:S.stage,tm:team().join(","),ah:AH,yb:YB,ps:PSN,sn:STN,eh:eHP,bt:BF,fb:FB,fp:FP,pv:PROV,bk:BRK,rv:REVU?1:0}))}catch(e){}
}
function fightRestore(){
 try{var r=localStorage.getItem(FK);if(!r)return;var d=JSON.parse(r);
  if(!d||d.st!==S.stage||S.stage<=cp()||d.tm!==team().join(","))return;
  var ids=team();if(!ids.some(function(i){return (d.ah[i]||0)>0}))return;
  ids.forEach(function(i){AH[i]=Math.max(0,Math.min(mhp(i),+d.ah[i]||0));if(d.yb&&d.yb[i]!==undefined)YB[i]=Math.min(ybMax(i),+d.yb[i]||0);if(d.ps&&d.ps[i])PSN[i]=true;if(d.sn&&d.sn[i]>0)STN[i]=Math.min(9,+d.sn[i]||0)});
  eHP=Math.max(1,Math.min(eMax(),+d.eh||eMax()));FB=(d.fb||[]).filter(function(b){return b&&b.t>0&&b.d>0}).slice(0,4).map(function(b){return{t:Math.min(3,+b.t),d:+b.d}});FP=Math.max(0,Math.min(5,+d.fp||0));PROV=Math.max(0,Math.min(PRT,+d.pv||0));BRK=Math.max(0,Math.min(BRT,+d.bk||0));REVU=!!d.rv;BF={};if(d.bt)ids.forEach(function(i){BF[i]=Math.max(0,Math.min(BUFT+1,+d.bt[i]||0))});
 }catch(e){}
}
/* DERROTA (2026-11-30): al caer los tres, el combate se queda quieto `LOSE_MS` con el cartel (`defShow`) y los personajes arrodillados; la etapa nueva se fija en el acto (así recargar no sirve para esquivar la caída) pero la curación y el nuevo enemigo llegan al acabar el cartel. */
var lose=0,loseT=0,LOSE_MS=3200;
function defShow(bk,st,ms){
 if($("p-battle").hidden)return;vHide();
 var d=document.createElement("div");d.id="vict";d.className="vict lose";
 d.innerHTML='<div class="vt">DERROTA</div><div class="vs">Tu equipo ha caído…</div><div class="vr">'+(bk?'🚩 Vuelves al último punto de control<br>Reapareces en la etapa '+st:'Retrocedes a la etapa '+st+' para recuperarte')+'</div>';
 d.style.animationDuration=ms+"ms";$("arena").appendChild(d);syncAnim()
}
/* ===== INCURSIONES (2026-11-30, orden del usuario; detalle en docs/equipo.md «INCURSIONES») =====
 Varios combates seguidos (4 enemigos + jefe) en una «guarida». El combate normal sigue siendo el mismo, pero el enemigo sale de `INC.f` (`curFoe()`) y no de la etapa: `win()`/`wipe()` se desvían a `incWin()`/`incWipe()`. Enemigos de NIVEL FIJO (no se adaptan al jugador: si ya eres muy fuerte, los destrozas). 3 dificultades (`DIFS`): Normal (para pasarla con el combate automático, sin objetos ni magias), Difícil (hay que usar alguna poción) y Pesadilla (exige usar bien todo). Las piedras de mejora se dan al ganar CADA combate (si cierras el juego o caes, te quedas con lo ganado). 2 entradas al día en total (`INC_DAY`), con anti-trampa del reloj (`incDay`). */
var INC_DAY=2,
 DIFS=[{n:"Normal",dl:0,hp:.85,atk:.8,heal:.6,m:1,fang:.15},{n:"Difícil",dl:3,hp:1.15,atk:1.05,heal:.4,m:1.5,fang:.2},{n:"Pesadilla",dl:7,hp:1.6,atk:1.4,heal:.25,m:2,fang:.25}],
 INCS=[{id:"lobo",n:"Cubil de Nika",ic:"🐺",d:"Los lobos de la vieja selva guardan su cubil. Al fondo te espera su líder, el Lobo alfa.",req:10,zone:0,
  seq:[{st:4,lv:7},{st:4,lv:8},{st:4,lv:9},{st:4,lv:10},{st:10}],rs:[2,3,3,4,6],rg:[30,35,40,50,200],fang:"colmillo_alfa"}];
function incDay(){var n=new Date(Math.max(Date.now(),S.inc.mx||0));return n.getFullYear()+"-"+(n.getMonth()+1)+"-"+n.getDate()}
function incLeft(){var o=S.inc;if(o.d!==incDay()){o.d=incDay();o.n=0}return Math.max(0,INC_DAY-o.n)}
function incFoes(c,d){var D=DIFS[d];return c.seq.map(function(q){var f=Object.assign({},foeOf(q.st));f.lv=Math.min(FLVMAX,(q.lv||f.lv)+D.dl);f.xh=D.hp;f.xa=D.atk;return f})}
function incStart(id,d){
 var c=INCS.filter(function(x){return x.id===id})[0];if(!c||INC||S.best<c.req||!team().length)return;
 if(d>(S.inc.u[id]||0)){log("Todavía no has desbloqueado esa dificultad.");return}
 if(!incLeft()){log("Hoy ya no te quedan entradas. Se renuevan a medianoche.");return}
 S.inc.n++;S.inc.mx=Math.max(S.inc.mx||0,Date.now());if(S.tutIncB===1)S.tutIncB=2;
 INC={id:id,c:c,dif:d,i:0,foes:incFoes(c,d),st:0,g:0,fang:0,zone:c.zone};INC.f=INC.foes[0];
 team().forEach(function(i){AH[i]=mhp(i);delete PSN[i];delete STN[i];delete CQ[i]});BF={};HT={};SHL={};FOT={};ICE=0;
 dirty=true;save();goPanel("battle");spawn();log("Entras en «"+c.n+"» ("+DIFS[d].n+"). Combate 1 de "+INC.foes.length+".");render()}
function incBanner(t,sub,rows,cls,ms){
 if($("p-battle").hidden)return;vHide();
 var d=document.createElement("div");d.id="vict";d.className="vict"+(cls?" "+cls:"");
 d.innerHTML='<div class="vt">'+t+'</div><div class="vs">'+sub+'</div>'+rows.map(function(r){return '<div class="vr" style="font-size:15px">'+r+'</div>'}).join("");
 d.style.animationDuration=ms+"ms";$("arena").appendChild(d);syncAnim()}
function incWin(){
 var I=INC,D=DIFS[I.dif],last=I.i>=I.foes.length-1,n=Math.round(I.c.rs[I.i]*D.m),g=Math.round(I.c.rg[I.i]*D.m),rows;
 evt("win");fightClear();
 S.mats.piedra_mejora=(S.mats.piedra_mejora||0)+n;S.gil+=g;I.st+=n;I.g+=g;rows=["+"+n+" 🌠 piedras de mejora · +"+fmt(g)+" oro"];
 if(last){if(Math.random()<D.fang){S.mats[I.c.fang]=(S.mats[I.c.fang]||0)+1;I.fang++;rows.push("¡Botín raro: "+MAT[I.c.fang][1]+" "+MAT[I.c.fang][0]+"!")}
  S.inc.u[I.id]=Math.max(S.inc.u[I.id]||0,Math.min(DIFS.length-1,I.dif+1));S.inc.done=S.inc.done||{};S.inc.done[I.id]=1;S.kills++}
 var ms=last?3600:1700;vict=Date.now()+ms;dirty=true;
 incBanner(last?"¡INCURSIÓN SUPERADA!":"¡COMBATE SUPERADO!","Combate "+(I.i+1)+" de "+I.foes.length,rows,"",ms);
 if(sumPending())ST(sumCheck,ms+300);
 victT=ST(last?function(){incEnd(true)}:incNext,ms)}
function incNext(){
 var I=INC;if(!I)return;vict=0;I.i++;I.f=I.foes[I.i];
 team().forEach(function(id){var m=mhp(id);if((AH[id]||0)>0)AH[id]=Math.min(m,AH[id]+m*DIFS[I.dif].heal);delete PSN[id];delete STN[id]});
 spawn();render();log("Combate "+(I.i+1)+" de "+I.foes.length+".");
 var f=$("foe");if(f&&!$("p-battle").hidden)A(f,[{opacity:0,transform:"translateX(40px) scale(.9)"},{opacity:1,transform:"none"}],450)}
function incWipe(){
 var I=INC;evt("wipe");fightClear();lose=1;log("Tu equipo cayó en la incursión.");
 incBanner("DERROTA","Tu equipo ha caído…",[I.st?"Te quedas con lo ganado: "+I.st+" 🌠":"No has conseguido nada esta vez."],"lose",LOSE_MS);
 var fo=$("foe");if(fo)fo.style.visibility="hidden";
 loseT=ST(function(){lose=0;vHide();incEnd(false)},LOSE_MS)}
function incEnd(won,quit){
 var I=INC;if(!I)return;INC=null;vict=0;
 team().forEach(function(id){AH[id]=mhp(id);delete PSN[id];delete STN[id];delete CQ[id]});BF={};HT={};SHL={};FOT={};ICE=0;
 dirty=true;save();spawn();render();
 popup('<h2>'+(won?"🏆 ¡Incursión superada!":quit?"🚪 Has abandonado la incursión":"💀 Incursión terminada")+'</h2><p><b>'+I.c.n+'</b> · '+DIFS[I.dif].n+'</p><ul><li>🌠 Piedras de mejora: <b>'+I.st+'</b></li><li>💰 Oro: <b>'+fmt(I.g)+'</b></li>'+(I.fang?'<li>'+MAT[I.c.fang][1]+' '+MAT[I.c.fang][0]+': <b>'+I.fang+'</b></li>':'')+'</ul>'+(won&&I.dif<DIFS.length-1&&(S.inc.u[I.id]||0)===I.dif+1?'<p class="dim">¡Has desbloqueado la dificultad <b>'+DIFS[I.dif+1].n+'</b>!</p>':'')+'<p class="dim">Entradas que te quedan hoy: '+incLeft()+' de '+INC_DAY+'.</p>')}
function incShow(){if(!S.tutIncB&&!(S.inc.n>0))S.tutIncB=1;dirty=true;popup('<h2>🏰 ¡Nuevas incursiones!</h2><p>Has derrotado al <b>Lobo alfa</b> y se abre el <b>Cubil de Nika</b>, tu primera incursión.</p><ul><li>Son <b>5 combates seguidos</b> (4 enemigos y un jefe).</li><li>Solo <b>2 entradas al día</b>, se renuevan a medianoche.</li><li>Dan <b>🌠 piedras de mejora</b>. Si caes, te quedas con lo ganado.</li><li>La <b>velocidad x2</b> no se puede usar la primera vez: se abre cuando superas la incursión entera.</li><li>Entre combates recuperas poca vida y <b>los caídos no reviven</b>.</li></ul><p class="dim">Al cerrar esta ventana te señalo el botón <b>Normal</b>: púlsalo para hacer tu primera incursión.</p>')}
var incKey="";
function renderInc(){
 var inb=$("tinca"),mp=$("map");if(inb)inb.hidden=!INC;if(mp)mp.style.display=INC?"none":"";
 if(INC){powKey="";$("stage").textContent="🏰 "+INC.c.n+" · "+DIFS[INC.dif].n+" · Combate "+(INC.i+1)+" de "+INC.foes.length+" · 🌠 "+INC.st;$("tprev").disabled=$("tnext").disabled=true}
 var t=$("tinc");if(t){t.hidden=S.best<10;t.classList.toggle("lk",false);t.classList.toggle("glow",S.tutIncB===1)}
 if(S.best>=10&&!S.tutInc){S.tutInc=1;dirty=true;guide("inc")}
 var pn=$("p-inc");if(!pn||pn.hidden)return;
 var key=JSON.stringify([S.best,S.inc,S.mats.piedra_mejora||0,!!INC,S.tutIncB,Math.floor(Date.now()/60000)]);if(key===incKey)return;incKey=key;
 var h='<h2>🏰 Incursiones</h2><div class="dim">Entradas de hoy: <b style="color:var(--gold)">'+incLeft()+' / '+INC_DAY+'</b> · se renuevan a medianoche · 🌠 Piedras: <b>'+(S.mats.piedra_mejora||0)+'</b></div>';
 INCS.forEach(function(c){
  h+='<div class="up"><div><div style="color:var(--gold)">'+c.ic+' '+c.n+'</div><div class="dim">'+c.d+' 5 combates seguidos.</div></div><div class="sumrow">'+DIFS.map(function(D,d){
   var ok=d<=(S.inc.u[c.id]||0),n=c.rs.reduce(function(a,b){return a+Math.round(b*D.m)},0);
   return '<button class="btn'+(d===0&&S.tutIncB===1?" gd":"")+'" data-inc="'+c.id+'" data-d="'+d+'"'+(ok&&!INC&&incLeft()?"":" disabled")+'>'+(ok?"":"🔒 ")+D.n+' · 🌠 '+n+'</button>'}).join("")+'</div></div>'});
 h+='<div class="dim" style="margin-top:8px">Normal: se pasa con el combate automático. Difícil: usa alguna poción. Pesadilla: exige usar bien objetos, habilidades y magias. Cada dificultad se abre al superar la anterior. Entre combates recuperas poca vida y los caídos no reviven.</div>';
 pn.innerHTML=h}
function wipe(){if(lose)return;if(INC)return incWipe();evt("wipe");if(sumPending()){sumAsked=false;ST(sumCheck,LOSE_MS+300)}fightClear();var bk=S.stage>cp();S.stage=bk?cp()+1:Math.max(1,S.stage-1);
 lose=1;log(bk?"Tu equipo cayó. Vuelves al punto de control: etapa "+S.stage+".":"Tu equipo cayó. Retrocedes una etapa para recuperarte.");defShow(bk,S.stage,LOSE_MS);var fo=$("foe");if(fo)fo.style.visibility="hidden"; /* sin enemigo mientras sale el cartel: su nombre ya sería el de la etapa nueva; spawn() lo vuelve a mostrar */
 loseT=ST(function(){lose=0;vHide();team().forEach(function(id){AH[id]=mhp(id);delete PSN[id];delete STN[id];delete CQ[id]});spawn();render()},LOSE_MS)}
var SLOW=.02; /* barras con el menú de órdenes abierto (antes .08: con las barras sin pausa se hacía corto; 2026-12-01) */
function tick(dt){if(vict||lose||tutPause||TCW)return;if(!team().length)return;step((cmdFor!==null?dt*SLOW:dt)*BSPD)}
function step(dt){
 var ids=team();if(!ids.length)return;
 initHP();
 ids.forEach(function(id){if(alive(id)){YB[id]=Math.min(ybMax(id),(YB[id]||0)+dt/(CMDT[id]||24)*(HT[id]>0?HASTE:1));if(HT[id]>0)HT[id]=Math.max(0,HT[id]-dt)}});
 ids.forEach(function(id){if(SHL[id]>0)SHL[id]=Math.max(0,SHL[id]-dt)});if(ICE>0)ICE=Math.max(0,ICE-dt);
 /* BARRAS SIN PAUSA (2026-12-01, opción elegida por el usuario): las barras de turno siguen llenándose mientras otro actúa; solo no sube la de quien está actuando (ACTOR: id del aliado o "e" = enemigo). Antes se paraban todas durante cada animación. */
 var bi=null,bv=.9999;
 ids.forEach(function(id){if(!alive(id)||(busy&&ACTOR===id))return;TGA[id]=(TGA[id]||0)+dt/turnTime(id);if(TGA[id]>bv){bv=TGA[id];bi=id}});
 if(!(busy&&ACTOR==="e"))TGE+=dt/eTime()*(ICE>0?ICEM:1);
 if(busy)return;
 if(TGE>bv){enemyTurn();return}
 if(bi!==null)allyTurn(bi);
}
function applyFoeSkill(k,base){
 var fo=$("foe"),p=!hdn()&&fo?C(fo):null;
 if(k==="bleed"){if(FB.length>=4)FB.shift();FB.push({t:3,d:base*.5});if(p)mk("fxp","🩸 Sangrado",{x:p.x,y:p.y-70},"#ff5470",1000)}
 else if(k==="venom"){FP=5;if(p)mk("fxp","☠ Veneno",{x:p.x,y:p.y-70},"#7be08a",1000)}
}
function foeDots(){
 var fo=$("foe"),p=!hdn()&&fo?C(fo):null,f=curFoe(),tot=0,v=0;
 FB.forEach(function(b){tot+=b.d;b.t--});FB=FB.filter(function(b){return b.t>0});
 var pt=1+petBonus().t;tot*=pt;
 if(FP>0){v=eMax()*.03*((f.b||f.v)?.5:1)*pt;FP--}
 if(tot>0){eHP-=tot;if(p)mk("dmg","🩸 -"+fmt(tot),{x:p.x-10,y:p.y-30},"#ff5470",900)}
 if(v>0){eHP-=v;if(p)mk("dmg","☠ -"+fmt(v),{x:p.x+16,y:p.y-52},"#7be08a",900)}
 if((tot>0||v>0)&&p){A(fo,[{filter:"none"},{filter:"brightness(1.6)"},{filter:"none"}],300)}
 if(eHP<=0&&!vict){win();return true}
 return false;
}
function dealFoe(d){eHP-=d;if(eHP<=0&&!vict)win()}
function hitFoe(d,kind,col,par,main){
 var w=CR.win,crit=false;
 if(main&&w&&!w.used){if(w.tapped){crit=true;w.used=true;d*=w.m}else CR.last={w:w,d:d}}
 eHP-=d;impact(kind,col,par,d);if(crit)showCrit(d);
 if(eHP<=0&&!vict)win();render();
}
function dealAlly(id,d,hid){
 if(!alive(id))return;if(SHL[id]>0)d=d*SHM;if(id===25&&PVA)d*=PRRED;AH[id]=Math.max(0,AH[id]-d);
 var el=elOf(id);
 if(!hid&&el){hurtAlly(el);var p=C(el);mk("dmg r","-"+fmt(d),{x:p.x,y:p.y-40},null,800)}
 if(AH[id]<=0){if(id===25){PROV=0;PVA=false}delete CQ[id];delete PSN[id];delete STN[id];log(CH[id][0]+" ha caído.");if(!team().some(alive))wipe()}
 render();
}
function healNow(id,h){var b=AH[id]||0;AH[id]=Math.min(mhp(id),b+h);return AH[id]-b}
function anyHurt(){return team().some(function(i){return alive(i)&&AH[i]<mhp(i)*.97})}
function poisoners(){var f=curFoe();return !f.v&&((!f.b&&(f.k===1||f.k===4||f.k===7||f.k===8))||(f.b&&(f.k===2||f.k===4)))}
/* TUTORIAL DE ESTADOS NEGATIVOS: la primera vez que envenenan a alguien el combate se pausa (tutPause) hasta cerrar la ventana. */
var tutPause=false;
/* TUTORIAL DE LA CARTA DEL PERSONAJE (2026-11-30, idea del usuario): al empezar, una carta GRANDE de ejemplo y un paso por barra (vida, turno, amarilla, experiencia) con la barra resaltada. `force` = repetirlo desde la pestaña Tutoriales. */
var CARDT=[
 {s:"",t:"Tu carta de personaje",d:"Esta es la carta de <b>tu protagonista</b>. En combate verás una así por cada personaje de tu equipo: te dice cómo está y desde ella le das órdenes. Te enseño qué es cada cosa."},
 {s:".pbar,.pt",t:"❤️ Vida (barra verde)",d:"Es la vida del personaje. Cuando llega a <b>0</b>, el personaje <b>cae</b>. Si caen los tres, pierdes el combate."},
 {s:".tbar",t:"⏱️ Turno (barra azul fina)",d:"Se llena sola. Cuando se llena, el personaje <b>actúa</b>: ataca al enemigo."},
 {s:".ybar",t:"⚡ Barra amarilla",d:"También se llena sola, más despacio. Es la energía para lo especial: con <b>media barra</b> (la rayita del medio) puedes usar un <b>objeto</b>, como una poción, y con la <b>barra entera</b>, tu <b>habilidad</b>."},
 {s:".xbar",t:"⭐ Experiencia (barra morada)",d:"Se llena con cada victoria. El número dice cuánta lleva y cuánta necesita. Al completarse, el personaje <b>sube de nivel</b> (Nv) y se hace más fuerte."},
 {s:"",t:"👆 Cómo dar órdenes",d:"Toca la carta en combate y elige qué hacer: <b>habilidades</b>, <b>objeto</b>… Mientras eliges, el tiempo va <b>muy lento</b> para que no te agobies. La orden se hace sola en cuanto la barra esté lista."}];
function cardTut(force){
 if(!force&&(S.tutCard||!S.tutCrit||!S.own[26]||!S.hero))return; /* 2026-12-04: va DESPUÉS del tutorial del crítico (antes iba primero y al cerrarlo el aro del crítico salía ya pequeño y se fallaba) */
 if(document.querySelector(".ovl")){ST0(function(){cardTut(force)},1500);return}
 if(!force){S.tutCard=1;dirty=true;save()}
 tutPause=true;var o=document.createElement("div"),n=0;o.className="ovl";
 function paint(){var st=CARDT[n],last=n===CARDT.length-1;
  o.innerHTML='<div class="win long"><h2>'+st.t+'</h2><div class="tcw">'+pcardH(26)+'</div><p>'+st.d+'</p><div class="sumrow" style="justify-content:center"><button class="btn" data-a="n">'+(last?"¡Entendido!":"Siguiente ("+(n+1)+"/"+CARDT.length+")")+'</button>'+(last?"":'<button class="btn" data-a="x">Saltar</button>')+'</div></div>';
  var c=o.querySelector(".pc");c.classList.remove("rdy");
  var set=function(q,f){var e=c.querySelector(q);if(e)f(e)};
  set(".plv",function(e){e.textContent="Nv 3"});set(".php",function(e){e.style.width="78%"});set(".pt",function(e){e.textContent="PV 368 / 470"});set(".ybar i",function(e){e.style.width="70%"});set(".tbar i",function(e){e.style.width="55%"});set(".xbar i",function(e){e.style.width="45%"});set(".pxt",function(e){e.textContent="EXP 540 / 1.2K"});set(".pst",function(e){e.textContent="Toca para preparar"});
  if(st.s)st.s.split(",").forEach(function(q){set(q,function(e){e.classList.add("tuth")})})}
 o.addEventListener("click",function(e){var b=e.target.closest("button");if(!b)return;if(b.dataset.a==="n"&&n<CARDT.length-1){n++;paint()}else{o.remove();tutPause=false}});
 paint();document.body.appendChild(o)}
function psnTut(){
 if(document.querySelector(".ovl")){ST(psnTut,1500);return}
 tutPause=true;var o=document.createElement("div");o.className="ovl";
 o.innerHTML='<div class="win long"><h2>☠ ¡Te han envenenado!</h2><p>El veneno es un <b>estado negativo</b>: un efecto malo que los enemigos te ponen y que se queda en el personaje.</p><h3>Qué hace el veneno</h3><ul><li>El personaje envenenado pierde un poco de vida <b>en cada turno</b> (se ve el símbolo ☠ sobre su cabeza).</li><li>El veneno <b>no lo mata</b>: lo deja en 1 de vida como mucho. Pero lo debilita mucho para el siguiente golpe.</li><li>Se quita solo al pasar a la siguiente etapa.</li></ul><h3>Cómo quitarlo</h3><ul><li>Usa un <b>🌿 Antídoto</b>: cura el veneno.</li><li>La <b>Panacea</b> cura todos los estados negativos a la vez.</li></ul><p class="dim">Toca la carta del personaje envenenado → <b>Objeto</b> → elige el Antídoto y a quién se lo das. Los antídotos se encuentran de vez en cuando como botín y se compran más adelante.</p><p><button class="btn">¡Entendido!</button></p></div>';
 o.addEventListener("click",function(e){if(e.target.closest("button")){o.remove();tutPause=false}});document.body.appendChild(o)}
function maybePoison(id){if(alive(id)&&!PSN[id]&&poisoners()&&Math.random()<.4){PSN[id]=true;if(!S.tutPsn){S.tutPsn=1;dirty=true;ST(psnTut,1100)}var el=elOf(id);if(el&&!hdn()){var p=C(el);mk("fxp","☠ Veneno",{x:p.x,y:p.y-60},"#c070ff",1000)}log(CH[id][0]+" ha sido envenenado.")}}
function allyTurn(id){
 TGA[id]=0;busy=true;ACTOR=id;var g=gen,sk=skl(id);
 function done(){if(g===gen){busy=false;if(BF[id]>0)BF[id]--;if(FOT[id]>0)FOT[id]--}}
 if(PSN[id]){var pd=Math.max(1,Math.floor(mhp(id)*.07)),pe=elOf(id);AH[id]=Math.max(1,AH[id]-pd);if(pe&&!hdn()){var pp=C(pe);mk("dmg r","☠ -"+fmt(pd),{x:pp.x,y:pp.y-40},"#c070ff",800);A(pe,[{filter:"none"},{filter:"hue-rotate(80deg) brightness(1.3)"},{filter:"none"}],500)}}
 if(STN[id]>0){STN[id]--;var se=elOf(id); /* ATURDIDO: pierde su turno (se gasta 1 de sus turnos de aturdimiento); sus barras siguen cargando y se conservan */
  if(se&&!hdn()){var sp=C(se);mk("fxp","💫 Aturdido",{x:sp.x,y:sp.y-70},"#ffe27a",900);A(se,[{translate:"0 0"},{translate:"-4px 0"},{translate:"4px 0"},{translate:"-3px 0"},{translate:"0 0"}],420)}
  ST(function(){if(g===gen)busy=false;render()},420);return}
 if(S.auto&&!S.tutAuto&&!autoOk()&&sk&&(YB[id]||0)>=1&&!document.querySelector(".ovl")){S.tutAuto=1;dirty=true;autoLockPop()} /* aviso una sola vez a quien jugaba en automático */
 var q=CQ[id],act="atk",pk="";
 if(q&&qReady(id,q)){delete CQ[id];act=q.t;pk=q.s||""}
 else if(S.auto&&autoOk()&&(YB[id]||0)>=IBAR){var ap=auPick(id);if(ap!==null&&(YB[id]||0)>=skCost(id,ap)){act="skill";pk=ap}} /* modo automático (Inteligente o Mis prioridades) */
 if(act==="item"){useItem(id,q,done);return}
 if(act==="magic"&&q&&magics(id).indexOf(q.m)<0)act="atk";
 if(act==="magic"){YB[id]=Math.max(0,(YB[id]||0)-mgBar(q.m));castMagic(id,q.m,done,q.tg);return}
 if(act==="skill"&&sk){if(id===HID&&HTUT&&HMODE==="s")HUSED=1;YB[id]=Math.max(0,(YB[id]||0)-skCost(id,pk));if(id===24)pk=vKey(pk);if(id===25)pk=lKey(pk);if(pk==="rev"&&revCan(id))revive(id,done);else if(pk==="rev"){YB[id]=(YB[id]||0)+skCost(id,pk);basicAttack(id,done)}else if(pk==="prov"&&provOk(id))provoke(id,done);else if(pk==="cross"&&crossOk(id))crossCut(id,done);else useSkill(id,done,pk);return}
 basicAttack(id,done);
}
function actFx(el,ms){el.classList.add("act");ST(function(){el.classList.remove("act")},ms)}
function lyraSolo(){return !team().some(function(i){return i!==25&&alive(i)})}
/* SOMBRAS (Kuro; 2026-12-01): daño ×SHDM que IGNORA la defensa del enemigo (ARREGLO 2026-12-02: antes se llamaba SHM, igual que el Escudo de luz (SHM=.7, más abajo), y como esa línea se ejecuta después, Sombras hacía ×0,7 en vez de ×1,8; se descubrió al comprobar el juego con el simulador). Animación solo con código: Kuro se esfuma en humo oscuro, un rastro de sombra cruza hasta el enemigo, dos tajos cruzados y Kuro reaparece en su sitio. */
var SHDM=1.8;
function shadowGo(el,from,to,dmg,col,done){
 actFx(el,1400);dust(el,8);skAura(from.x,from.y,150,190,"#6a4ad0",600,.8);skDrops(from.x,from.y+30,col,10,"ember",1.2);buzz(15);
 el.style.transition="opacity .2s";el.style.opacity="0";
 var ang=Math.atan2(to.y-from.y,to.x-from.x)*180/Math.PI,len=Math.hypot(to.x-from.x,to.y-from.y);
 ST(function(){if(!el.isConnected)return;skGash(from.x,from.y,ang,len,col,0,10);skGash(from.x,from.y+8,ang,len*.9,"#ffffff",40,3);dust(el,4)},200);
 ST(function(){skAura(to.x,to.y,190,150,"#7a5af0",620,.85);skRing(to.x,to.y+34,2,col,600);skDrops(to.x,to.y,col,10,"ember",1.2)},430);
 ST(function(){skGash(to.x,to.y,-35,150,col,0,8);skGash(to.x,to.y,35,150,"#ffffff",60,5);sparks(to.x,to.y,10,col);hitFoe(dmg,"dash",col,"🌑",true);foeKnock(14);buzz(30)},560);
 ST(function(){if(!el.isConnected)return;el.style.opacity="";skRing(from.x,from.y+34,1.6,col,500);dust(el,6)},900);
 ST(function(){el.style.transition=""},1200);
 ST(done,1250)}
function basicAttack(id,done,skk){
 var el=elOf(id),foe=$("foe"),s=st(id),raw=s.atk*3*bm(id),base=raw*(1-foeRed(id));curAtk=id;
 /* LYRA SOLA (2026-11-30): si es la única viva del equipo su turno de ataque básico NO cura, para que el combate no se atasque (ella no hace daño). Sí puede usar objetos (p. ej. Pluma de fénix para revivir) y magias; el automático no gasta su barra en la Bendición. */
 var solo=id===25&&lyraSolo();
 if(solo){if(el&&!hdn()){var sf=C(el);mk("skill","Sin fuerzas",{x:Math.max(70,sf.x),y:sf.y-85},"#9aa7ff",1400)}done();return}
 if(id===25&&!anyHurt()){TGA[id]=.55;if(el&&!hdn()){var lp=C(el);mk("skill","Todos sanos",{x:Math.max(70,lp.x),y:lp.y-85},"#7be0a0",1400)}done();return}
 if(hdn()||!el){if(id===25){team().forEach(function(i){if(alive(i))healNow(i,lyHeal())})}else{dealFoe(skk&&skk.k==="shadow"?raw*SHDM:base);if(skk&&skk.k!=="shadow")applyFoeSkill(skk.k,raw)}done();return}
 var ani=ANI[id]||["lunge","#cfd6e0"],kind=ani[0],col=ani[1],par=ani[2]||"✦";if(skk){col=skk.col;par=skk.par}var from=C(el),to=C(foe),dx=Math.max(60,to.x-from.x-70-reach()),vp=el.querySelector(".vp");
 if(id===25){actFx(el,2350);lyraHeal(el,vp,from,allyEls(),done);return}
 var pre=(id===24||(id===26&&!skk))&&critRoll(id)?430:0;
 if(id===26){
  if(skk&&skk.k==="shadow"){shadowGo(el,from,to,raw*SHDM,skk.col,done);return}
  if(skk){
   var P=620,sk2=skk.k==="bleed"?"skb":"skv",hue=skk.k==="bleed"?"hue-rotate(135deg) saturate(1.6)":"hue-rotate(-95deg) saturate(1.5)";
   actFx(el,1300+P);el.classList.add("sk-"+skk.k);ST(function(){el.classList.remove("sk-"+skk.k)},1300+P);
   leonRun(el,vp,dx,function(){hitFoe(base*.55,sk2,col,"1",true)},function(){hitFoe(base*.45,sk2,col,"2");ST(function(){applyFoeSkill(skk.k,raw)},100)},{pre:P,col:col,hue:hue,k:skk.k});
   ST(done,1330+P);return;
  }
  var run=function(pre){
   actFx(el,1300+pre);if(pre)critArm(pre+620);
   ST(function(){
    leonRun(el,vp,dx,function(){hitFoe(base*.55,"lunge",col,par,true);mk("arc","",{x:to.x-30,y:to.y-5},col,500)},function(){hitFoe(base*.45,"dash",col,par)});
   },pre);
   ST(done,1330+pre)};
  if(pre&&!S.tutCrit){tutCritStart(function(){CR.win={t:0,tapped:true,used:false,m:critMult()};run(0)});return} /* tutorial: el ataque espera al toque y es crítico seguro */
  run(pre);return;
 }
 if(id===24){
  actFx(el,760+pre);if(pre)critArm(pre+330);
  ST(function(){
   vp.src=VIMG.atk;ST(function(){vp.src=VIMG.atk2},180);ST(function(){vp.src=VIMG.idle},560);
   A(vp,[{transform:"rotate(0)"},{transform:"rotate(-14deg)",offset:.3},{transform:"rotate(12deg)",offset:.55},{transform:"rotate(0)"}],520,{easing:"ease-in-out"});
   ST(function(){mk("arc","",{x:(from.x+to.x)/2+30,y:to.y-5},col,550)},200);
   valSlash(el,vp);dust(el,5);trail(el,0,200);[55,110,160].forEach(function(t){ST(function(){dust(el,2)},t)});ST(function(){dust(el,6)},195);ST(function(){dust(el,4)},560);ST(function(){dust(el,5)},725);
   var N0={transform:"none"};A(el,[N0,{transform:"translateX("+dx+"px)",offset:.27},{transform:"translateX("+dx+"px)",offset:.78},N0],720);
   ST(function(){hitFoe(base*.55,"lunge",col,par,true)},330);
   ST(function(){hitFoe(base*.45,"dash",col,par)},480);
  },pre);
  ST(done,760+pre);return;
 }
  actFx(el,700);
 A(el,KF(kind,dx),kind==="dash"?350:kind==="jump"?650:500);
 mk("skill","Ataque",{x:from.x,y:from.y-56},col,800);
 ST(function(){hitFoe(base,kind,col,par)},230);
 ST(done,700);
}
function useSkill(id,done,pk){
 if(id===26){var hk=HSK[kKey(pk)];if(hk)basicAttack(26,done,hk);else done();return}
 if(hdn()){if(id===24)dealFoe(st(24).atk*ULTM*bm(24)*(1-foeRed(24)));if(id===25)bless();done();return}
 var el=elOf(id);
 if(id===24){ult(done);return}
 if(id===25&&el){lyraBuff(el,el.querySelector(".vp"),C(el),allyEls(),done);return}
 done();
}
function pickTarget(k){
 var ids=team();
 if(k==="phoenix"){ids=ids.filter(function(i){return !alive(i)});return ids.length?ids[0]:null}
 ids=ids.filter(alive);if(!ids.length)return null;
 if(k==="antidote"||k==="panacea"){var p=ids.filter(function(i){return PSN[i]||(k==="panacea"&&STN[i]>0)});if(p.length)return p[0]}
 ids.sort(function(a,b){return AH[a]/mhp(a)-AH[b]/mhp(b)});return ids[0];
}
function validT(k,t){return k==="phoenix"?(S.own[t]&&!alive(t)):(S.own[t]&&alive(t))}
function applyItem(k,t){
 var m=mhp(t),b=AH[t]||0;
 if(k==="potion")AH[t]=Math.min(m,b+m*.35);
 else if(k==="ultra")AH[t]=Math.min(m,b+m*.8);
 else if(k==="elixir"){AH[t]=m;YB[t]=ybMax(t)}
 else if(k==="antidote"||k==="panacea"){delete PSN[t];if(k==="panacea")delete STN[t]}
 else if(k==="phoenix"){AH[t]=Math.ceil(m*.3);TGA[t]=0}
 return AH[t]-b;
}
function useItem(id,q,done){
 var k=q.i,t=q.tg;
 if(!(S.items[k]>0)){basicAttack(id,done);return}
 if(!validT(k,t))t=pickTarget(k);
 if(t===null||t===undefined){log("No hay objetivo válido para "+ITEMS[k].n+".");basicAttack(id,done);return}
 S.items[k]--;YB[id]=Math.max(0,(YB[id]||0)-IBAR);
 var gain=applyItem(k,t),el=elOf(id),tel=elOf(t);
 log(CH[id][0]+" usa "+ITEMS[k].n+" en "+CH[t][0]+".");
 if(hdn()||!el||!tel){done();return}
 var from=C(el),tp=C(tel),col=k==="phoenix"?"#ff9a4a":k==="antidote"||k==="panacea"?"#c070ff":"#7be0a0";
 mk("skill",ITEMS[k].n,{x:Math.max(70,from.x),y:from.y-70},"#ffe08a",1100);
 /* gesto con el mismo dibujo de las magias (más corto) y el objeto vuela hasta el objetivo (2026-12-01) */
 gesture(id,col,330,function(){
  var fl=fxEl("fico",from.x,from.y-30,"position:absolute;font-size:28px;line-height:1;translate:-50% -50%;pointer-events:none;filter:drop-shadow(0 0 6px "+col+")");fl.innerHTML=ITEMS[k].i;
  fxGo(fl,[{transform:"translate(0,0) scale(.7)",opacity:0},{transform:"translate("+(tp.x-from.x)*.5+"px,"+(tp.y-from.y-70)+"px) scale(1.15)",opacity:1,offset:.5},{transform:"translate("+(tp.x-from.x)+"px,"+(tp.y-from.y-30)+"px) scale(.9)",opacity:0}],420);
  ST(function(){
   if(gain>0.5)mk("dmg g","+"+fmt(gain),{x:tp.x,y:tp.y-40},null,900);
   if(k==="antidote"||k==="panacea")mk("fxp","✔ Curado",{x:tp.x,y:tp.y-60},col,900);
   if(k==="elixir")mk("fxp","✦ Barra recargada",{x:tp.x,y:tp.y-70},"#ffe14a",1000);
   if(k==="phoenix")mk("fxp","🔥 ¡Revive!",{x:tp.x,y:tp.y-60},col,1000);
   if(k==="potion"||k==="ultra"||k==="elixir")plusFx(tp.x,tp.y-30,24);
   A(tel,[{filter:"none"},{filter:"drop-shadow(0 0 12px "+col+") brightness(1.4)"},{filter:"none"}],700);
   render();
  },400);
  ST(done,820)});
}
/* ===== MAGIAS Y GEMAS (2026-11-29) =====
 Al picar mineral hay una probabilidad (FRP) de sacar una «esquirla arcana»; con GEMN esquirlas se forma sola una GEMA DE MAGIA al azar (S.gems = [{u,m}], m = clave de MG). Cada personaje tiene 2 huecos de gema (S.gs[id] = [u,u]); se equipan en la pestaña Magias. Las magias de las gemas equipadas salen en el menú de combate («✨ Magia») y se usan como una habilidad (cola CQ, gastan la barra amarilla).
 REFLEJOS: los aliados vivos pueden hacer ESQUIVA PERFECTA en el siguiente ataque del enemigo: aro AZUL sobre el aliado atacado; si tocas la arena justo al impactar, no recibe daño. */
var MG={cura:{n:"Cura",ic:"💚",d:"Cura al aliado con menos vida un 45 % de su vida máxima (un poco más que una poción)."},escudo:{n:"Escudo de luz",ic:"🛡️",d:"Todo el equipo recibe un 30% menos de daño durante 20 segundos."},relampago:{n:"Relámpago",ic:"🌩️",d:"Un rayo cae sobre el enemigo y le hace mucho daño, ignorando su defensa."},hielo:{n:"Hielo",ic:"❄️",d:"El enemigo se ralentiza: tarda el doble en atacar durante 12 segundos."},foco:{n:"Foco",ic:"🎯",d:"Durante 3 turnos de cada personaje, el crítico sale el 80% de las veces y pega mucho más fuerte."},reflejos:{n:"Reflejos",ic:"🔵",r:1,d:"Los aliados podrán esquivar por completo los 3 siguientes ataques del enemigo: toca la arena justo cuando el aro azul se cierre."},prisa:{n:"Prisa",ic:"⚡",r:1,d:"Los aliados cargan la barra amarilla el doble de rápido durante 30 segundos."}},MGCURA=.45,FRP=.1,FRLV=8,GEMN=25,RFL={},HT={},SHL={},FOT={},ICE=0,SHM=.7,SH_T=20,RLM=6,ICEM=.5,ICE_T=12,FOC_N=3,FOC_P=80,FOC_CD=100,MGRARE=.15,HASTE=2,HASTE_T=30,RFLN=3,DG={win:null,lock:0};
function gemByU(u){return S.gems.filter(function(g){return g.u===u})[0]}
function gemOwner(u){for(var k in S.gs){if((S.gs[k]||[]).indexOf(u)>-1)return+k}return null}
function gemsOf(id){return((S.gs&&S.gs[id])||[]).map(gemByU).filter(Boolean)}
function magics(id){var o={},l=[];gemsOf(id).forEach(function(g){if(!o[g.m]){o[g.m]=1;l.push(g.m)}});return l}
/* FUNDIR ACERO → SELLO (2026-12-01, idea del usuario): SFUSE (50) Acero del Clan = 1 Sello del Clan, sin depender del jefe. Botón en la Mochila (ficha del acero: fundir 1 o todo lo posible) y en el Taller (receta abierta a la que le falta sello). */
var SFUSE=50;
function sealFuse(all){var k=Math.floor((S.mats.acero_clan||0)/SFUSE),n=all?k:Math.min(1,k);if(n<1)return;S.mats.acero_clan-=n*SFUSE;S.mats.sello_clan=(S.mats.sello_clan||0)+n;dirty=true;crKey="";invKey="";save();log("📜 Fundes "+n*SFUSE+" de Acero del Clan y obtienes "+n+" Sello"+(n>1?"s":"")+" del Clan.");render()}
function gemFuse(){ /* FUSIÓN MANUAL (Mochila): GEMN esquirlas → una gema de magia al azar */
 if((S.mats.esquirla||0)<GEMN)return;S.mats.esquirla-=GEMN;
 var ra=Math.random()<MGRARE,ks=Object.keys(MG).filter(function(k){return !!MG[k].r===ra}),m=ks[Math.floor(Math.random()*ks.length)]; /* las raras salen con menos probabilidad (MGRARE) */ S.gems.push({u:++S.gnu,m:m});dirty=true;skKey="";mgKey="";invKey="";save();
 log("💠 Fusionas "+GEMN+" esquirlas y obtienes la gema de "+MG[m].n+".");gemWin(m);gemTutStart();render()}
/* TUTORIAL DE LA PRIMERA GEMA (S.tutGem: 0 pendiente, 1 guiando, 2 hecho): al fundir la primera, guía a Personajes → Magias, ventana explicada y cartel sobre «Equipar» (tapHint). Solo termina al equipar una gema (gemEquip). */
var gemSeen=false,gemScr=false;
function gemTutStart(){if(S.tutGem||S.gems.some(function(g){return gemOwner(g.u)!==null}))return;S.tutGem=1;S.unl.mg=1;gemSeen=gemScr=false;S.gq=(Array.isArray(S.gq)?S.gq:[]).filter(function(k){return k!=="gem"});S.gq.unshift("gem");dirty=true;save()}
function gemTutEnd(){if(S.tutGem!==1)return;S.tutGem=2;S.gq=(S.gq||[]).filter(function(k){return k!=="gem"});dirty=true;log("💠 ¡Gema equipada! En combate: toca la carta del personaje → ✨ Magia.")}
/* TUTORIAL DEL ACERO DEL CLAN (2026-12-02, pedido del usuario): la primera vez que cae Acero del Clan, la Mochila se ilumina (guide("acero")) y al entrar explica cómo fundirlo en Sellos. */
function aceroShow(){popup('<h2>🔩 ¡Tu primer Acero del Clan!</h2><p>Lo sueltan los enemigos del Clan Musaäshi. Se usa para fabricar equipo del Clan en el <b>Taller</b>.</p><h3>Fundir: Acero → Sello</h3><p>Algunas recetas piden <b>📜 Sellos del Clan</b>, que normalmente solo sueltan los jefes. Pero puedes <b>fundir</b> tú mismo: <b>'+SFUSE+' de Acero del Clan = 1 Sello</b>.</p><ul><li><b>En la Mochila:</b> toca el Acero del Clan (apartado 🧱 Materiales → Del Clan) y pulsa «📜 Fundir '+SFUSE+' → 1 Sello del Clan» (o «Fundir todo» si tienes mucho).</li><li><b>En el Taller:</b> si a una receta solo le falta el Sello y tienes acero de sobra, sale ahí mismo el botón para fundirlo.</li></ul><p class="dim">Ojo: el acero que fundes ya no sirve para recetas, así que mira antes cuánto te pide cada pieza.</p>')}
/* TUTORIAL DEL MERCADO (2026-12-04, pedido del usuario): al superar al jefe de la etapa 30 el Mercado se abre y, cuando se han terminado los demás tutoriales guiados de esa etapa (cola `S.gq` vacía, Taller/NPCs ya abiertos), el grupo «Mercado» se ilumina (`guide("mkt")`, flag `S.tutMkt`) y al entrar explica cómo comprar, vender y cobrar. También se puede repetir desde Más → Tutorial. */
function mktShow(go){popup('<h2>🏪 ¡El Mercado!</h2><p>Aquí compras y vendes con otros jugadores. Necesitas entrar con tu cuenta (<b>Más → Partida</b>) y tener un apodo (<b>Social → Amigos</b>).</p><ul><li><b>Comprar:</b> toca un anuncio y pulsa «Comprar». Puedes filtrar por tipo y buscar por nombre.</li><li><b>Vender:</b> la pestaña «Vender» es tu Mochila: toca una pieza, material, objeto o gema y pon el precio que quieras (no hay topes). Lo que llevas puesto no sale.</li><li><b>Comisión:</b> al vender, el mercado se queda el <b>10 %</b>. Si pides 1000, cobras 900.</li><li><b>Cobrar:</b> cuando alguien te compre, tu oro queda «por cobrar» y la pestaña brilla: entra y pulsa «Cobrar».</li><li><b>Regalos:</b> puedes dirigir un anuncio solo a un amigo; con precio 0 es un regalo.</li><li><b>Mis anuncios:</b> ahí ves lo que tienes a la venta y lo retiras con un toque.</li></ul><p class="dim">Los cristales y los personajes no se pueden vender.</p>',go?"mkt":null)}
function gemShow(){gemSeen=true;popup('<h2>💠 ¡Tu primera gema de magia!</h2><p>Para usar su magia hay que <b>equiparla</b> en un personaje:</p><p>1. Con ◀ ▶ elige a quién dársela.<br>2. Pulsa <b>«Equipar»</b> en la gema (estás en <b>Personajes → Magias</b>).</p><p class="dim">Después, en combate, toca la carta de ese personaje y elige <b>✨ Magia</b>. Gasta la barra amarilla, como una habilidad.</p>')}
function gemWin(m){
 var o=document.createElement("div");o.className="ovl";
 o.innerHTML='<div class="win" style="text-align:center"><h2>💠 ¡Has obtenido '+MG[m].n+'!</h2><div style="font-size:64px;margin:6px 0">'+MG[m].ic+'</div><p><b style="color:var(--gold)">Gema de '+MG[m].n+'</b>'+(MG[m].r?' <b style="color:#b48cff">· Rara</b>':' <span class="dim">· Común</span>')+'</p><p class="dim">'+MG[m].d+'</p><p class="dim">Equípala en <b>Personajes → Magias</b>.</p><div class="sumrow" style="justify-content:center"><button class="btn">¡Genial!</button></div></div>';
 o.addEventListener("click",function(e){if(e.target.closest("button"))o.remove()});document.body.appendChild(o)}
function gemEquip(id,u){var a=S.gs[id]=(S.gs[id]||[0,0]).slice(0,2);while(a.length<2)a.push(0);if(gemOwner(u)!==null)return;var i=a.indexOf(0);if(i<0){log("No quedan huecos libres: quita una gema primero.");return}a[i]=u;S.gs[id]=a;gemTutEnd();dirty=true;skKey="";mgKey="";save();render()}
function gemUnequip(id,i){var a=S.gs[id];if(!a||!a[i])return;a[i]=0;if(CQ[id]&&CQ[id].t==="magic"&&magics(id).indexOf(CQ[id].m)<0)delete CQ[id];dirty=true;skKey="";mgKey="";save();render()}
/* GESTO AL LANZAR UNA MAGIA (2026-12-01): antes de que salga el efecto, el que lanza CARGA unos 550 ms en su sitio: aura, anillos que se cierran en los pies y motas de luz del color de la magia, y su DIBUJO de lanzar (`MGP[id]`, de Gemini: [0] concentrándose, [1] soltando; Kuro con sellos de manos, Lyra con el bastón y la palma abierta, Valerius con la espada clavada). El dibujo se coloca encima del de reposo (que se oculta) igualando alto del personaje y posición de la cabeza (`MGI`). OJO (2026-12-02): la arena está ESCALADA con `transform` (en PC ~1,35), así que lo medido con `getBoundingClientRect` hay que dividirlo por esa escala (`sc`) antes de ponerlo en px dentro de la arena; antes no se dividía y en PC el dibujo de lanzar salía ~35 % más grande (Lyra «se hacía enorme» al usar objetos y magias). Luego un destello y sale el efecto de siempre (`castMagicFx`). Sin gesto si la pestaña está oculta (modo rápido). Antes: Kuro levantaba la espada (`LN.atk[2]`, parecía un ataque) y Valerius y Lyra solo tenían aura. */
var MGCOL={cura:"#7be0a0",escudo:"#ffe58a",relampago:"#cfe6ff",hielo:"#8fd8ff",foco:"#ffc83a",prisa:"#fff05a",reflejos:"#5aa8ff"},MGPRE=550;
function castMagic(id,m,done,tg){gesture(id,MGCOL[m]||"#ffe58a",MGPRE,function(){castMagicFx(id,m,done,tg)})}
/* gesture(id,col,ms,go): el personaje hace su gesto (aura + dibujo de lanzar) durante `ms` ms y luego llama a `go`. Lo usan las magias (MGPRE) y los objetos (más corto). El dibujo de lanzar solo se muestra cuando YA ha cargado (si no, el personaje se quedaba invisible un instante: arreglado el 2026-12-01; las poses también se precargan en `MGIM`). */
/* imgSet(urls,cb): una <img class="vx"> por dibujo (ocultas); llama a cb(lista) cuando TODAS están decodificadas. Así el personaje solo esconde su dibujo de reposo cuando las poses nuevas se pueden pintar al instante y cambiar de pose es solo mostrar/ocultar (nunca cambiar `src`, que dejaba un hueco en blanco y el personaje «desaparecía» un instante: arreglado el 2026-12-01, 2.ª vez). Si no cargan en 600 ms, no se llama a cb y el personaje se queda en reposo. */
function imgSet(urls,cb){
 var n=0,fin=false,list=urls.map(function(u){var i=document.createElement("img");i.className="vx";i.alt="";i.style.imageRendering="auto";i.style.visibility="hidden";i.src=u;return i});
 function ok(){if(++n===list.length&&!fin){fin=true;cb(list)}}
 list.forEach(function(i){if(i.decode)i.decode().then(ok,ok);else if(i.complete)ok();else{i.onload=i.onerror=ok}});
 return list}
function gesture(id,col,ms,go){
 var el=elOf(id);if(hdn()||!el){go();return}
 var z=zf(el),c=C(el),fy=c.y+el.offsetHeight/2-3,vp=el.querySelector(".vp"),P=MGP[id],I=MGI[id],ims=null,gone=false,cur=0;
 if(P&&I&&vp){var R=vp.getBoundingClientRect(),E=el.getBoundingClientRect(),sc=R.height/(vp.offsetHeight||R.height),hpx=vp.offsetHeight*I.cf;
  ims=imgSet(P.map(function(f){return f.u}),function(l){
   if(gone||!el.isConnected||!vp.isConnected)return;
   l.forEach(function(im,k){var f=P[k],w=f.w/f.h*hpx;im.style.height=hpx+"px";im.style.width=w+"px";im.style.left=((R.left+I.hx*R.width-E.left)/sc-f.ax/100*w)+"px";im.style.bottom=((E.bottom-R.bottom)/sc)+"px";el.appendChild(im)});
   l[cur].style.visibility="";vp.style.visibility="hidden";
   l.forEach(function(im){A(im,[{filter:"drop-shadow(0 0 2px "+col+")"},{filter:"drop-shadow(0 0 14px "+col+") brightness(1.3)"}],ms,{fill:"forwards",easing:"ease-in"})})});
  ST(function(){cur=1;if(ims&&ims[0].isConnected&&ims[1].isConnected){ims[0].style.visibility="hidden";ims[1].style.visibility=""}},ms*.55)}
 else A(el,[{filter:"none"},{filter:"drop-shadow(0 0 12px "+col+") brightness(1.3)"}],ms,{easing:"ease-in"});
 skAura(c.x,c.y,120*z,170*z,col,ms+160,.75);
 [0,.35].forEach(function(f){ST(function(){skRing(c.x,fy,z*1.2,col,ms*.7,true)},ms*f)});
 skDrops(c.x,fy,col,Math.round(ms/60),"ember",z);
 ST(function(){skRing(c.x,fy,z*1.6,col,520,false);sparks(c.x,fy-20*z,10,col);buzz(12);go()},ms);
 ST(function(){gone=true;if(ims)ims.forEach(function(im){im.remove()});if(vp)vp.style.visibility=""},ms+450)}
/* HIELO (2026-12-04, 2.ª versión; el usuario no quedó convencido de la 1.ª: suelo muy amplio y falso, efecto pegado al enemigo que se movía feo cuando atacaba, y cristales vectoriales planos que desentonan con el arte): la escarcha ya NO va sobre el enemigo ni en el suelo, sino en el BORDE DERECHO DE LA ARENA (donde está el enemigo), fija, y no se mueve con sus ataques. Al lanzar: una ola de frío entra desde el borde, nieve y destellos. Mientras dura: `#icefr` (ver `icyEdge`, style.css). Pendiente: imágenes propias de cristales de hielo (Gemini; ver docs/arte.md) para sustituir el degradado. */
var FXIM=Object.keys(FXI).map(function(k){var i=new Image();i.src=FXI[k];return i}); /* precarga */
function icyEdge(){var a=$("arena");if(!a)return;var e=$("icefr");
 if(ICE>0&&!vict){if(e&&e.classList.contains("out"))e.classList.remove("out");
  if(!e){e=document.createElement("div");e.id="icefr";var I=function(k,c,d){return '<img class="'+c+'" src="'+FXI[k]+'" alt="" style="animation-delay:'+d+'s">'};
   e.innerHTML='<div class="icg"></div>'+I("corner","icc",.1)+I("ice2","ic2",.28)+I("ice3","ic3",.2)+I("ice1","ic1",0)+'<img class="tw" src="'+FXI.glint+'" alt="" style="right:9%;bottom:44%;animation-delay:.2s"><img class="tw" src="'+FXI.glint+'" alt="" style="right:30%;bottom:36%;animation-delay:1.1s"><img class="tw" src="'+FXI.glint+'" alt="" style="right:3%;bottom:68%;animation-delay:1.8s">';a.appendChild(e)}}
 else if(e&&!e.classList.contains("out")){e.classList.add("out");ST(function(){if(e.classList.contains("out"))e.remove()},500)}}
function iceFx(){
 var fo=$("foe"),ar=$("arena");if(!fo||!fo.isConnected||!ar)return;
 var f=C(fo),W=ar.offsetWidth,H=ar.offsetHeight,fw=Math.max(80,fo.offsetWidth),col="#bfe8ff",i;
 /* ola de frío desde el borde derecho */
 fxGo(fxEl("icewave",W,0,"width:"+W*.5+"px;height:"+H+"px"),[{transform:"translateX(0)",opacity:0},{transform:"translateX(-35%)",opacity:1,offset:.35},{transform:"translateX(-45%)",opacity:.85,offset:.7},{transform:"translateX(-30%)",opacity:0}],1500);
 skRing(f.x,f.y,fw/34*1.3,col,800);
 /* nieve que cae en la zona del enemigo */
 for(i=0;i<26;i++)(function(i){ST(function(){
  var sx=W*.55+Math.random()*W*.45,sy=-6,sz=2+Math.random()*3.5,dx=(Math.random()-.5)*40;
  fxGo(fxEl("icesn",sx,sy,"width:"+sz*4+"px;height:"+sz*4+"px;background-image:url("+(Math.random()<.5?FXI.flake:FXI.flake2)+")"),[{transform:"translate(0,0)",opacity:0},{transform:"translate("+dx*.4+"px,"+H*.2+"px)",opacity:1,offset:.15},{transform:"translate("+dx+"px,"+H*.95+"px)",opacity:0}],1100+Math.random()*700)},Math.random()*700)})(i);
 /* congelación del enemigo: parpadeo blanco-azulado */
 A(fo,[{filter:"none"},{filter:"brightness(1.9) saturate(.2) drop-shadow(0 0 16px #9fe0ff)",offset:.25},{filter:"drop-shadow(0 0 8px #9fe0ff)",offset:.6},{filter:"none"}],900);
 ST(function(){buzz([20,20,40])},300);
 /* destellos en estrella por el lado del enemigo */
 for(i=0;i<9;i++)(function(i){ST(function(){var gx=W*.5+Math.random()*W*.5,gy=H*.15+Math.random()*H*.7,gs=10+Math.random()*12;
  fxGo(fxEl("glint",gx,gy,"width:"+gs*1.6+"px;height:"+gs*1.6+"px;background-image:url("+FXI.glint+")"),[{transform:"scale(0) rotate(0)",opacity:0},{transform:"scale(1) rotate(45deg)",opacity:1,offset:.4},{transform:"scale(0) rotate(90deg)",opacity:0}],650)},400+i*90)})(i)}
function castMagicFx(id,m,done,tg){
 var el=elOf(id);
 if(m==="cura"){ /* CURA (2026-12-04): magia normal (1 segmento); cura MGCURA de la vida máxima al aliado ELEGIDO (como las pociones; si ya no sirve, el vivo con menos vida en proporción; puede ser el propio lanzador) */
  var cl=team().filter(alive).sort(function(a,b){return AH[a]/mhp(a)-AH[b]/mhp(b)}),ct=(tg!==undefined&&alive(tg)&&S.own[tg])?tg:cl.length?cl[0]:id,cg=Math.max(0,Math.min(mhp(ct),AH[ct]+mhp(ct)*MGCURA)-AH[ct]);
  AH[ct]+=cg;log(CH[id][0]+" lanza Cura sobre "+CH[ct][0]+": +"+fmt(cg)+" de vida.");
  var cte=elOf(ct);if(hdn()||!el||!cte){done();return}
  actFx(el,900);var cc=C(el),ctp=C(cte);mk("skill","💚 Cura",{x:Math.max(70,cc.x),y:cc.y-85},"#7be0a0",1400);
  ST(function(){mk("dmg g","+"+fmt(cg),{x:ctp.x,y:ctp.y-40},null,900);plusFx(ctp.x,ctp.y-30,26);plusFx(ctp.x-20,ctp.y-10,18);mk("ring","",{x:ctp.x,y:ctp.y+10},"#7be0a0",700);skAura(ctp.x,ctp.y-30,150,170,"#aef5c8",900,.7);A(cte,[{filter:"none"},{filter:"drop-shadow(0 0 12px #7be0a0) brightness(1.4)"},{filter:"none"}],800);render()},450);
  ST(done,1000);return}
 if(m==="reflejos"){
  team().forEach(function(i){if(alive(i))RFL[i]=RFLN});log(CH[id][0]+" lanza Reflejos: los "+RFLN+" siguientes ataques del enemigo se pueden esquivar.");
  if(hdn()||!el){done();return}
  actFx(el,900);var c=C(el);mk("skill","🔵 Reflejos",{x:Math.max(70,c.x),y:c.y-85},"#5aa8ff",1400);
  allyEls().forEach(function(x){var p=C(x);mk("ring","",{x:p.x,y:p.y+10},"#5aa8ff",600);A(x,[{filter:"none"},{filter:"drop-shadow(0 0 12px #5aa8ff) brightness(1.3)"},{filter:"none"}],800)});
  render();ST(done,1000);return}
 if(m==="prisa"){
  team().forEach(function(i){if(alive(i))HT[i]=HASTE_T});log(CH[id][0]+" lanza Prisa: la barra amarilla carga el doble de rápido durante "+HASTE_T+" s.");
  if(hdn()||!el){done();return}
  actFx(el,900);var c=C(el);mk("skill","⚡ Prisa",{x:Math.max(70,c.x),y:c.y-85},"#ffd84a",1400);
  allyEls().forEach(function(x){var p=C(x);mk("ring","",{x:p.x,y:p.y+10},"#ffd84a",600);A(x,[{filter:"none"},{filter:"drop-shadow(0 0 12px #ffd84a) brightness(1.35)"},{filter:"none"}],800)});
  render();ST(done,1000);return}
 if(m==="escudo"){
  team().forEach(function(i){if(alive(i))SHL[i]=SH_T});log(CH[id][0]+" lanza Escudo de luz: el equipo recibe un 30% menos de daño durante "+SH_T+" s.");
  if(hdn()||!el){done();return}
  actFx(el,900);var c=C(el);mk("skill","🛡️ Escudo de luz",{x:Math.max(70,c.x),y:c.y-85},"#ffe58a",1400);
  allyEls().forEach(function(x){var p=C(x);mk("ring","",{x:p.x,y:p.y+10},"#ffe58a",700);skAura(p.x,p.y-30,150,170,"#fff0a8",900,.7);A(x,[{filter:"none"},{filter:"drop-shadow(0 0 12px #ffe58a) brightness(1.3)"},{filter:"none"}],800)});
  render();ST(done,1000);return}
 if(m==="foco"){
  team().forEach(function(i){if(alive(i))FOT[i]=FOC_N+(i===id?1:0)});log(CH[id][0]+" lanza Foco: durante "+FOC_N+" turnos de cada personaje, el crítico sale el "+FOC_P+"% de las veces y pega mucho más fuerte.");
  if(hdn()||!el){done();return}
  actFx(el,900);var c2=C(el);mk("skill","🎯 Foco",{x:Math.max(70,c2.x),y:c2.y-85},"#ffd84a",1400);
  allyEls().forEach(function(x){var p=C(x);if(+x.dataset.id===25)return;mk("ring","",{x:p.x,y:p.y+10},"#ffd84a",600);skRing(p.x,p.y+34,1.6,"#ffd84a",700);A(x,[{filter:"none"},{filter:"drop-shadow(0 0 12px #ffd84a) brightness(1.3)"},{filter:"none"}],800)});
  render();ST(done,1000);return}
 if(m==="hielo"){
  ICE=ICE_T;log(CH[id][0]+" lanza Hielo: el enemigo ataca el doble de lento durante "+ICE_T+" s.");
  if(hdn()||!el){done();return}
  actFx(el,900);var c3=C(el);mk("skill","❄️ Hielo",{x:Math.max(70,c3.x),y:c3.y-85},"#8fd8ff",1400);
  ST(iceFx,380);
  render();ST(done,1300);return}
 if(m==="relampago"){
  var dm=st(id).atk*bm(id)*RLM;log(CH[id][0]+" lanza Relámpago.");
  if(hdn()||!el){dealFoe(dm);done();return}
  actFx(el,1000);var c4=C(el);mk("skill","🌩️ Relámpago",{x:Math.max(70,c4.x),y:c4.y-85},"#bfe6ff",1400);skAura(c4.x,c4.y-20,140,150,"#9ccfff",700,.7);
  ST(function(){bolt()},520);
  ST(function(){var f=C($("foe"));dealFoe(dm);mk("dmg big","-"+fmt(dm),{x:f.x,y:Math.max(40,f.y-70)},null,1100);foeHurt();foeKnock(26);sparks(f.x,f.y,14,"#bfe6ff");skRing(f.x,f.y+30,2.2,"#bfe6ff",600);buzz([60,30,70]);render()},640);
  ST(done,1200);return}
 done()}
/* Rayo: un zigzag que baja del cielo hasta el enemigo, con un fogonazo de pantalla. */
function bolt(){
 var f=C($("foe")),W=$("arena").offsetWidth,H=$("arena").offsetHeight,x=f.x,y=f.y+10,pts=[[x+(Math.random()*20-10),0]],n=7,k;
 for(k=1;k<n;k++)pts.push([x+(Math.random()*54-27)*(1-k/n),y*k/n]);pts.push([x,y]);
 var d=pts.map(function(p,i){return(i?"L":"M")+p[0].toFixed(0)+" "+p[1].toFixed(0)}).join(" ");
 var e=fxEl("bolt",0,0,"");e.innerHTML='<svg width="'+W+'" height="'+H+'" viewBox="0 0 '+W+' '+H+'"><path d="'+d+'" fill="none" stroke="#7ac0ff" stroke-width="12" stroke-linejoin="round" opacity=".55"/><path d="'+d+'" fill="none" stroke="#f2faff" stroke-width="5" stroke-linejoin="round"/></svg>';
 fxGo(e,[{opacity:0},{opacity:1,offset:.12},{opacity:.25,offset:.3},{opacity:1,offset:.45},{opacity:.2,offset:.7},{opacity:.9,offset:.8},{opacity:0}],520);
 var fl=fxEl("flash",0,0,"");fxGo(fl,[{opacity:0},{opacity:.6,offset:.1},{opacity:0,offset:.35},{opacity:.35,offset:.5},{opacity:0}],520)}
/* Esquiva perfecta: aro azul sobre el aliado atacado, se cierra justo al impactar */
function dodgeArm(el,delay){
 var w={t:performance.now()+delay/SPD,used:false,ok:false};DG.win=w;
 var p=C(el),r=document.createElement("div");r.className="crcue dgcue";r.style.left=p.x+"px";r.style.top=p.y+"px";r.style.animationDuration=delay+"ms";$("fx").appendChild(r);syncAnim();
 ST(function(){r.remove()},delay+240);ST(function(){if(DG.win===w)DG.win=null},delay+700);
}
function dodgeFx(el){
 var p=C(el);A(el,[{transform:"none"},{transform:"translateX(-36px) skewX(-8deg)",offset:.3},{transform:"translateX(-36px) skewX(-8deg)",offset:.6},{transform:"none"}],520);
 mk("fxp","¡Esquiva perfecta!",{x:Math.min(Math.max(p.x,90),$("arena").clientWidth-90),y:p.y-70},"#5aa8ff",1200);mk("burst","✦",p,"#5aa8ff",600);mk("ring","",{x:p.x,y:p.y+10},"#5aa8ff",500);buzz([30,20,30]);
}
function dodgeTap(){
 var n=performance.now(),w=DG.win;if(!w||w.used||n<DG.lock)return;
 if(n>=w.t-260&&n<=w.t+170){w.ok=true;w.used=true;return}
 DG.lock=n+1000;var f=C($("foe"));mk("fxp","Fallo",{x:f.x,y:f.y-30},"#9aa7ff",600);
}
function rflDown(){Object.keys(RFL).forEach(function(k){if(--RFL[k]<=0)delete RFL[k]})} /* Reflejos dura los RFLN siguientes ataques del enemigo */
/* SEGUNDO ATAQUE DE LA BESTIA «Caída del cielo» (2026-11-30): en ÁREA (todo el equipo). La primera vez al bajar al 50 % de vida y otra al 25 % (`eSlam` = 0/1/2, se reinicia en spawn). Se agacha, abre las alas, SALE volando de la arena; una sombra crece sobre el equipo con marcas rojas de aviso; cae con onda de choque, golpea a todos (60 % del golpe normal, SLAMK) y aturde a uno al azar (su barra de turno retrocede). Reutiliza los dibujos bestia2_a0..a5. */
var SLAMK=.6;
function slamGo(cb){
 var g=gen,foe=$("foe"),wi=foe.firstChild,wa=EN.bestia.a,T=3000,al=allyEls().filter(function(x){return alive(+x.dataset.id)}),i,n=al.length,mx=0,my=0;
 function ok(){return g===gen&&!vict&&!lose}
 function pose(j,t){ST(function(){if(g===gen&&wi)wi.src=wa[j]},t)}
 for(i=0;i<n;i++){var c=C(al[i]);mx+=c.x;my+=c.y}mx/=n;my/=n;var gy=my+34;
 foe.classList.add("act");wi.dataset.atk=1;wi.src=wa[0];
 var jt=[],jn=14,ji;for(ji=0;ji<=jn;ji++){var ja=ji%jn===0&&ji?0:1+3*ji/jn;jt.push({transform:"translate("+((ji%2?-1:1)*ja).toFixed(1)+"px,"+((ji%3-1)*ja*.5).toFixed(1)+"px)"})}
 A(wi,jt,640,{easing:"linear"}); /* carga: agachado temblando */
 pose(1,640);pose(3,1000);pose(3,1900);pose(4,2090);pose(5,2420);
 A(foe,[{transform:"none",offset:0},{transform:"none",offset:.2,easing:"ease-in"},{transform:"translate(-30px,-720px) scale(1.1)",offset:.38},{transform:"translate(-30px,-720px) scale(1.1)",offset:.66,easing:"ease-in"},{transform:"translate(-60px,0) scale(1.1)",offset:.72},{transform:"translate(-60px,0) scale(1.1)",offset:.8,easing:"ease-out"},{transform:"none",offset:1}],T,{easing:"linear"}); /* sube (sale de la arena), espera y cae */
 ST(function(){if(!ok())return;
  mk("fxp","⚠ ¡Cuidado!",{x:mx,y:gy-110},"#ff6a5a",1100);buzz([40,40,40]);
  var sh=fxEl("slsh",mx,gy,"width:"+(Math.max(160,n*95)+120)+"px;height:70px");
  fxGo(sh,[{transform:"scale(.15)",opacity:.1},{transform:"scale(1)",opacity:.8,offset:.85},{transform:"scale(1.05)",opacity:.9}],1060);
  al.forEach(function(el){var p=C(el),mk2=fxEl("slmk",p.x,p.y+34,"width:90px;height:34px");fxGo(mk2,[{transform:"scale(1.4)",opacity:0},{transform:"scale(.9)",opacity:1,offset:.35},{transform:"scale(1.15)",opacity:.6,offset:.65},{transform:"scale(.9)",opacity:1}],1060)})},1000);
 ST(function(){if(!ok())return;
  var fx0=C(foe).x,i2,q;
  al.forEach(function(el){var id=+el.dataset.id;if(!alive(id))return;var p=C(el);dealAlly(id,eAtk()*3*(1-allyRed(id))*SLAMK);mk("ring","",{x:p.x,y:p.y+10},"#ff5a5a",560);mk("burst","✦",p,"#ff7a5a",620)});
  A($("arena"),[{translate:"0 0"},{translate:"-14px 8px"},{translate:"14px -8px"},{translate:"-11px 5px"},{translate:"8px -3px"},{translate:"-3px 1px"},{translate:"0 0"}],480);buzz([90,40,140]);
  mk("ring","",{x:fx0,y:gy},"#ffb070",700);
  for(q=0;q<=9;q++)(function(q){ST(function(){[-1,1].forEach(function(d){var xx=fx0+d*q*55;if(xx>0&&xx<560){dustAt(xx,gy,3,1.4);if(q%2===0)skDrops(xx,gy,"#7a5532",5,"blood")}})},q*45)})(q);
  if(g===gen&&team().some(alive)){var vv=al.filter(function(el){return alive(+el.dataset.id)});if(vv.length){var sv=vv[Math.floor(Math.random()*vv.length)],sid=+sv.dataset.id,sp=C(sv);STN[sid]=3;render();mk("fxp","💫 Aturdido",{x:sp.x,y:sp.y-70},"#ffe27a",1200)}}
 },2160);
 ST(function(){if(g===gen){delete wi.dataset.atk;foe.classList.remove("act")}cb()},T);
}
function fitDx(esp,wi,vic){var d=esp.dx!==undefined?esp.dx:110;if(!esp.fit||!wi)return d; /* EN[x].fit (px de solape): el salto/embestida NO se pasa del aliado: como mucho llega hasta el centro del aliado menos `fit` (antes el lobo alfa, grande y en la arena estrecha del móvil, se salía por el borde izquierdo y quedaba cortado), nunca menos de 30 px */
 var fr=wi.getBoundingClientRect(),ar=$("arena").getBoundingClientRect(),k=(ar.width/$("arena").offsetWidth)||1,fl=(fr.left-ar.left)/k;return Math.max(30,Math.min(d,fl-C(vic).x+esp.fit))}
function howlFx(foe,esp,g){var wi=foe.firstChild,ms=esp.howl,i;wi.dataset.atk=1;wi.src=esp.i[0];
 A(wi,[{transform:"scale(1)",transformOrigin:"50% 100%"},{transform:"scale(1.04,1.1)",transformOrigin:"50% 100%",offset:.25},{transform:"scale(1.04,1.1)",transformOrigin:"50% 100%",offset:.8},{transform:"scale(1)",transformOrigin:"50% 100%"}],ms);
 function mouth(){var ir=wi.getBoundingClientRect(),ar=$("arena").getBoundingClientRect(),kk=(ar.width/$("arena").offsetWidth)||1;return{x:(ir.left-ar.left+esp.hx*ir.width/esp.w)/kk,y:(ir.top-ar.top+esp.hy*ir.height/esp.h)/kk}}
 for(i=0;i<3;i++)ST(function(){if(g!==gen)return;var m=mouth();mk("ring","",m,esp.howlc||"#b27aff",640);mk("ring","",m,"#ff6a8a",460)},120+i*230);
 ST(function(){if(g!==gen)return;var c=C(foe);skAura(c.x,c.y,230,150,esp.howlc||"#b27aff",ms-100,.7);A($("arena"),[{translate:"0 0"},{translate:"-3px 1px"},{translate:"3px -1px"},{translate:"-3px 0"},{translate:"2px 1px"},{translate:"0 0"}],560,{easing:"linear"});buzz([25,25,25])},100)}
function enemyTurn(){
 TGE=0;if(foeDots())return;
 if(BRK>0)BRK--;PVA=PROV>0&&alive(25)&&team().indexOf(25)>-1;if(PVA){PROV--;if(!hdn()){var pf=C($("foe"));mk("fxp","❗ ¡Provocado!",{x:pf.x,y:Math.max(55,pf.y-85)},"#ff5a4a",900)}} /* Provocar: este turno va contra Lyra */
 var al=allyEls().filter(function(x){return alive(+x.dataset.id)});
 if(!al.length){wipe();return}
 busy=true;ACTOR="e";var g=gen,foe=$("foe");spdUpd();
 function done(){if(g===gen){busy=false;PVA=false;spdUpd()}}
 var vic=(PVA&&al.filter(function(x){return +x.dataset.id===25})[0])||al[Math.floor(Math.random()*al.length)],vid=+vic.dataset.id,d=eAtk()*3*(1-allyRed(vid));
 if(hdn()){dealAlly(vid,d,true);maybePoison(vid);rflDown();done();return}
 if(foe.dataset.v&&!eUlt&&eHP/eMax()<=.3){eUltGo(done);return}
 var bw=foe.firstChild&&foe.firstChild.dataset&&foe.firstChild.dataset.sp==="bestia"&&!foe.dataset.v;
 if(bw){var rr=eHP/eMax(),nd=eSlam<1&&rr<=.5?1:eSlam<2&&rr<=.25?(eSlam?2:1):0;if(nd){eSlam=nd;slamGo(done);return}} /* Caída del cielo: 1.ª vez al 50 % de vida y 2.ª al 25 % */
 var isV=foe.dataset.v&&foe.firstChild&&foe.firstChild.tagName==="IMG";
 var dg=!!RFL[vid]&&!hdn();
 function go(){
 if(g!==gen||vict||lose)return;
 foe.classList.add("act");
 var wi=foe.firstChild,esp=!isV&&wi&&wi.dataset&&wi.dataset.sp?EN[wi.dataset.sp]:null,dur=esp&&esp.dur||450; /* EN[x].dur/.hit/.dx (opcionales): duración del ataque, ms del golpe y avance en px (por defecto 450/250/110; la Bestia, 6 poses, es más larga) */
 if(esp&&esp.chg){var jt=[],jn=Math.round(esp.chg/45),ji; /* EN[x].chg (ms, opcional): CARGA antes de atacar: se queda en la 1.ª pose (agachado) TEMBLANDO, cada vez más fuerte; luego ataca */
  for(ji=0;ji<=jn;ji++){var ja=ji%jn===0&&ji?0:1+3*ji/jn;jt.push({transform:"translate("+((ji%2?-1:1)*ja*(1+(ji%3)*.4)).toFixed(1)+"px,"+((ji%3-1)*ja*.5).toFixed(1)+"px)"})}
  A(wi,jt,esp.chg,{easing:"linear"})}
 if(esp&&esp.scr){var sj=[],sn=Math.round(esp.scr/90),si; /* EN[x].scr (ms): ESCARBA el suelo antes de embestir (jabalí): la imagen da golpecitos hacia abajo y salta tierra delante de las patas */
  for(si=0;si<=sn;si++)sj.push({transform:"translate("+(si%2?-2:0)+"px,"+(si%2?-3:0)+"px) rotate("+(si%2?-1.5:0)+"deg)"});
  A(wi,sj,esp.scr,{easing:"linear"});
  if(esp.scq)A($("arena"),[{translate:"0 0"},{translate:"-1.5px 1px"},{translate:"1.5px -1px"},{translate:"-1px 0"},{translate:"1px 1px"},{translate:"0 0"}],esp.scr/2,{iterations:2,easing:"linear"}); /* EN[x].scq: la arena TIEMBLA mientras escarba (jabalí alfa) */
  for(si=0;si<esp.scr-100;si+=120)ST(function(){if(g!==gen)return;var fr=foe.getBoundingClientRect(),ar=$("arena").getBoundingClientRect(),kk=(ar.width/$("arena").offsetWidth)||1,sx=(fr.left-ar.left+fr.width*.16)/kk,sy=(fr.bottom-ar.top)/kk-14;dustAt(sx,sy,2,.8);skDrops(sx,sy,"#7a5532",4,"blood")},si+60)}
 if(esp&&esp.roar){ST(function(){var ir=wi.getBoundingClientRect(),ar=$("arena").getBoundingClientRect(),kk=(ar.width/$("arena").offsetWidth)||1,hx=(ir.left-ar.left+esp.roar.x*ir.width/esp.w)/kk,hy=(ir.top-ar.top+esp.roar.y*ir.height/esp.h)/kk,i; /* EN[x].roar={at,x,y}: RUGIDO: 3 ondas que salen de la boca (x,y en px del lienzo), pulso del pecho y temblor suave de la arena */
   for(i=0;i<3;i++)ST(function(){mk("ring","",{x:hx,y:hy},"#ffe2b0",560)},i*180); /* anillos redondos que se expanden desde la boca (ondas del rugido) */
   A(wi,[{transform:"scale(1)",transformOrigin:"50% 100%"},{transform:"scale(1.05)",transformOrigin:"50% 100%",offset:.3},{transform:"scale(1)",transformOrigin:"50% 100%",offset:.55},{transform:"scale(1.04)",transformOrigin:"50% 100%",offset:.8},{transform:"scale(1)",transformOrigin:"50% 100%"}],600,{easing:"ease-in-out"});
   A($("arena"),[{translate:"0 0"},{translate:"-2px 1px"},{translate:"2px -1px"},{translate:"-2px 0"},{translate:"2px 1px"},{translate:"0 0"}],520,{easing:"linear"});buzz([20,20,20])},esp.roar.at)}
 if(esp){var wa=esp.a;wi.dataset.atk=1;(esp.t||[0,90,220,360]).forEach(function(t,j){ST(function(){wi.src=wa[esp.ord?esp.ord[j]:j]},t)});ST(function(){delete wi.dataset.atk},dur)}
 if(isV)A(foe,[{transform:"none"},{transform:"translateX(-110px) scale(1.1)",offset:.27},{transform:"translateX(-110px) scale(1.1)",offset:.78},{transform:"none"}],720);
 else if(esp&&esp.hit){var DXF=fitDx(esp,wi,vic),dxs="translateX(-"+(DXF)+"px) scale(1.1)"; /* con EN[x].hit: se queda quieto preparándose y solo avanza justo antes del golpe */
  var H=esp.hit/dur,dxn=DXF;
  if(esp.hop){var bk=esp.bk||14,crq="translate("+bk+"px,0) scale(1,.94)",lnd="translate(-"+dxn+"px,0) scale(1.06)"; /* EN[x].hop (px): SALTO en arco: retrocede un saltito y se encoge (bk), salta (altura hop), cae sobre el aliado en el golpe; con .silk deja un HILO DE SEDA hasta el aliado y al caer levanta polvo */
   A(foe,[{transform:"none"},{transform:crq,offset:H*.32},{transform:crq,offset:H*.5},{transform:"translate(-"+dxn*.5+"px,-"+esp.hop+"px) scale(1.04)",offset:H*.78},{transform:lnd,offset:H},{transform:lnd,offset:Math.min(.95,H+.12)},{transform:"none"}],dur);
   ST(function(){var p0=C(foe),p1=C(vic),ddx=p1.x-p0.x,ddy=p1.y-p0.y,dist=Math.hypot(ddx,ddy),rt="rotate("+Math.atan2(ddy,ddx)*180/Math.PI+"deg)";
    if(esp.silk){var sk=fxEl("silk",p0.x,p0.y,"width:"+dist+"px");fxGo(sk,[{transform:rt+" scaleX(0)",opacity:.9},{transform:rt+" scaleX(1)",opacity:.9,offset:.4},{transform:rt+" scaleX(1)",opacity:.6,offset:.7},{transform:rt+" scaleX(1)",opacity:0}],esp.hit*.5+520)}},esp.hit*.5);
   ST(function(){var fr=foe.getBoundingClientRect(),ar=$("arena").getBoundingClientRect(),kk=(ar.width/$("arena").offsetWidth)||1,cc=C(foe);dustAt(cc.x,(fr.bottom-ar.top)/kk-14,8,1.3)},esp.hit);
   if(esp.dust0)ST(function(){var fr=foe.getBoundingClientRect(),ar=$("arena").getBoundingClientRect(),kk=(ar.width/$("arena").offsetWidth)||1,cc=C(foe);dustAt(cc.x+10,(fr.bottom-ar.top)/kk-14,6,1.1)},esp.hit*.5); /* EN[x].dust0: polvo también al ARRANCAR el salto */
   if(esp.trl)ST(function(){trail(foe,0,esp.hit*.5,esp.trl,12)},esp.hit*.5)}
  else if(esp.dive){var dvu=esp.dive,rs=esp.rise||450,hv=esp.hov||750,dxd=DXF,up="translate(14px,-"+dvu+"px)"; /* EN[x].dive (px): PICADO (murciélago): sube y se echa atrás (rise ms), se queda en el aire soltando ONDAS SONORAS (.sonic = color) hasta hov ms, y baja en diagonal hasta el aliado en el golpe (hit) con estela (trl) y líneas de velocidad */
   var upr=esp.tilt?up+" rotate(-14deg)":up,dnr="translate(-"+dxd+"px,0) scale(1.1)"+(esp.tilt?" rotate(10deg)":""); /* EN[x].tilt: gira al subir y pica inclinado (murciélago alfa) */
   A(foe,[{transform:"none",easing:"ease-out"},{transform:upr,offset:rs/dur},{transform:upr,offset:hv/dur,easing:"ease-in"},{transform:dnr,offset:H},{transform:dnr,offset:Math.min(.95,(esp.hit+120)/dur)},{transform:"none"}],dur);
   if(esp.drain)ST(function(){var fr=foe.getBoundingClientRect(),ar=$("arena").getBoundingClientRect(),kk=(ar.width/$("arena").offsetWidth)||1,x1=(fr.left-ar.left+fr.width*.3)/kk,y1=(fr.top-ar.top+fr.height*.4)/kk,p1=C(vic),i; /* EN[x].drain (color): CHUPASANGRE: al morder, gotas de sangre vuelan del aliado al murciélago y este brilla */
    for(i=0;i<7;i++)(function(i){ST(function(){var dr=fxEl("skd",p1.x,p1.y-10,"width:"+(6+i%3*3)+"px;height:"+(6+i%3*3)+"px;background:radial-gradient(circle,#ffd0d0 0,"+esp.drain+" 60%,"+esp.drain+"00 100%)");
     fxGo(dr,[{transform:"translate(0,0)",opacity:1},{transform:"translate("+(x1-p1.x)*.5+"px,"+((y1-p1.y)*.5-26-i*4)+"px)",opacity:1,offset:.5},{transform:"translate("+(x1-p1.x)+"px,"+(y1-p1.y)+"px)",opacity:.1}],520)},i*45)})(i);
    A(foe.firstChild,[{filter:"brightness(1)"},{filter:"brightness(2.2) saturate(1.6)"},{filter:"brightness(1)"}],600)},esp.hit+90);
   var sn=esp.sonn||3;if(esp.sonic)for(var so=0;so<sn;so++)ST(function(){var fr=foe.getBoundingClientRect(),ar=$("arena").getBoundingClientRect(),kk=(ar.width/$("arena").offsetWidth)||1;mk("ring","",{x:(fr.left-ar.left+fr.width*.24)/kk,y:(fr.top-ar.top+fr.height*.3)/kk},esp.sonic,650)},rs+so*(Math.max(150,hv-rs-300)/Math.max(2,sn-1)));
   ST(function(){var p0=C(foe),p1=C(vic),an=180-Math.atan2(p1.y-p0.y,p0.x-p1.x)*180/Math.PI,i;buzz(10);if(esp.trl)trail(foe,0,esp.hit-hv,esp.trl,12);
    for(i=0;i<6;i++){var ln=fxEl("spd",p0.x+14+i*5,p0.y-22+i*9,"width:"+(48+Math.random()*50)+"px;transform:rotate("+(an+(i%2?3:-3))+"deg);background:linear-gradient(90deg,rgba(190,150,255,0),rgba(215,190,255,.95))");fxGo(ln,[{opacity:.9},{opacity:0}],esp.hit-hv+120)}},hv)}
  else if(esp.sq){var sqo=esp.sqt||540,rel=esp.rel||700,dxq=DXF,og="50% 100%"; /* EN[x].sq (px de la escala, p. ej. .88): SE ENCOGE como un muelle (hasta sqt ms), se SUELTA de golpe (rel ms) y muerde; con .spit lanza GOTAS desde la boca al aliado y con .trl deja estela (serpiente) */
   A(foe,[{transform:"none",transformOrigin:og},{transform:"none",transformOrigin:og,offset:Math.max(0,sqo-480)/dur,easing:"ease-in"},{transform:"scale(1.05,"+esp.sq+")",transformOrigin:og,offset:sqo/dur,easing:"cubic-bezier(.2,.9,.3,1)"},{transform:"translateX(-"+dxq+"px) scale(1.08,1.02)",transformOrigin:og,offset:rel/dur},{transform:"translateX(-"+dxq+"px) scale(1.08,1.02)",transformOrigin:og,offset:Math.min(.95,(esp.hit+200)/dur)},{transform:"none",transformOrigin:og}],dur);
   if(esp.trl)ST(function(){trail(foe,0,esp.hit-sqo,esp.trl,12)},sqo);
   if(esp.spit)ST(function(){var fr=foe.getBoundingClientRect(),ar=$("arena").getBoundingClientRect(),kk=(ar.width/$("arena").offsetWidth)||1,x0=(fr.left-ar.left+fr.width*.45)/kk,y0=(fr.top-ar.top+fr.height*.4)/kk,p1=C(vic),i;
    for(i=0;i<5;i++)(function(i){ST(function(){var dr=fxEl("skd",x0,y0,"width:"+(7+i%3*3)+"px;height:"+(7+i%3*3)+"px;background:radial-gradient(circle,#d8ffd8 0,"+esp.spit+" 60%,"+esp.spit+"00 100%)");
     var ddx=p1.x-x0+(i-2)*6,ddy=p1.y-y0-10;fxGo(dr,[{transform:"translate(0,0)",opacity:1},{transform:"translate("+ddx*.5+"px,"+(ddy*.5-22)+"px)",opacity:1,offset:.5},{transform:"translate("+ddx+"px,"+ddy+"px)",opacity:.2}],esp.hit-rel+120)},i*35)})(i)},rel-60)}
  else{A(foe,[{transform:"none"},{transform:"none",offset:Math.max(0,esp.hit-300)/dur},{transform:dxs,offset:H},{transform:dxs,offset:Math.min(.95,(esp.hit+150)/dur)},{transform:"none"}],dur);
   if(esp.dust0)ST(function(){var fr=foe.getBoundingClientRect(),ar=$("arena").getBoundingClientRect(),kk=(ar.width/$("arena").offsetWidth)||1;dustAt((fr.left-ar.left+fr.width*.6)/kk,(fr.bottom-ar.top)/kk-14,Math.round(6*esp.dust0),1.1*Math.sqrt(esp.dust0))},Math.max(0,esp.hit-300)); /* polvo al arrancar la embestida */
   if(esp.trl)ST(function(){trail(foe,0,300,esp.trl,12)},Math.max(0,esp.hit-300))}}
 else{ /* ENEMIGOS SIN DIBUJOS DE ATAQUE (limo, llamarada, fantasma, jefes provisionales; 2026-12-01, pedido del usuario): embestida sencilla — se echa un poco atrás, se lanza HASTA el aliado atacado, golpea con un giro y vuelve — para que se vea quién ataca. Antes: `translateX(-nullpx)` (no se movía nada, porque `DXF` solo existe con dibujos de ataque). */
  var gp0=C(foe),gp1=C(vic),gdx=Math.max(50,Math.min(300,gp0.x-gp1.x-40)),gl="translate(-"+gdx+"px,0) scale(1.1) rotate(-5deg)",gk="translate(10px,0) scale(1.06,.9)";
  A(foe,[{transform:"none"},{transform:gk,offset:.2},{transform:gl,offset:.5,easing:"cubic-bezier(.2,.9,.3,1)"},{transform:"translate(-"+gdx+"px,0) scale(1.05) rotate(3deg)",offset:.62},{transform:"none"}],dur);
  ST(function(){if(g!==gen)return;var fr=foe.getBoundingClientRect(),ar=$("arena").getBoundingClientRect(),kk=(ar.width/$("arena").offsetWidth)||1,cc=C(foe);dustAt(cc.x,(fr.bottom-ar.top)/kk-14,5,1)},180)}
 if(isV){var fi=foe.firstChild;fi.src=VIMG.atk;ST(function(){fi.src=VIMG.atk2},180);ST(function(){fi.src=VIMG.idle},560);valSlash(foe,fi,true)}
 ST(function(){if(dg&&DG.win&&DG.win.ok){dodgeFx(vic)}else{dealAlly(vid,d);maybePoison(vid);if(esp&&esp.pow){var pw=C(vic),pk=esp.pow,pc=esp.powc||"#ff5a5a",ps=function(a,b){return(a*pk).toFixed(1)+"px "+(b*pk).toFixed(1)+"px"};
   A($("arena"),[{translate:"0 0"},{translate:ps(-9,5)},{translate:ps(9,-5)},{translate:ps(-7,3)},{translate:ps(5,-2)},{translate:ps(-2,1)},{translate:"0 0"}],380);mk("ring","",{x:pw.x,y:pw.y+10},pc,520);mk("burst","✦",pw,esp.powc||"#ff7a5a",620);buzz(pk>=1?[70,30,100]:[30,20,40]);
   if(esp.drops)skDrops(pw.x,pw.y,esp.drops,11,"bub");
   if(esp.claw)clawFx(pw.x,pw.y,esp.claw);
   if(esp.push)A(vic,[{translate:"0 0"},{translate:esp.push+"px 0",offset:.3},{translate:"0 0"}],420,{easing:"ease-out"}); /* EN[x].push (px): el golpe EMPUJA al aliado hacia atrás (jabalí) */
   if(esp.wave){var fr2=foe.getBoundingClientRect(),ar2=$("arena").getBoundingClientRect(),k2=(ar2.width/$("arena").offsetWidth)||1,gy=(fr2.bottom-ar2.top)/k2-14,fx0=C(foe).x,nw=7; /* EN[x].wave: ONDA DE POLVO Y TIERRA por el suelo desde el enemigo hasta el aliado, con trocitos de tierra que saltan */
    for(var wi2=0;wi2<=nw;wi2++)(function(q){ST(function(){var xx=fx0+(pw.x-fx0)*q/nw;dustAt(xx,gy,3,1.25);if(q%2===0)skDrops(xx,gy,"#7a5532",5,"blood")},q*55)})(wi2)}}}rflDown()},isV?330:(esp&&esp.hit||250)); /* EN[x].pow: el golpe es más potente (sacudida fuerte de la arena, anillo y destello rojos, vibración); no cambia el daño */
 ST(function(){foe.classList.remove("act");done()},isV?780:dur+110);
 }
 var hsp=!isV&&foe.firstChild&&foe.firstChild.dataset&&foe.firstChild.dataset.sp?EN[foe.firstChild.dataset.sp]:null,HW=hsp&&hsp.howl||0;
 function go0(){if(!HW){go();return}howlFx(foe,hsp,g);ST(function(){if(g!==gen||vict||lose){delete foe.firstChild.dataset.atk;return}go()},HW)} /* EN[x].howl (ms): AULLIDO antes de atacar (lobo alfa): ondas desde la boca, aura y temblor */
 if(dg){var W=700,fsp=hsp;dodgeArm(vic,W+HW+(isV?330:(fsp&&fsp.hit||250)));ST(go0,W)}else go0(); /* el aro de esquiva se cierra en el momento del golpe de ESE enemigo (EN[x].hit) */
}
var CR={lock:0,win:null,last:null},curAtk=26,drag=null,dragEnd=0;
function xpNeed(l){return Math.round(kLv(l)*xpWin(l))}
function addXp(id,x,quiet){
 var o=S.own[id];if(!o)return;var lv=o.lv||1,mx=lvMax(o);
 if(lv>=mx){o.xp=0;return}
 o.xp=(o.xp||0)+x;
 while(lv<mx&&o.xp>=xpNeed(lv)){
  o.xp-=xpNeed(lv);var old=mhp(id);o.lv=++lv;var nw=mhp(id);if(alive(id))AH[id]=(AH[id]||0)+(nw-old);
  if(!quiet)log(CH[id][0]+" sube a nivel "+lv+".");dirty=true;if(id===26&&lv>=5)ST(skCheck,600);
  var el=!quiet&&!hdn()&&elOf(id);if(el){var p=C(el);mk("fxp","¡Nivel "+lv+"!",{x:p.x,y:p.y-80},"#b49aff",1400)}
 }
 if(lv>=mx)o.xp=0;
}
function xpFor(id,Le,mult){var d=Le-(S.own[id].lv||1);return xpWin(Le)*mult*(d>=0?Math.min(1.5,1+.1*d):Math.max(.05,1+.15*d))}
function giveXp(k,quiet){var f=foeOf(S.stage),m=(f.b||f.v)?3:1;team().forEach(function(id){var t=0,i;for(i=0;i<(k||1);i++)t+=xpFor(id,f.lv,m);addXp(id,Math.round(t),quiet)});petXp(f,m,k||1)}
/* TUTORIAL GUIADO DE CURAR CON UN OBJETO (2026-12-04, pedido del usuario): cuando ya se vio el tutorial de la carta Y el del crítico (y no hay ventanas abiertas), el protagonista recibe un golpe (se le deja a ~35 % de vida), se le asegura 1 poción y el combate se PARA hasta que el jugador haga todo el camino tocando: su carta → «Objeto» → Poción → él mismo (cada paso se resalta con `.tuth` y el cartel `#tutc` lo explica). Al elegir el objetivo se reanuda el combate y, cuando se gasta la poción, queda hecho (`S.tutHeal`=2). Si el protagonista cae o se gana el combate antes de usarla, se cancela y vuelve a empezar en el siguiente combate. HTUT: 0 = inactivo, 1 = guiando (no se guarda). Solo para partidas nuevas (`load()` lo da por hecho si ya hay etapa superada). Repetible desde Más → Tutoriales. */
var HTUT=0,HTUTN=0,HTT=0,HMODE="h",HUSED=0,HID=26,HUM=0,HLK="",HUKP=0; /* HMODE: "h" = curar con poción (protagonista), "s" = lanzar la habilidad del PRIMER COMPAÑERO (HID = su id; 2026-12-04, mismo motor). HUM = invocación forzada en curso. Estados guardados: `S.tutHeal` 0/2, `S.tutCs` 0/2 (habilidad del compañero), `S.tutSk` 0/1/3 (desbloquear la de Kuro en el árbol; guía en `tapHint`) */
function healClear(){[].forEach.call(document.querySelectorAll(".tuth.ht"),function(e){e.classList.remove("tuth","ht")})}
function healEnd(ok){var m=HMODE;HTUT=0;healClear();tutPause=false;var tc=$("tutc");if(ok){if(m==="s")S.tutCs=2;else S.tutHeal=2;dirty=true;tc.innerHTML=m==="s"?"¡Muy bien! Usa las habilidades así cuando la barra amarilla esté llena.":"¡Muy bien! Así se curan tus personajes en combate: carta → Objeto → poción → a quién.";tc.hidden=false;ST(function(){tc.hidden=true},3500);log(m==="s"?"✦ ¡Has lanzado tu primera habilidad!":"🧪 ¡Has aprendido a curar con un objeto!")}else tc.hidden=true;render()}
function healHit(id,pct){var m=mhp(id),to=Math.min(AH[id],Math.max(1,Math.round(m*pct))),loss=Math.round(AH[id]-to),el=elOf(id);AH[id]=to;if(el){hurtAlly(el);var pp=C(el);mk("dmg r","-"+fmt(loss),{x:pp.x,y:pp.y-40},null,900)}}
function healStep(){
 if(!HTUT)return;
 if(lose||vict||!alive(HID)||team().indexOf(HID)<0){healEnd(false);return}
 if(HMODE==="s"?HUSED:(S.items.potion||0)<HTUTN){healEnd(true);return}
 if(hdn())return;
 var s=HMODE==="s",tc=$("tutc"),hl=null,msg="",nm=CH[HID][0].split(" ")[0],sn=s&&eqSk(HID)[0]?skInfo(HID,eqSk(HID)[0]).n:"";
 if(CQ[HID]){if(tutPause){tutPause=false;TGA[HID]=Math.max(TGA[HID]||0,.95);YB[HID]=Math.max(YB[HID]||0,ybMax(HID))}msg=s?"✔ ¡Muy bien! "+nm+" lanzará la habilidad en cuanto le toque su turno.":"✔ ¡Muy bien! "+nm+" usará la poción en cuanto le toque su turno."}
 else if(cmdFor===HID){tutPause=true;
  if(cmdStep===0){hl=s?'#cmd button[data-a="skills"]':'#cmd button[data-a="items"]';msg=s?"👆 Toca «Habilidades».":"👆 Toca «Objeto»."}
  else if(cmdStep===1&&!s){hl='#cmd button[data-k="potion"]';msg="👆 Elige la Poción."}
  else if(cmdStep===2&&!s){hl='#cmd button[data-a="tg"][data-t="'+HID+'"]';msg="👆 Toca a "+nm+" para darle la poción a él."}
  else if(cmdStep===4&&s){hl='#cmd button[data-a="skill"]:not([disabled])';msg="👆 Elige «"+sn+"»."}
  else{hl='#cmd button[data-a="back"]';msg=s?"👆 Pulsa «« Volver» y elige «Habilidades».":"👆 Pulsa «« Volver» y elige «Objeto»."}}
 else{tutPause=true;if(cmdFor!==null)closeCmd();hl='#team .pc[data-id="'+HID+'"]';msg=s?"👆 Toca la carta de "+nm+" para lanzar su habilidad.":"¡"+nm+" ha recibido un golpe! 👆 Toca su carta para darle una orden."}
 healClear();if(hl){var e=document.querySelector(hl);if(e){e.classList.add("tuth","ht");if(HLK!==hl){HLK=hl;var rr=e.getBoundingClientRect(),over=rr.bottom-(window.innerHeight-80);if(over>0)window.scrollBy(0,Math.min(over,Math.max(0,rr.top-10)))}}} /* si el botón queda tapado por la barra de abajo, se sube la pantalla lo justo (se hace una vez por paso) */
 if(tc.innerHTML!==msg)tc.innerHTML=msg;tc.hidden=false}
function bleedNode(){var N=TRG[26].N,k=Object.keys(N).filter(function(x){return N[x].kind==="k"&&N[x].sk==="bleed"})[0];return k||null}
/* INVOCACIÓN FORZADA (2026-12-04, pedido del usuario): al acabar el tutorial de la poción, si aún no hay compañero, el combate se para (`tutPause`) y solo se pueden usar las pestañas que llevan a Invocar (se bloquean las demás en `HUM`); la guía `sum` ilumina el camino y el botón «Invocar» (`.tuth`). Al invocar, el combate sigue y se ilumina Batalla (`GD.skc`) para el tutorial de la habilidad del compañero. */
/* PANTALLA EN BLANCO Y NEGRO (2026-12-04, pedido del usuario): durante los tutoriales guiados y forzados (`HTUT`, `HUM`) una capa `#hfx` (fixed, `backdrop-filter:grayscale`) cubre TODA la pantalla menos un «agujero» alrededor de lo que hay que tocar (`.ht`, el cartel `#tutc`, los botones de menú que brillan y `#sc`): lo demás se ve gris y no recibe toques (el `clip-path` también recorta los toques). Se oculta si hay una ventana `.ovl` abierta o no hay nada que señalar (así nunca se queda bloqueada la pantalla). */
var HFX=null,HFXR=0;
function fgOn(){return Array.isArray(S.gq)&&S.gq[0]==="map"&&!!gcur()&&!hdn()} /* solo se fuerza estando en Batalla (2026-12-04, queja del usuario: tras la guía del Farmeo la pantalla quedaba gris y no dejaba probar el farmeo; antes se forzaba en cualquier pestaña) */ /* guía de la barra de etapas, FORZADA (2026-12-04) */
function lpOn(){return S.tutLp===1&&!INC&&canLoop()} /* tutorial forzado del bucle (activo solo en una etapa libre) */
function ukOn(){return (S.tutSk!==3&&(S.tutSk===1||(!!gcur()&&gcur()[0]==="sk"&&skPending())))||fgOn()||lpOn()} /* tutorial forzado de desbloquear la primera habilidad de Kuro (2026-12-04) */
var HFB=false,HFE=[]; /* HFB = hay tutorial forzado en pantalla; HFE = lo único que se puede tocar (2026-12-04: la capa gris ya no bloquea ella, ver el bloqueo de abajo) */
function hfxUpdate(){
 var els=[],uk=ukOn(),on=(HTUT||HUM||uk)&&!document.querySelector(".ovl");
 if(on){els=[].slice.call(document.querySelectorAll(".ht"));if(HUM||(uk&&!fgOn()&&!lpOn()))[].forEach.call(document.querySelectorAll("#gtabs .gd,#subtabs .gd"),function(e){els.push(e)});if(fgOn()){els.push($("map"));if(hdn()){var bg=GROUPS.filter(function(g){return g[3].indexOf("battle")>-1})[0],bb=bg&&document.querySelector('#gtabs button[data-g="'+bg[0]+'"]');if(bb)els.push(bb)}}if(lpOn()&&RSEL&&$("rstx"))els.push($("rstx"));if(uk)[].forEach.call(document.querySelectorAll("#trv .tn2.gd,.skc .btn.gd"),function(e){els.push(e)});var tc=$("tutc");if(HTUT&&tc&&!tc.hidden)els.push(tc)}
 HFB=on;HFE=els;
 var W=window.innerWidth,H=window.innerHeight,rs=els.map(function(e){return e.getBoundingClientRect()}).filter(function(r){return r.width>0&&r.height>0&&r.bottom>0&&r.top<H});
 if(!rs.length){if(HFX)HFX.hidden=true;return}
 if(!HFX){HFX=document.createElement("div");HFX.id="hfx";document.body.appendChild(HFX)}
 var d="M0 0H"+W+"V"+H+"H0Z"+rs.map(function(r){var w=Math.round(r.width+12),h=Math.round(r.height+12);return "M"+Math.round(r.left-6)+" "+Math.round(r.top-6)+"h"+w+"v"+h+"h-"+w+"Z"}).join("");
 var v="path(evenodd,'"+d+"')";if(HFX.dataset.d!==v){HFX.dataset.d=v;HFX.style.clipPath=v;HFX.style.webkitClipPath=v}HFX.hidden=false}
/* BLOQUEO DE TOQUES DURANTE LOS TUTORIALES FORZADOS (2026-12-04, queja del usuario: la barra de etapas no se podía deslizar con el dedo): antes bloqueaba la propia capa `#hfx` con un hueco (`clip-path`), pero en el móvil el hueco deja pasar el toque y NO el deslizar. Ahora `#hfx` es solo visual (`pointer-events:none`) y este escuchador (fase de captura) corta todo toque que no caiga dentro de `HFE`. */
["pointerdown","mousedown","click"].forEach(function(t){document.addEventListener(t,function(e){if(!HFB||!e.target||!e.target.closest)return;if(document.querySelector(".ovl"))return;for(var i=0;i<HFE.length;i++)if(HFE[i]&&HFE[i].contains(e.target))return;e.stopPropagation();if(t==="click"&&e.cancelable)e.preventDefault()},true)}); /* sin preventDefault ni touchstart a propósito (2026-12-04): así el dedo SÍ puede desplazar la página para llegar a lo marcado */
function hfxLoop(){hfxUpdate();if(HTUT||HUM||ukOn())requestAnimationFrame(hfxLoop);else{HFXR=0;HFB=false;HFE=[];if(HFX)HFX.hidden=true}}
function sumGroup(){return GROUPS.filter(function(g){return g[3].indexOf("sum")>-1})[0][0]}
document.addEventListener("click",function(e){if(!HUM)return;var b=e.target.closest&&e.target.closest("#gtabs button,#subtabs button");if(!b)return;if(b.dataset.g===sumGroup()||b.dataset.p==="sum")return;e.stopPropagation();e.preventDefault()},true);
/* Lleva la pantalla hasta el elemento señalado por un tutorial forzado (2026-12-04, pedido del usuario: que baje sola hasta que se vea el botón): al cambiar de paso, o si el elemento queda fuera de la pantalla, se desplaza suave hasta centrarlo (como al tocar el mapa). Con un margen de 1,2 s para no pelear con el dedo. */
var FSC=0;function fScr(el,key){if(!el||!el.scrollIntoView)return;var r=el.getBoundingClientRect(),off=r.top<50||r.bottom>window.innerHeight-60,ch=HLK!==key;if(ch||(off&&Date.now()-FSC>1200)){HLK=key;FSC=Date.now();el.scrollIntoView({block:"center",inline:"nearest",behavior:"smooth"})}}
function fHint(el,txt,dn){var h=$("taphint");if(!h){h=document.createElement("div");h.id="taphint";h.className="taphint";document.body.appendChild(h)}
 if(!el||!txt){h.hidden=true;return}
 var r=el.getBoundingClientRect(),up=!dn&&r.top>40,off=r.bottom<0||r.top>window.innerHeight||r.right<0||r.left>window.innerWidth;
 h.className="taphint";h.hidden=off;h.textContent=(up?"👇 ":"👆 ")+txt;h.style.left=Math.max(70,Math.min(r.left+r.width/2,window.innerWidth-90))+"px";h.style.top=(up?r.top-34:r.bottom+6)+"px"}
/* TUTORIAL FORZADO DEL BUCLE (2026-12-04, pedido del usuario): tras viajar tocando el mapa (guía `map`), `S.tutLp`=1: se señala «Repetir etapa» → la tarjeta `loopAsk` solo deja «Escoger etapas en el mapa» → hay que tocar las etapas 1, 2 y 3 del mapa → «✅ Listo». Queda el bucle 1-2-3 en marcha (`S.tutLp`=2). Mismo sistema que los otros forzados (`#hfx`, `.ht`, combate parado por `ukOn()`). */
function lpStep(){
 healClear();
 if(document.querySelector(".ovl")){ /* tarjeta «Repetir en bucle» del tutorial: se ilumina su única opción y el cartel apunta ahí (antes: se quedaba el cartel viejo de «Repetir etapa» flotando sobre la tarjeta) */
  var cb=document.querySelector('.ovl .lpo button[data-l="3"]');if(cb){cb.classList.add("tuth","ht");fHint(cb,"Toca «Escoger etapas en el mapa»",1)}else fHint(null);return}
 var el=null,tx="",k="";
 if(hdn()){var bg=GROUPS.filter(function(g){return g[3].indexOf("battle")>-1})[0];el=bg&&document.querySelector('#gtabs button[data-g="'+bg[0]+'"]');tx="Vuelve a Batalla"}
 else if(!RSEL){el=$("tloop");tx="Toca «Repetir etapa»"}
 else{var rest=[1,2,3].filter(function(n){return RSEL.indexOf(n)<0});
  if(rest.length){rest.forEach(function(n){var c=document.querySelector('#map .mn[data-n="'+n+'"]');if(c)c.classList.add("tuth","ht")});el=document.querySelector('#map .mn[data-n="'+rest[0]+'"]');tx="Toca la etapa "+rest[0]+(rest.length>1?" (y la "+rest.slice(1).join(" y la ")+")":"");k="n"+rest[0]}
  else{el=$("rsok");tx="Pulsa «Listo»"}}
 if(el){el.classList.add("tuth","ht");fScr(el,k||tx)}
 fHint(el,tx)}
function healTick(){
 clearTimeout(HTT);if(fgOn()&&!document.querySelector(".ovl"))fScr($("map"),"map");if((HTUT||HUM||ukOn())&&!HFXR){HFXR=1;hfxLoop()}
 if(!S.tutSk&&!skPending()&&kuroLearned().length)S.tutSk=3; /* quien ya tiene habilidades no necesita la guía */
 if(S.tutSk===1&&trHas(26,"bleed")){S.tutSk=3;dirty=true} /* Tajo sangrante desbloqueado: fin de la guía (ya no se fuerza lanzarla; antes sí, cambiado el 2026-12-04 a petición del usuario) */
 if(S.tutSk===1&&!$("p-sk").hidden&&skNode===bleedNode()&&!document.querySelector(".ovl")&&$("trv")&&!document.querySelector('.skc button[data-a="tgo"],.skc button[data-a="tunl"]')){S.tutSk=3;dirty=true;log("No se puede guiar el desbloqueo (faltan puntos): elige tú las mejoras del árbol.")} /* seguridad: si el camino hasta Tajo sangrante no se puede pagar, se suelta la pantalla */
 if(S.tutLp===1&&S.lpR&&S.loop&&!RSEL&&[1,2,3].every(function(n){return S.route.indexOf(n)>-1})){S.tutLp=2;dirty=true;healClear();fHint(null);var tcl=$("tutc");tcl.innerHTML="¡Bucle activado! Las etapas 1, 2 y 3 se repiten solas. Toca «Bucle» para pararlo.";tcl.hidden=false;ST(function(){tcl.hidden=true},4500);log("🔁 ¡Has aprendido el bucle por trayecto!")}
 if(lpOn()&&!HTUT&&!HUM)lpStep();
 if(ukOn()&&!HTUT&&!HUM){tutPause=true;HUKP=1}else if(HUKP&&!HTUT&&!HUM){HUKP=0;tutPause=false}
 HTT=ST0(healTick,250); /* no se apaga nunca (2026-12-04): las guías forzadas de después (barra de etapas, bucle) también lo necesitan */
 if(HTUT){healStep();return}
 if(HUM){if(!sumPending()){HUM=0;healClear();tutPause=false;S.tutSum=1;dirty=true;if(S.tutCs===0)guide("skc");render();return}
  tutPause=true;healClear();if(!$("p-sum").hidden&&!document.querySelector(".ovl"))$("sc").classList.add("tuth","ht");return}
 if(!HUM&&S.tutHeal===2&&sumPending()&&S.best<=1&&S.own[26]&&S.hero&&!TCW&&!INC&&!document.querySelector(".ovl")){HUM=1;tutPause=true;guide("sum");dirty=true;render();return}
 if(!S.tutCard&&S.tutCrit&&S.hero&&S.own[26]&&!TCW&&!hdn()&&!document.querySelector(".ovl")&&$("tutc").hidden){cardTut();return}
 if(!S.tutCard||!S.tutCrit||!S.own[26]||!S.hero||TCW||vict||lose||INC||hdn()||busy||tutPause||cmdFor!==null||eHP<=0||team().indexOf(26)<0||!alive(26)||!elOf(26)||document.querySelector(".ovl")||!$("tutc").hidden)return;
 if(!S.tutHeal){HMODE="h";HID=26;HTUT=1;tutPause=true;S.items.potion=Math.max(1,S.items.potion||0);HTUTN=S.items.potion;dirty=true;
  healHit(26,.35);YB[26]=Math.max(YB[26]||0,1);
  log("💥 "+CH[26][0]+" recibe un golpe. ¡Cúralo con una poción!");render();healStep();return}
 var cid=S.tutCs===0&&S.tutHeal===2&&S.pulls>0&&!gcur()?comps().filter(function(i){return alive(i)&&eqSk(i).length&&elOf(i)})[0]:undefined;
 if(cid!==undefined){HMODE="s";HID=cid;HUSED=0;HTUT=1;tutPause=true;YB[cid]=Math.max(YB[cid]||0,ybMax(cid));if(cid===25&&!anyHurt())healHit(26,.6);dirty=true;log("✦ ¡Lanza la habilidad de "+CH[cid][0].split(" ")[0]+"!");render();healStep()}}
/* Mini tutorial del crítico (2026-11-30): mientras no se aprenda (S.tutCrit), el ataque del protagonista PARA el combate (TCW, ver tick): el aro se cierra despacio, se queda quieto y espera el toque; entonces ataca con crítico seguro. Un toque antes de cerrarse no penaliza. (Antes: cámara lenta, máximo 3 intentos y luego no salía más.) */
function tutCritStart(go){
 var f=C($("foe")),r=document.createElement("div"),ms=1400;r.className="crcue";r.style.left=f.x+"px";r.style.top=f.y+"px";r.style.animationDuration=ms+"ms";$("fx").appendChild(r);syncAnim();
 TCW={r:r,t:performance.now()+ms/SPD-250,go:go};
 $("aw").classList.add("slowmo");$("tutc").innerHTML="👆 ¡Toca la arena justo cuando el aro dorado llegue al círculo blanco del centro!";$("tutc").hidden=false;
}
function tutCritEnd(){
 if(!TCW)return;TCW.r.remove();TCW=null;$("aw").classList.toggle("slowmo",cmdFor!==null);$("tutc").hidden=true;
}
function tutCritTap(){
 var w=TCW;if(performance.now()<w.t){var f=C($("foe"));mk("fxp","¡Espera!",{x:f.x,y:f.y-30},"#9aa7ff",600);return}
 tutCritEnd();w.go();
}
function critMult(){return 1+(st(curAtk).cd+(FOT[curAtk]>0?FOC_CD:0))/100}
function critReady(){return performance.now()>=CR.lock}
/* PROBABILIDAD DE CRÍTICO: cada ataque normal de un personaje con crítico (protagonista y Valerius) tiene st(id).cr % de que aparezca el aro del crítico (quick time event). Mientras no se aprenda el tutorial, el del protagonista sale siempre. */
function critRoll(id){return critReady()&&((id===26&&!S.tutCrit)||Math.random()*100<(FOT[id]>0?Math.max(FOC_P,st(id).cr):st(id).cr))}
function critArm(delay){
 if(!critReady()||hdn())return false;
 var n=performance.now(),w={t:n+delay/SPD,tapped:false,used:false,m:critMult()};CR.win=w;
 var f=C($("foe")),r=document.createElement("div");r.className="crcue";r.style.left=f.x+"px";r.style.top=f.y+"px";r.style.animationDuration=delay+"ms";$("fx").appendChild(r);syncAnim();
 ST(function(){r.remove()},delay+240);
 ST(function(){if(CR.win===w)CR.win=null},delay+500);
 return true;
}
function showCrit(d){
 if(!S.tutCrit){S.tutCrit=1;dirty=true;$("tutc").innerHTML="¡Genial! Eso es un golpe crítico: hace mucho más daño.";$("tutc").hidden=false;ST(function(){$("tutc").hidden=true},2200)}
 var f=C($("foe"));
 mk("dmg big","¡CRÍTICO!",{x:Math.min(Math.max(f.x,130),$("arena").clientWidth-130),y:Math.max(60,f.y-70)},null,1100);
 mk("burst","✦",f,"#ffd870",700);
 A($("foe"),[{filter:"none"},{filter:"brightness(3)"},{filter:"none"}],260);
 A($("arena"),[{translate:"0 0"},{translate:"-4px 2px"},{translate:"4px -2px"},{translate:"0 0"}],220);
}
function critLate(w){
 w.used=true;var extra=CR.last.d*(CR.last.w.m-1);eHP-=extra;
 impact("lunge","#ffd870","✦",extra);showCrit(extra);
 if(eHP<=0&&!vict)win();render();
}
function critTap(){
 if(vict||lose||hdn())return;
 if(TCW){tutCritTap();return}
 if(DG.win&&!DG.win.used){dodgeTap();return}
 var n=performance.now(),w=CR.win;
 if(!w||w.used||w.tapped||n<CR.lock)return;
 if(n>=w.t-230&&n<=w.t+140){
  if(n<=w.t)w.tapped=true;else if(CR.last&&CR.last.w===w)critLate(w);
  return;
 }
 CR.lock=n+1400;
 var f=C($("foe"));mk("fxp","Fallo",{x:f.x,y:f.y-30},"#9aa7ff",600);
}
function partyDown(e){
 var c=e.target.closest(".pc.comp[data-id]");if(!c||(e.button&&e.button>0))return;
 drag={c:c,id:+c.dataset.id,x:e.clientX,y:e.clientY,on:false,pid:e.pointerId,tg:-1};
 drag.t=setTimeout(function(){
  if(!drag)return;drag.on=true;drag.c.classList.add("drag");
  try{drag.c.setPointerCapture(drag.pid)}catch(x){}
  if(navigator.vibrate)try{navigator.vibrate(15)}catch(x){}
 },320);
}
function dragSlot(x,y){
 var cs=[].slice.call($("team").querySelectorAll(".pc.comp")),best=0,bd=1e9;
 cs.forEach(function(c,i){var r=c.getBoundingClientRect(),d=Math.abs(x-(r.left+r.width/2))+Math.abs(y-(r.top+r.height/2))*.3;if(d<bd){bd=d;best=i}});
 return Math.min(best,comps().length-1);
}
function partyMove(e){
 if(!drag)return;
 if(!drag.on){if(Math.abs(e.clientX-drag.x)>10||Math.abs(e.clientY-drag.y)>10){clearTimeout(drag.t);drag=null}return}
 if(e.cancelable)e.preventDefault();
 drag.c.style.transform="translate("+(e.clientX-drag.x)+"px,"+(e.clientY-drag.y)+"px) scale(1.07)";
 var tg=dragSlot(e.clientX,e.clientY);
 if(tg!==drag.tg){drag.tg=tg;[].forEach.call($("team").querySelectorAll(".pc.comp"),function(c,i){c.classList.toggle("droptgt",i===tg&&c!==drag.c)})}
}
function partyUp(e){
 if(!drag)return;clearTimeout(drag.t);
 var d=drag;drag=null;
 if(!d.on)return;
 var tg=dragSlot(e.clientX,e.clientY),ids=comps(),from=ids.indexOf(d.id);
 dragEnd=Date.now()+250;
 d.c.classList.remove("drag");d.c.style.transform="";
 [].forEach.call($("team").querySelectorAll(".pc"),function(c){c.classList.remove("droptgt")});
 if(from>-1&&tg!==from){ids.splice(from,1);ids.splice(tg,0,d.id);S.team=(S.team.indexOf(26)>-1?[26]:[]).concat(ids);partyKey="";arenaKey="";dirty=true;save();log("Equipo reordenado.")}
 render();
}
/* ===== Inventario y equipo del protagonista ===== */
var MGIM=[].concat.apply([],Object.keys(MGP).map(function(k){return MGP[k].map(function(f){var i=new Image();i.src=f.u;return i})})),VXIM=Object.keys(VX).map(function(k){var i=new Image();i.src=VX[k].u;return i}),VMIM=Object.keys(VIMG).map(function(k){var i=new Image();i.src=VIMG[k];return i}),LNIM=LN.run.concat(LN.atk.map(function(f){return f.u})).map(function(u){var i=new Image();i.src=u;return i}); /* precarga: si la imagen no ha cargado cuando el personaje oculta su dibujo de reposo, desaparece un instante (2026-12-01) */
var ICIM=Object.keys(IC).map(function(k){var i=new Image();i.src=IC[k];return i});
/* EMOJI → ICONO PROPIO AUTOMÁTICO (2026-12-01, pedido del usuario: poner los iconos que faltan): un MutationObserver cambia por su imagen (`IC`) los emojis SIN AMBIGÜEDAD que aparecen en cualquier texto del juego (menús, popups, log, tutoriales…), también los de textos nuevos. Quedan como emoji los ambiguos (⚡ 🧪 🔥 🔵 ✨ ★ ☆ 👆 flechas…), que suelen ser provisionales (ver docs/arte.md). No toca <option>, <textarea>, <script>, <style> ni atributos (title/aria-label). */
var EMI={"🔒":"lock","🚩":"flag","🔷":"shard","🌠":"ascstone","🗺":"map","🛍":"shop","🏆":"trophy","❗":"warn","⚠":"warn","✔":"ok","✅":"ok","✓":"ok","✖":"close","✕":"close","🔄":"swap","🎁":"reward","💰":"gold","🤖":"auto","🧙":"npc","🏰":"raid","🎒":"bag","🔮":"summon","📖":"book","📊":"stats","💾":"save","⚙":"more","❓":"help","❔":"help","📰":"news","🌟":"skills","💠":"gem","🐾":"pet","🔨":"workshop","🪓":"wood","🪵":"wood","💎":"ore","🦷":"fang_wolf","🪶":"phoenix","🩸":"st_bleed","☠":"st_poison","💫":"st_stun","🌑":"shadow","❄":"ice","🌩":"lightning","💥":"critdmg","🎯":"crit","⭐":"star","📜":"quest","📿":"eq_pendant","💍":"eq_ring","🥋":"eq_chest","👖":"eq_legs","🦿":"eq_legs","🥾":"eq_boots","👢":"eq_boots","🧤":"eq_gloves","🪖":"eq_helm","🗡":"atk","⚔":"battle","❤":"hp","🛡":"def","👥":"chars","🧱":"ore","💀":"boss"},
 EMF=Object.keys(EMI).reduce(function(a,k){a.push(k+"\uFE0F",k);return a},[]).concat(["⛏\uFE0F","⛏"]),
 EMX=new RegExp(EMF.sort(function(a,b){return b.length-a.length}).join("|"),"g");
function emoId(m){var k=m.replace(/\uFE0F/g,"");if(k==="⛏")return m.length>1?"farm":"ore";return EMI[k]}
function emoScan(root){
 if(!root||!root.nodeType)return;var r0=root.nodeType===3?root.parentNode:root;if(!r0)return;var w=document.createTreeWalker(r0,NodeFilter.SHOW_TEXT,null),list=[],n; /* texto ya quitado de la página (sin padre): nada que hacer */
 if(root.nodeType===3)list.push(root);else while((n=w.nextNode()))list.push(n);
 list.forEach(function(n){var p=n.parentNode;if(!p||/^(OPTION|TEXTAREA|SCRIPT|STYLE|TITLE)$/.test(p.nodeName))return;var t=n.nodeValue;EMX.lastIndex=0;if(!EMX.test(t))return;
  var f=document.createDocumentFragment(),last=0,m;EMX.lastIndex=0;
  while((m=EMX.exec(t))){var id=emoId(m[0]);if(!IC[id])continue;f.appendChild(document.createTextNode(t.slice(last,m.index)));var i=document.createElement("img");i.className="ic";i.alt="";i.src=IC[id];f.appendChild(i);last=m.index+m[0].length}
  if(!last)return;f.appendChild(document.createTextNode(t.slice(last)));p.replaceChild(f,n)})}
function emoStart(){emoScan(document.body);new MutationObserver(function(ms){ms.forEach(function(m){if(m.type==="characterData")emoScan(m.target);else[].forEach.call(m.addedNodes,function(x){if(x.nodeType===1||x.nodeType===3)emoScan(x)})})}).observe(document.body,{childList:true,subtree:true,characterData:true})}
var HEI=HE.idle.concat(HE.combat).map(function(u){var i=new Image();i.src=u;return i}),HSEQ=[0,1,2,3,2,1];
function hcbIdx(e){return HSEQ[Math.floor(clk(e)/230)%HSEQ.length]}
var SLOTS=[["casco","Casco","🪖"],["peto","Peto","🥋"],["piernas","Piernas","👖"],["botas","Botas","🥾"],["guantes","Guantes","🧤"],["anillo1","Anillo","💍"],["anillo2","Anillo","💍"],["colgante","Colgante","📿"],["pendientes","Pendientes","✨"],["arma","Arma","🗡️"]],
 TN={arma:"Arma",casco:"Casco",peto:"Peto",piernas:"Piernas",botas:"Botas",guantes:"Guantes",anillo:"Anillo",colgante:"Colgante",pendientes:"Pendientes"},
 EQ={ /* plantilla id:[nombre,tipo,icono,rareza 0-4,nivel de armamento]; las stats de cada pieza real salen al azar (ver rollPiece) */
  capucha:["Capucha de tela","casco","🪖",0,5],casco_hierro:["Casco de hierro","casco","⛑️",1,10],
  peto_cuero:["Peto de cuero","peto","🥋",0,5],peto_hierro:["Peto de hierro","peto","🛡️",1,10],
  pant_cuero:["Pantalones de cuero","piernas","👖",0,5],pant_hierro:["Grebas de hierro","piernas","🦿",1,10],
  botas_cuero:["Botas de cuero","botas","🥾",0,5],botas_hierro:["Botas de hierro","botas","👢",1,10],
  guantes_cuero:["Guantes de cuero","guantes","🧤",0,5],guantes_hierro:["Guantes de hierro","guantes","🥊",1,10],
  anillo_cobre:["Anillo de cobre","anillo","💍",0,5],anillo_plata:["Anillo de plata","anillo","💍",2,32],
  colgante_cristal:["Colgante de cristal","colgante","📿",3,36],pend_jade:["Pendientes de jade","pendientes","✨",2,32],
  katana_ent:["Katana de entrenamiento","arma","🗡️",0,5],katana_hierro:["Katana de hierro","arma","🗡️",1,10],katana_colmillo:["Katana de colmillo","arma","🗡️",2,32],
  katana_alfa:["Katana del alfa","arma","⚔️",3,36],filo_bestia:["Rompecráneos","arma","⚔️",4,40],
  baston_ent:["Bastón de entrenamiento","arma","⚕️",0,5],baston_roble:["Bastón de roble","arma","⚕️",1,10],baston_colmillo:["Bastón de colmillo","arma","⚕️",2,32],
  peto_jabali_alfa:["Peto del Jabalí alfa","peto","🥋",3,36],yelmo_jabali_alfa:["Yelmo del Jabalí alfa","casco","🪖",3,36],
  grebas_clan:["Grebas del Clan","piernas","🦿",2,32],botas_clan:["Botas del Clan","botas","👢",2,32],guantes_clan:["Guantes del Clan","guantes","🧤",2,32],
  /* COMPLETAR AZULES Y MORADAS (2026-12-02, pedido del usuario): TODOS los tipos de pieza tienen una azul y una morada fabricables, para equiparse con lo azul antes de pasar a lo morado. */
  casco_clan:["Casco del Clan","casco","⛑️",2,32],peto_clan:["Peto del Clan","peto","🛡️",2,32],colgante_ambar:["Colgante de ámbar","colgante","📿",2,32],
  baston_alfa:["Bastón del alfa","arma","⚕️",3,36],baston_bestia:["Cetro de Demon","arma","⚕️",4,40],grebas_jabali_alfa:["Grebas del Jabalí alfa","piernas","🦿",3,36],botas_lobo_alfa:["Botas del Lobo alfa","botas","👢",3,36],guantes_lobo_alfa:["Guantes del Lobo alfa","guantes","🧤",3,36],anillo_onix:["Anillo de ónix","anillo","💍",3,36],pend_opalo:["Pendientes de ópalo","pendientes","✨",3,36]},
 invSel=null,invKey="",invLast={id:0,t:0},invPop="pt";
/* Equipo de las misiones de Orin: 6 escalones (nivel de armamento, rareza) × 9 huecos, generado aquí. EQ[id][5]=1 lo marca como pieza de misión (no se fabrica). Los dos últimos escalones (Nv 25 y 30) son AZULES: Orin acaba dando lo más cercano al nivel 30, que es el máximo de las azules (no se pueden subir más). Moradas y legendarias (nivel 31+) solo se fabrican. (Antes: 25 y 30 eran verdes; cambiado el 2026-11-30 porque el máximo verde es 20.) */
var QT=[[5,0],[10,0],[15,1],[20,1],[25,2],[30,2]],QTY=[["arma","Katana","🗡️"],["casco","Casco","🪖"],["peto","Peto","🥋"],["piernas","Pantalones","👖"],["botas","Botas","🥾"],["guantes","Guantes","🧤"],["anillo","Anillo","💍"],["colgante","Colgante","📿"],["pendientes","Pendientes","✨"]];
QT.forEach(function(t,i){QTY.forEach(function(y){EQ["q"+i+"_"+y[0]]=[y[1]+" del Errante",y[0],y[2],t[1],t[0],1]})});
/* ===== Materiales, drops y crafteo ===== */
/* MAT[id] = [nombre, icono, precio de venta, rareza 0-4, descripción]. Madera y mineral vienen del farmeo (S.mats.wood/ore); el resto, de los enemigos. */
var MAT={wood:["Madera","🪵",20,0,"Se consigue talando con el protagonista (Farmeo)."],ore:["Mineral","💎",24,0,"Se consigue minando con el protagonista (Farmeo)."],
 colmillo_lobo:["Colmillo de lobo","🦷",24,0,"Lo sueltan los lobos."],piel_lobo:["Piel de lobo","🟫",20,0,"Lo sueltan los lobos."],
 colmillo_jabali:["Colmillo de jabalí","🐗",28,0,"Lo sueltan los jabalíes."],cuero_jabali:["Cuero de jabalí","🟤",24,0,"Lo sueltan los jabalíes."],
 ala_murcielago:["Ala de murciélago","🦇",24,0,"La sueltan los murciélagos."],escama_serpiente:["Escama de serpiente","🐍",32,1,"La sueltan las serpientes."],
 seda_arana:["Seda de araña","🕸️",32,1,"La sueltan las arañas."],garra_oso:["Garra de oso","🐻",40,1,"La sueltan los osos."],
 gel_limo:["Gel de limo","🟢",20,0,"Lo sueltan los limos."],polvora:["Ceniza ardiente","🔥",32,1,"La sueltan las llamaradas."],ectoplasma:["Ectoplasma","👻",40,1,"Lo sueltan los fantasmas."],
 piedra_mejora:["Piedra de Ascensión","🌠",0,2,"Piedra de mejora: se utiliza para mejorar el equipo. La sueltan todos los monstruos, pero en poca cantidad."],
 esquirla:["Esquirla arcana","🔷",0,2,"Fragmento de energía cristalizada."],
 colmillo_alfa:["Colmillo del Lobo alfa","🌙",500,3,"Muy raro. Solo lo suelta el Lobo alfa."],colmillo_jabali_alfa:["Colmillo del Jabalí alfa","🐗",500,3,"Muy raro. Solo lo suelta el Jabalí alfa."],ala_murcielago_alfa:["Ala de murciélago alfa","🦇",500,3,"Muy rara. Solo la suelta el Murciélago alfa."],nucleo_bestia:["Núcleo de la Bestia","💠",1200,4,"Rarísimo. Solo lo suelta la Bestia invocada."],
 escama_dragon:["Escama de dragón","🐉",600,3,"Rara. La suelta el Dragón."],nucleo_golem:["Núcleo de gólem","🗿",600,3,"Raro. Lo suelta el Gólem."],tentaculo:["Tentáculo de kraken","🦑",600,3,"Raro. Lo suelta el Kraken."],
 acero_clan:["Acero del Clan","🔩",60,1,"Lo sueltan los enemigos del Clan Musaäshi (a partir de la etapa 31). Con 50 se funde un Sello del Clan."],sello_clan:["Sello del Clan","📜",2400,3,"Raro. Lo sueltan los jefes del Clan Musaäshi. También se funde con 50 de Acero del Clan."]},
 MATK=Object.keys(MAT),
 /* Drops por enemigo (clave = k de foeOf): [material, probabilidad por victoria]. n = normales, b = jefes. */
 MD={n:{0:[["gel_limo",.3]],1:[["ala_murcielago",.3]],2:[["colmillo_lobo",.3],["piel_lobo",.25]],5:[["colmillo_lobo",.3],["piel_lobo",.25]],3:[["polvora",.3]],4:[["ectoplasma",.25]],6:[["colmillo_jabali",.3],["cuero_jabali",.25]],7:[["escama_serpiente",.3]],8:[["seda_arana",.3]],9:[["garra_oso",.25]]},
  b:{0:[["escama_dragon",.25]],1:[["nucleo_golem",.05]],2:[["tentaculo",.05]],3:[["colmillo_alfa",.05],["colmillo_lobo",.6],["piel_lobo",.5]],5:[["colmillo_jabali_alfa",.05],["colmillo_jabali",.6],["cuero_jabali",.5]],4:[["nucleo_bestia",.04],["garra_oso",.5],["cuero_jabali",.5]],6:[["ala_murcielago_alfa",.05],["ala_murcielago",.6]]}}, /* jefe 6 = Murciélago alfa (etapa 35): Ala de murciélago alfa (material propio, 5 %, como los otros alfa) + alas normales */
 /* Drops extra SOLO en la zona 2 en adelante (enemigos de nivel > 30). Con ellos se fabrican las piezas azules, moradas y legendarias (nivel de armamento > 30). */
 ZD={n:[["acero_clan",.25]],b:[["acero_clan",.25],["sello_clan",.05]]}, /* 2026-12-04 (pedido del usuario): los jefes del Clan (también los alfa) sueltan TAMBIÉN Acero del Clan, igual que los normales (antes solo Sello); Sello bajado de 15 % a 5 %, igual que el objeto propio de cada alfa */
 /* Recetas: [pieza, {material:cantidad}] agrupadas por tipo. Craftear es instantáneo. */
 RCP=[["katana_colmillo",{ore:20,colmillo_lobo:8,colmillo_jabali:4,acero_clan:10}],["katana_alfa",{ore:30,colmillo_alfa:2,colmillo_lobo:6,piel_lobo:4,acero_clan:20,sello_clan:1}],["filo_bestia",{nucleo_bestia:2,colmillo_alfa:3,ore:120,garra_oso:30,colmillo_lobo:40,piel_lobo:30,colmillo_jabali:30,cuero_jabali:30,acero_clan:60,sello_clan:3}],
  
  
  
  
  
  ["anillo_plata",{ore:12,escama_serpiente:4,seda_arana:3,acero_clan:10}],
  ["colgante_cristal",{nucleo_bestia:1,seda_arana:6,ore:15,acero_clan:20,sello_clan:1}],["pend_jade",{ala_murcielago:5,garra_oso:3,ore:8,acero_clan:10}],
  ["peto_jabali_alfa",{colmillo_jabali_alfa:2,cuero_jabali:10,ore:30,acero_clan:20,sello_clan:1}],["yelmo_jabali_alfa",{colmillo_jabali_alfa:1,cuero_jabali:6,ore:20,acero_clan:15,sello_clan:1}],
  ["grebas_clan",{ore:16,cuero_jabali:6,seda_arana:3,acero_clan:10}],["botas_clan",{ore:12,piel_lobo:6,escama_serpiente:3,acero_clan:10}],["guantes_clan",{ore:12,cuero_jabali:5,gel_limo:3,acero_clan:10}]];
/* PIEDRA DE MEJORA (2026-11-30): la sueltan TODOS los monstruos, poca cantidad: normales PDM_N por victoria, jefes PDM_B (10 %) y 1 segura SOLO la primera vez que vences a cada jefe (ver dropItems); antes siempre 1 y se farmeaba sin fin repitiendo un jefe. */
var PDM_N=.12,PDM_B=.2,PDM_I; /* x2 el 2026-12-02 (antes 6 % y 10 %): con la curva nueva de piedras subir equipo era larguísimo */for(PDM_I=0;PDM_I<10;PDM_I++)MD.n[PDM_I]=(MD.n[PDM_I]||[]).concat([["piedra_mejora",PDM_N]]);for(PDM_I=0;PDM_I<7;PDM_I++)MD.b[PDM_I]=(MD.b[PDM_I]||[]).concat([["piedra_mejora",PDM_B]]);
/* Equipo de crafteo de NIVEL 30 (verde) con materiales de la Selva (todo antes del Clan): para completar un set de nivel 30 con lo que no te dio Orin. Las azules, moradas y legendarias (nivel > 30) piden materiales del Clan. */
var F30=[["arma","Katana de la Selva","🗡️",{ore:30,colmillo_lobo:8,colmillo_jabali:6,colmillo_alfa:1}],["casco","Casco de la Selva","🪖",{ore:18,cuero_jabali:6,ala_murcielago:4}],["peto","Peto de la Selva","🥋",{ore:24,cuero_jabali:8,piel_lobo:8,escama_serpiente:4}],["piernas","Grebas de la Selva","🦿",{ore:20,cuero_jabali:6,piel_lobo:6,seda_arana:3}],["botas","Botas de la Selva","👢",{ore:16,piel_lobo:6,cuero_jabali:4,gel_limo:4}],["guantes","Guantes de la Selva","🧤",{ore:14,piel_lobo:5,cuero_jabali:4,seda_arana:3}],["anillo","Anillo de la Selva","💍",{ore:14,escama_serpiente:5,seda_arana:4,garra_oso:2}],["colgante","Colgante de la Selva","📿",{ore:20,escama_serpiente:4,garra_oso:4,colmillo_alfa:1}],["pendientes","Pendientes de la Selva","✨",{ore:14,ala_murcielago:6,garra_oso:3,gel_limo:4}]];
F30.forEach(function(f){EQ["f30_"+f[0]]=[f[1],f[0],f[2],1,30];RCP.push(["f30_"+f[0],f[3]])});
/* BASTONES (2026-12-02): armas de Lyra y de futuros personajes con bastón. Mismo hueco «arma», otra clase (`wcl`). */
RCP.push(["casco_clan",{ore:12,cuero_jabali:5,ala_murcielago:3,acero_clan:10}],["peto_clan",{ore:20,cuero_jabali:8,piel_lobo:6,escama_serpiente:3,acero_clan:12}],["colgante_ambar",{ore:14,gel_limo:3,garra_oso:3,acero_clan:10}],
 ["baston_alfa",{ore:30,wood:25,ala_murcielago_alfa:1,colmillo_alfa:2,colmillo_lobo:6,piel_lobo:4,acero_clan:20,sello_clan:1}],["grebas_jabali_alfa",{colmillo_jabali_alfa:1,cuero_jabali:8,ore:24,acero_clan:15,sello_clan:1}],["botas_lobo_alfa",{colmillo_alfa:1,piel_lobo:8,ore:18,acero_clan:15,sello_clan:1}],["guantes_lobo_alfa",{colmillo_alfa:1,piel_lobo:6,ala_murcielago:4,ore:18,acero_clan:15,sello_clan:1}],["anillo_onix",{colmillo_alfa:1,ore:14,gel_limo:4,seda_arana:3,acero_clan:15,sello_clan:1}],["pend_opalo",{colmillo_jabali_alfa:1,ala_murcielago:6,garra_oso:4,ore:14,acero_clan:15,sello_clan:1}],
 ["baston_roble",{wood:20,ore:8}],["baston_colmillo",{ore:20,wood:15,colmillo_lobo:8,colmillo_jabali:4,acero_clan:10}],["baston_bestia",{ala_murcielago_alfa:2,ala_murcielago:30,nucleo_bestia:2,colmillo_alfa:3,ore:120,garra_oso:30,colmillo_lobo:40,piel_lobo:30,colmillo_jabali:30,cuero_jabali:30,acero_clan:60,sello_clan:3}]);
/* MADERA EN LAS RECETAS (2026-12-01, pedido del usuario; antes la madera solo se vendía): mangos de las armas y armazón de la ropa. Las joyas (anillos, colgantes, pendientes) no llevan. */
/* LEGENDARIAS DEL PROTAGONISTA (2026-12-02, pedido del usuario: «para la etapa 50 el protagonista full legendario»; nombres PROVISIONALES puestos por Claude, el usuario los cambiará): las 8 piezas que faltaban (casco, peto, piernas, botas, guantes, anillo, colgante, pendientes); se hacen con Escama de dragón (jefe 40; su botín subió del 5 % al 25 % para esto), materiales de los jefes alfa, Acero y Sellos del Clan. Usan el icono de su tipo de pieza. */
EQ.yelmo_dragon=["Yelmo de escamas de dragón","casco","🪖",4,40];EQ.coraza_dragon=["Coraza del Dragón","peto","🛡️",4,40];EQ.grebas_dragon=["Grebas del Dragón","piernas","🦿",4,40];EQ.botas_ala=["Botas del Ala Negra","botas","👢",4,40];EQ.guanteletes_dragon=["Guanteletes del Dragón","guantes","🧤",4,40];EQ.anillo_caido=["Anillo del Ángel Caído","anillo","💍",4,40];EQ.colgante_requiem=["Colgante del Réquiem","colgante","📿",4,40];EQ.pend_sombra=["Pendientes de Sombra","pendientes","✨",4,40];
RCP.push.apply(RCP,[["yelmo_dragon",{escama_dragon:2,colmillo_jabali_alfa:1,cuero_jabali:40,ore:120,acero_clan:60,sello_clan:2}],["coraza_dragon",{escama_dragon:3,colmillo_jabali_alfa:2,cuero_jabali:50,ore:150,acero_clan:60,sello_clan:3}],["grebas_dragon",{escama_dragon:2,colmillo_jabali_alfa:1,piel_lobo:40,ore:120,acero_clan:60,sello_clan:2}],["botas_ala",{escama_dragon:2,ala_murcielago_alfa:2,ala_murcielago:50,ore:105,acero_clan:60,sello_clan:2}],["guanteletes_dragon",{escama_dragon:2,colmillo_alfa:2,piel_lobo:40,ore:105,acero_clan:60,sello_clan:2}],["anillo_caido",{escama_dragon:1,colmillo_alfa:2,seda_arana:30,ore:75,acero_clan:60,sello_clan:2}],["colgante_requiem",{escama_dragon:1,nucleo_bestia:1,ala_murcielago_alfa:1,gel_limo:40,ore:75,acero_clan:60,sello_clan:2}],["pend_sombra",{escama_dragon:1,ala_murcielago_alfa:1,garra_oso:30,ore:75,acero_clan:60,sello_clan:2}]]);
var WOODC={f30_arma:12,f30_casco:6,f30_peto:6,f30_piernas:6,f30_botas:6,f30_guantes:6,katana_colmillo:15,katana_alfa:25,filo_bestia:120,baston_bestia:120,yelmo_dragon:45,coraza_dragon:60,grebas_dragon:45,botas_ala:45,guanteletes_dragon:45,peto_jabali_alfa:10,yelmo_jabali_alfa:10,grebas_clan:10,botas_clan:10,guantes_clan:10,casco_clan:10,peto_clan:10,grebas_jabali_alfa:10,botas_lobo_alfa:10,guantes_lobo_alfa:10};
RCP.forEach(function(r){if(WOODC[r[0]])r[1].wood=WOODC[r[0]]});
/* Sustituir emojis por iconos propios en los datos (solo si hay icono) */
(function(){
 var M={wood:"wood",ore:"ore",colmillo_lobo:"fang_wolf",piel_lobo:"pelt_wolf",colmillo_jabali:"fang_boar",cuero_jabali:"hide_boar",ala_murcielago:"wing_bat",escama_serpiente:"scale_snake",seda_arana:"silk_spider",garra_oso:"claw_bear",gel_limo:"gel_slime",polvora:"ash",ectoplasma:"ecto",piedra_mejora:"ascstone",esquirla:"shard",colmillo_alfa:"fang_alpha",colmillo_jabali_alfa:"fang_boar_alpha",nucleo_bestia:"core_beast",escama_dragon:"scale_dragon",nucleo_golem:"core_golem",tentaculo:"tentacle",acero_clan:"steel_clan",sello_clan:"seal_clan"};
 Object.keys(M).forEach(function(k){if(MAT[k])MAT[k][1]=ic(M[k])||MAT[k][1]});
 var G={escudo:"shield",relampago:"lightning",hielo:"ice",foco:"focus",prisa:"haste"}; /* reflejos: sin icono (el de la hoja salió como una bota): se queda el 🔵 provisional */
 Object.keys(G).forEach(function(k){if(MG[k])MG[k].ic=ic(G[k])||MG[k].ic});
 var T={arma:"eq_weapon",casco:"eq_helm",peto:"eq_chest",piernas:"eq_legs",botas:"eq_boots",guantes:"eq_gloves",anillo:"eq_ring",colgante:"eq_pendant",pendientes:"eq_earrings"};
 Object.keys(EQ).forEach(function(k){var i=/^baston_/.test(k)?null:ic(T[EQ[k][1]]);if(i)EQ[k][2]=i}); /* los bastones NO usan el icono de la katana (2026-12-02): se quedan con su emoji provisional */
 SLOTS.forEach(function(d){var i=ic(T[d[0].replace(/\d/,"")]);if(i)d[2]=i});})();
/* NIVEL MÁXIMO POR RAREZA (orden del usuario, 2026-11-30): RLV[rareza]=[mínimo,máximo]. Blanca 1-10, verde 11-20, azul 21-30, morada 31-40, legendaria 41-50. Las piezas que se fabrican (o vienen de una recompensa fija) nacen en el MÍNIMO de su rareza y luego subirán hasta el máximo (sistema de subida: PENDIENTE). Las demás se quedan dentro del rango. CRAFTED = ids fabricables/de recompensa fija: no salen como botín al azar de las misiones. */
var RLV=[[1,10],[11,20],[21,30],[31,40],[41,50]],CRAFTED={};
RCP.forEach(function(r){CRAFTED[r[0]]=1});QS.forEach(function(q){if(q.rw)q.rw.forEach(function(id){CRAFTED[id]=1})});
Object.keys(EQ).forEach(function(k){var e=EQ[k],r=RLV[e[3]];e[4]=!e[5]&&CRAFTED[k]?r[0]:Math.min(r[1],Math.max(r[0],e[4]))});
/* PIEZAS SUELTAS POR LOS ENEMIGOS (2026-12-04, pedido del usuario: «para que no todo tenga que ser crafteado y poder romper las que no quiera y sacar más piedras»). Probabilidad POR VICTORIA `PZD[zona]` = [rareza, prob.]: Selva (etapas 1-30) verde .3 % y azul .06 %; Clan (31+) morada .05 %; jefes ×`PZB`=5. Solo cuando ya se ha abierto el equipo (`S.unl.eqp`, que abre la primera misión de Orin). Nacen en el NIVEL MÍNIMO de su rareza (como las fabricadas) con plantillas genéricas `dr<rareza>_<tipo>` / `baston_dr<rareza>` (EQ[id][5]=2: no entran en el sorteo de recompensas de misiones). Combate: `pzDrops`; sin conexión: `pzBulk` (dentro de `matBulk`). Simulador: `PZD`/`PZB` en prog.js. */
var PZD={0:[[1,.003],[2,.0006]],1:[[1,.003],[2,.0006],[3,.0005]]},PZB=5,PZN=0,PZT=[["arma","Katana","🗡️","f"],["baston","Bastón","⚕️","m"],["casco","Casco","🪖","m"],["peto","Peto","🥋","m"],["piernas","Pantalones","👖","mp"],["botas","Botas","🥾","fp"],["guantes","Guantes","🧤","mp"],["anillo","Anillo","💍","m"],["colgante","Colgante","📿","m"],["pendientes","Pendientes","✨","mp"]],PZA={1:"reforzad",2:"templad"};
[1,2,3].forEach(function(r){PZT.forEach(function(t){var g=t[3],ad=r===3?"excelente"+(g.length>1?"s":""):PZA[r]+(g==="f"?"a":g==="m"?"o":g==="fp"?"as":"os");EQ[(t[0]==="baston"?"baston_dr"+r:"dr"+r+"_"+t[0])]=[t[1]+" "+ad,t[0]==="baston"?"arma":t[0],t[2],r,RLV[r][0],2]})});
function pzId(r){var t=PZT[Math.floor(Math.random()*PZT.length)][0];return t==="baston"?"baston_dr"+r:"dr"+r+"_"+t}
function pzDrops(b){var o=[];if(!S.unl.eqp)return o;(PZD[zoneIx(S.stage)]||[]).forEach(function(d){if(Math.random()<d[1]*(b?PZB:1))o.push(pzId(d[0]))});return o}
function pzBulk(k,b){if(!S.unl.eqp)return 0;var n=0;(PZD[zoneIx(S.stage)]||[]).forEach(function(d){var p=d[1]*(b?PZB:1),c=0,i;if(k<=60){for(i=0;i<k;i++)if(Math.random()<p)c++}else c=Math.max(0,Math.round(k*p+Math.sqrt(k*p*(1-p))*gauss()));for(i=0;i<c;i++){S.bag.push(rollPiece(pzId(d[0]),RLV[d[0]][0]));n++}});PZN+=n;return n}
/* Qué enemigo corresponde a cada mascota para mostrar su botín (solo se enseña cuando la mascota está desbloqueada). AL AÑADIR UNA MASCOTA NUEVA: añadir aquí su [tipo, k] (n = normal, b = jefe). */
var PETDROP={lobo:["n",2],jabali:["n",6],alfa:["b",3],murcielago:["n",1],serpiente:["n",7],jabali_alfa:["b",5],bestia:["b",4],arana:["n",8],oso:["n",9],murcielago_alfa:["b",6]};
function petStatTxt(k){var pd=PETDROP[k];if(!pd)return"";var b=pd[0]==="b",f={b:b,k:pd[1],v:false},c=b?FDEF_B[f.k]:FDEF_N[f.k],v=foeVelOf(f),lv=Math.max(1,lvOfStage(S.best||0)),lb=c>=1.2?"alta":c>=.6?"media":"baja";
 return '<div class="dim">Estadísticas del enemigo: 🛡️ defensa <b>'+lb+'</b> (a Nv '+lv+': '+fmt(foeDefAt(f,lv))+' puntos; sube con su nivel) · ⚡ velocidad <b>'+Math.round(v)+'</b> ('+(v>=104?"rápido":v<=96?"lento":"normal")+')</div>'}
function petDropTxt(k){var pd=PETDROP[k],l=pd&&MD[pd[0]][pd[1]];if(!l||!l.length)return"";return '<div class="dim">Botín al derrotarlo: '+l.map(function(d){return MAT[d[0]][1]+' '+MAT[d[0]][0]+' <b>'+(Math.round(d[1]*1000)/10)+'%</b>'}).join(' · ')+'</div>'}
function matDrops(f){if(f.v)return[];var l=(f.b?MD.b:MD.n)[f.k]||[];return zoneIx(S.stage)>=1?l.concat(f.b?ZD.b:ZD.n):l}
function gauss(){return Math.sqrt(-2*Math.log(1-Math.random()))*Math.cos(6.2832*Math.random())}
/* Drops de k victorias seguidas (para el AFK): binomial exacta si son pocas, aproximación normal si son muchas */
function matBulk(k){var o={};pzBulk(k,foeOf(S.stage).b);matDrops(foeOf(S.stage)).forEach(function(d){var n=0,i;if(k<=60){for(i=0;i<k;i++)if(Math.random()<d[1])n++}else n=Math.max(0,Math.round(k*d[1]+Math.sqrt(k*d[1]*(1-d[1]))*gauss()));if(n>0){S.mats[d[0]]=(S.mats[d[0]]||0)+n;o[d[0]]=n}});return o}
function matTxt(o){return Object.keys(o).map(function(k){return MAT[k][0]+" ×"+o[k]}).join(", ")}
function canCraft(c){return Object.keys(c).every(function(m){return (S.mats[m]||0)>=c[m]})}
function craft(id){var rc=RCP.filter(function(x){return x[0]===id})[0];if(!rc||!canCraft(rc[1]))return;
 Object.keys(rc[1]).forEach(function(m){S.mats[m]-=rc[1][m]});var np=rollPiece(id);S.bag.push(np);dirty=true;save();log("Fabricas: "+EQ[id][0]+" ("+eqStat(np)+"). Guardada en la Mochila.");QS.forEach(function(q){if(q.kind==="craft"&&q.item===id&&qs(q).st===1){qs(q).st=2;log("¡Misión «"+q.n+"» cumplida! Vuelve con "+NPCS[q.npc].n+".")}});crKey="";render()}
/* VENTA DE MATERIALES (2026-12-01, pedido del usuario): se vende en CUALQUIER tienda con vendedor (hoy la de Daren: NPCs → Daren → Tienda, y la de Orin: su ventana → «Vender»), eligiendo cuántos (antes: botones «Vender 1» y «Vender todo» en la ficha del material de la Mochila, quitados). `sellQ[id]` = cantidad elegida de cada material. DINERO DEL COMERCIANTE (mecánica pedida por el usuario): cada comerciante `MER[id]` solo puede pagarte hasta `max` oro; lo que paga se descuenta y la caja se RELLENA ENTERA cada día a medianoche (reloj anti-trampa `incDay`; antes se recuperaba poco a poco en 30 min, cambiado por pedido del usuario). Si no le alcanza, solo te compra lo que pueda pagar y hay que esperar al día siguiente. Estado: `S.mer[id]={c:oro,d:día}` (sin entrada o de otro día = lleno). */
var MER={daren:{n:"Daren",max:20000},orin:{n:"Orin",max:10000}},sellQ={},sellKey="";
function merCash(id){var m=MER[id],o=S.mer&&S.mer[id];if(!o||o.d!==incDay())return m.max;return Math.min(m.max,o.c)}
function merSpend(id,g){S.mer=S.mer||{};S.mer[id]={c:Math.max(0,merCash(id)-g),d:incDay()}}
function merHead(id){var m=MER[id],c=Math.floor(merCash(id));return '<div class="mer" data-mh="'+id+'"><div class="dim">💰 '+m.n+' puede pagarte <b>'+fmt(c)+'</b> / '+fmt(m.max)+' oro'+(c<m.max?' · se renueva a medianoche':'')+'</div><div class="bar"><i style="width:'+Math.round(c/m.max*100)+'%;background:var(--gold)"></i></div></div>'}
function sellMax(k,mer){return Math.max(0,Math.min(S.mats[k]||0,Math.floor(merCash(mer)/MAT[k][2])))}
function sellQty(k,mer){return Math.max(1,Math.min(Math.max(1,sellMax(k,mer)),Math.floor(sellQ[k])||1))}
function sellBtnTxt(k,mer){if(sellMax(k,mer)<1)return"Sin oro para comprarte";var q=sellQty(k,mer);return"Vender ×"+q+" · "+fmt(q*MAT[k][2])+" oro"}
function sellMat(id,q,mer){var mx=sellMax(id,mer);if(!MAT[id]||!(MAT[id][2]>0))return"";if(mx<1)return MER[mer].n+" no tiene oro para comprarte ahora. Vuelve más tarde.";q=Math.max(1,Math.min(mx,Math.floor(+q)||1));var g=MAT[id][2]*q;S.mats[id]-=q;S.gil+=g;merSpend(mer,g);dirty=true;save();var msg="Vendes "+q+" × "+MAT[id][0]+" por "+fmt(g)+" oro.";log(msg);invKey="";sellKey="";crKey="";render();return msg}
function sellList(){return Object.keys(S.mats).filter(function(k){return MAT[k]&&MAT[k][2]>0&&(S.mats[k]||0)>0&&k!=="piedra_mejora"})}
function sellRow(k,mer){var m=MAT[k],n=S.mats[k],mx=sellMax(k,mer);sellQ[k]=sellQty(k,mer);
 return '<div class="up sl" data-sm="'+k+'" data-mer="'+mer+'"><div><div style="color:var(--r'+m[3]+')">'+m[1]+' <b>'+m[0]+'</b> <span class="dim">tienes '+n+' · '+m[2]+' oro cada uno</span></div></div><div class="sumrow sq"><button class="btn" data-sq="-10">−10</button><button class="btn" data-sq="-1">−1</button><input type="number" inputmode="numeric" min="1" max="'+n+'" value="'+sellQ[k]+'" data-sin="'+k+'" aria-label="Cantidad a vender"><button class="btn" data-sq="1">+1</button><button class="btn" data-sq="10">+10</button><button class="btn" data-sq="max">Todo</button></div><button class="btn sb" data-ss="'+k+'"'+(mx<1?" disabled":"")+'>'+sellBtnTxt(k,mer)+'</button></div>'}
function sellRows(mer){var l=sellList();return l.length?l.map(function(k){return sellRow(k,mer)}).join(""):'<div class="dim">No tienes materiales que vender.</div>'}
function updSell(){
 var c=$("shops");if(!c||$("npcshop").hidden)return;
 var l=sellList(),key=JSON.stringify(l.map(function(k){return[k,S.mats[k]]}));
 if(key!==sellKey){sellKey=key;c.innerHTML=merHead("daren")+sellRows("daren");return}
 var h=c.querySelector(".mer");if(h)h.outerHTML=merHead("daren");[].forEach.call(c.querySelectorAll("[data-sm]"),function(r){sellRowUpd(r,false)})}
function sellRowUpd(r,setInput){var k=r.dataset.sm,mer=r.dataset.mer;if(setInput)r.querySelector("input").value=sellQty(k,mer);var b=r.querySelector(".sb");b.textContent=sellBtnTxt(k,mer);b.disabled=sellMax(k,mer)<1}
function sellClick(e){
 var q=e.target.closest("button[data-sq]"),s=e.target.closest("button[data-ss]"),r=e.target.closest("[data-sm]");if(!r)return"";var k=r.dataset.sm,mer=r.dataset.mer;
 if(q){var mx=Math.max(1,sellMax(k,mer)),v=q.dataset.sq==="max"?mx:sellQty(k,mer)+(+q.dataset.sq);sellQ[k]=Math.max(1,Math.min(mx,v));sellRowUpd(r,true);return""}
 if(s)return sellMat(k,sellQty(k,mer),mer);return""}
function sellInput(e){var i=e.target.closest("input[data-sin]");if(!i)return;var r=i.closest("[data-sm]"),k=i.dataset.sin,v=Math.floor(+i.value);if(v>0)sellQ[k]=Math.min(Math.max(1,sellMax(k,r.dataset.mer)),v);sellRowUpd(r,false)}
var crKey="",crCat="arma",crSub="arma",crOpen="",crInfo="",
 CRC=[["arma","Armas",ic("eq_weapon")||"🗡️",[["arma","Espadas"],["baston","Bastones"]]],["ropa","Ropa",ic("eq_chest")||"🥋",[["casco","Casco"],["peto","Peto"],["piernas","Piernas"],["botas","Botas"],["guantes","Guantes"]]],["joy","Joyería",ic("eq_ring")||"💍",[["anillo","Anillos"],["colgante","Colgantes"],["pendientes","Pendientes"]]]];
function crAny(types){return RCP.some(function(rc){return types.indexOf(tk(rc[0]))>-1&&canCraft(rc[1])})}
function renderCraft(){
 var pc=$("p-craft");if(pc.hidden)return;
 var key=JSON.stringify([S.mats,S.bag,S.eq,S.eqc,crCat,crSub,crOpen,crInfo]);if(key===crKey)return;crKey=key;
 var cat=CRC.filter(function(c){return c[0]===crCat})[0]||CRC[0];if(!cat[3].some(function(x){return x[0]===crSub}))crSub=cat[3][0][0];
 var h='<p class="dim">Fabrica equipo con los materiales que consigues. Los de enemigos caen al azar al ganar (también en AFK); los de jefes son raros. Lo que sobre se vende a Daren (NPCs) u Orin. Lo fabricado va a la pestaña Mochila. Un punto verde ● avisa de que puedes fabricar algo ahí.</p>';
 h+='<div class="crtabs">'+CRC.map(function(c){var ty=[];c[3].forEach(function(x){ty.push(x[0])});return '<button class="crtab'+(c[0]===cat[0]?" on":"")+'" data-ct="'+c[0]+'"><span class="ci">'+c[2]+'</span><span>'+c[1]+(crAny(ty)?' <b class="crd">●</b>':'')+'</span></button>'}).join("")+'</div>';
 if(cat[3].length>1)h+='<div class="crsubs">'+cat[3].map(function(x){return '<button class="crsub'+(x[0]===crSub?" on":"")+'" data-cs="'+x[0]+'">'+x[1]+(crAny([x[0]])?' <b class="crd">●</b>':'')+'</button>'}).join("")+'</div>';
 var n=0;
 RCP.slice().sort(function(a,b){return EQ[a[0]][4]-EQ[b[0]][4]||EQ[a[0]][3]-EQ[b[0]][3]}).forEach(function(rc){var id=rc[0],e=EQ[id],cost=rc[1];if(tk(id)!==crSub)return;n++;var ok=canCraft(cost),have=S.bag.filter(function(p){return p.t===id}).length+Object.keys(S.eq).filter(function(k){return S.eq[k].t===id}).length;
  var op=crOpen===id,inf=crInfo===id;
  h+='<div class="crc'+(op?" open":"")+'" style="--c:var(--r'+e[3]+')"><div class="crt"><button class="crh" data-co="'+id+'"><span class="ci">'+e[2]+'</span><div class="crw"><b style="color:var(--r'+e[3]+')">'+e[0]+'</b> <span class="dim">'+RN[e[3]]+(have?' · tienes ×'+have:'')+'</span><div>'+tplTxt(id)+'</div></div>'+(ok?'<b class="crd">●</b>':'')+'<span class="crcv">'+(op?"▴":"▾")+'</span></button><button class="cri'+(inf?" on":"")+'" data-ci="'+id+'" title="Probabilidades de las stats al azar" aria-label="Probabilidades">ℹ️</button></div>'+
   (inf?'<div class="crp">'+probTxt(id)+'</div>':'')+
   (op?'<div class="crm">'+Object.keys(cost).map(function(m){var q=S.mats[m]||0;return '<span class="'+(q>=cost[m]?"ok":"no")+'">'+MAT[m][1]+' '+MAT[m][0]+' '+q+'/'+cost[m]+'</span>'}).join("")+'</div>'+((S.mats.wood||0)<(cost.wood||0)||(S.mats.ore||0)<(cost.ore||0)?'<div class="sumrow" style="justify-content:center">'+((S.mats.wood||0)<(cost.wood||0)?'<button class="btn" data-go="farm">🪓 Ir a talar</button>':'')+((S.mats.ore||0)<(cost.ore||0)?'<button class="btn" data-go="farm">⛏ Ir a minar</button>':'')+'</div>':'')+((S.mats.sello_clan||0)<(cost.sello_clan||0)?'<div class="sumrow" style="justify-content:center"><button class="btn" data-sf="1"'+((S.mats.acero_clan||0)>=SFUSE?"":" disabled")+'>📜 Fundir '+SFUSE+' acero → 1 sello ('+(S.mats.acero_clan||0)+'/'+SFUSE+')</button></div>':'')+'<button class="btn" data-c="'+id+'"'+(ok?"":" disabled")+'>Fabricar</button>':'')+'</div>'});
 if(!n)h+='<p class="dim">Aún no hay recetas aquí.</p>';
 $("crb").innerHTML=h;
}

/* MASCOTAS: enemigos coleccionables. Matar N veces a un enemigo con dibujo propio lo desbloquea; más victorias dan estrellas.
   - Subestadística (sa/sh = ataque/vida PLANOS por personaje): se suma la de TODAS las mascotas desbloqueadas.
   - Pasiva (% para todo el equipo, mejora con las estrellas): SOLO la de la mascota equipada (S.petEq). Una sola equipada.
   - Nivel 1-40 sube con el equipo; en los niveles 10, 20 y 30 da una subestadística más (PETS[k].g = orden fijo, sin azar). La mascota equipada sale en un recuadro arriba a la izquierda del combate (#petb).
   Para añadir una: entrada en PETS (clave = la de enKey/EN) y en PKEYS. */
var PETS={lobo:{n:"Lobo",p:"a",g:"aaha",pb:6,u:3,uh:10,s:[30,400,800,1400,2200,3200]},jabali:{n:"Jabalí",p:"h",g:"hhah",pb:6,u:3,uh:10,s:[30,400,800,1400,2200,3200]},alfa:{n:"Lobo alfa",p:"ac",pw:[1,.5],g:"aaha",pb:10,u:6,uh:20,s:[30,400,800,1400,2200,3200]},murcielago:{n:"Murciélago",p:"v",g:"aaha",pb:6,u:3,uh:10,s:[30,400,800,1400,2200,3200]},serpiente:{n:"Serpiente",p:"c",g:"aaha",pb:6,u:3,uh:10,s:[30,400,800,1400,2200,3200]},jabali_alfa:{n:"Jabalí alfa",p:"hd",pw:[1,.5],g:"hhah",pb:10,u:6,uh:20,s:[30,400,800,1400,2200,3200]},arana:{n:"Araña",p:"t",g:"aaha",pb:6,u:3,uh:10,s:[30,400,800,1400,2200,3200]},oso:{n:"Oso",p:"d",g:"hhah",pb:6,u:3,uh:10,s:[30,400,800,1400,2200,3200]},bestia:{n:"Bestia invocada",p:"ah",pw:[1,1],g:"aaha",pb:10,u:6,uh:20,s:[30,400,800,1400,2200,3200]},murcielago_alfa:{n:"Murciélago alfa",p:"va",pw:[1,.5],g:"aaha",pb:10,u:6,uh:20,s:[30,400,800,1400,2200,3200]}},PKEYS=["lobo","jabali","alfa","murcielago","serpiente","jabali_alfa","arana","oso","bestia","murcielago_alfa"],PBASE=10,PSTEP=2;
function petStars(k,n){var s=0;PETS[k].s.forEach(function(v){if(n>=v)s++});return s}
function petPct(s,k){return s>0?(k&&PETS[k]?PETS[k].pb:PBASE)+PSTEP*(s-1):0}
function petEqd(){var k=S.petEq,o=k&&S.pets[k];return o&&PETS[k]&&petStars(k,o.n)>0?k:""}
/* Pasivas (2026-12-01): P.p = códigos de la pasiva (a ataque, h vida, d defensa, v velocidad, c prob. de crítico en PUNTOS, t daño de veneno/sangrado); P.pw = peso de cada código sobre petPct (por defecto 1). */
var PCODE={a:["ataque","ATQ"],h:["vida (PV)","PV"],d:["defensa","DEF"],v:["velocidad","VEL"],c:["probabilidad de crítico","CRÍT"],t:["daño de veneno y sangrado","VENENO"]};
function petVal(k,s,i){var P=PETS[k];return Math.round(petPct(s,k)*(P.pw?P.pw[i]:1)*10)/10}
function petTxt(k,s,sh){var P=PETS[k];return P.p.split("").map(function(c,i){return"+"+petVal(k,s,i)+"% "+(sh?PCODE[c][1]:"de "+PCODE[c][0])}).join(sh?" · ":" y ")}
function petBonus(){var k=petEqd(),o={a:0,h:0,d:0,v:0,c:0,t:0};if(k){var s=petStars(k,S.pets[k].n);PETS[k].p.split("").forEach(function(c,i){o[c]+=petVal(k,s,i)/100})}return o}
function petN(o){var l=o.lv||1;return 1+(l>=10)+(l>=20)+(l>=30)}
function petOne(k){var o=S.pets[k],a=0,h=0;if(o&&petStars(k,o.n)>0){var P=PETS[k],i,n=petN(o);for(i=0;i<n;i++){if(P.g[i]==="a")a+=P.u;else h+=P.uh}}return{a:a,h:h}}
function petSub(){var a=0,h=0;PKEYS.forEach(function(k){var s=petOne(k);a+=s.a;h+=s.h});return{a:a,h:h}}
function petSubTxt(k){var s=petOne(k),t=[];if(s.a)t.push("+"+s.a+" ataque");if(s.h)t.push("+"+s.h+" vida");return t.join(" y ")}
function petKill(n){
 var f=foeOf(S.stage);if(f.v)return;var key=enKey(f.k,f.b),P=key&&PETS[key];if(!P)return;
 var o=S.pets[key]||(S.pets[key]={n:0,lv:1,xp:0}),s0=petStars(key,o.n);o.n+=n;var s1=petStars(key,o.n);
 if(s1>s0){S.petNew=1;dirty=true;
  if(!s0&&!petEqd()){S.petEq=key;log("🐾 ¡Nueva mascota: "+P.n+"! La equipo para que no estés sin ninguna. Subestadística: "+petSubTxt(key)+". Pasiva: "+petTxt(key,1)+" al equipo.")}
  else log(s0?"🐾 ¡"+P.n+" sube a "+s1+" ★! Su pasiva da ahora "+petTxt(key,s1)+"."+(petEqd()===key?"":" (No está equipada.)"):"🐾 ¡Nueva mascota desbloqueada: "+P.n+"! Subestadística: "+petSubTxt(key)+". Equípala en Mascotas para usar su pasiva.");
  initHP()}
}
function petXp(f,m,k){
 PKEYS.forEach(function(key){var o=S.pets[key];if(!o||!petStars(key,o.n)||key!==petEqd())return; /* solo la mascota equipada gana experiencia */
  var lv=o.lv||1;if(lv>=LVMAX){o.xp=0;return}
  var d=f.lv-lv,t=xpWin(f.lv)*m*k*(d>=0?Math.min(1.5,1+.1*d):Math.max(.05,1+.15*d));
  o.xp=(o.xp||0)+Math.round(t);
  while(lv<LVMAX&&o.xp>=xpNeed(lv)){o.xp-=xpNeed(lv);o.lv=++lv;dirty=true;if(lv===10||lv===20||lv===30){log("🐾 ¡"+PETS[key].n+" llega al nivel "+lv+"! Nueva subestadística: "+(PETS[key].g[petN(o)-1]==="a"?"+"+PETS[key].u+" ataque":"+"+PETS[key].uh+" vida")+" (a cada personaje).");initHP()}}
  if(lv>=LVMAX)o.xp=0})
}
var petKeyR="",petbR="";
function petEquip(k){var o=S.pets[k];if(!o||!petStars(k,o.n))return;S.petEq=S.petEq===k?"":k;initHP();log(S.petEq?"🐾 Equipas a "+PETS[k].n+".":"🐾 Quitas a "+PETS[k].n+": ninguna mascota equipada.");render()}
/* CARTEL DE LA MASCOTA SIN TAPAR NOMBRES (2026-12-02, pedido del usuario: tapaba el nombre de la Bestia invocada): va arriba a la izquierda de la arena; si choca con el nombre de un enemigo (`.ename`) se pasa arriba a la derecha (clase `r`). Se mira cada 0,4 s. */
var petbT=0;
function petbSide(pb){if(!pb||pb.hidden)return;var n=performance.now();if(n-petbT<400)return;petbT=n;
 var ns=[].slice.call(document.querySelectorAll("#arena .ename")).map(function(e){return e.getBoundingClientRect()}).filter(function(r){return r.width>0});
 function hit(){var b=pb.getBoundingClientRect();return ns.some(function(r){return r.left<b.right&&r.right>b.left&&r.top<b.bottom&&r.bottom>b.top})}
 var r0=pb.classList.contains("r");if(!hit())return;pb.classList.toggle("r",!r0);if(hit())pb.classList.toggle("r",r0)}
function renderPets(){
 var eq=petEqd(),pb=$("petb"),bk=eq+"|"+(eq?petStars(eq,S.pets[eq].n):0);
 if(pb&&bk!==petbR){petbR=bk;
  if(!eq)pb.hidden=true;else{var P=PETS[eq],s=petStars(eq,S.pets[eq].n);pb.hidden=false;pb.innerHTML='<img src="'+EN[eq].i[0]+'" alt=""><span><b>'+P.n+' ★'+s+'</b><small>'+petTxt(eq,s,1)+'</small></span>'}}
 petbSide(pb);
 var el=$("petl");if(!el||$("p-pet").hidden)return;
 var key=eq+"|"+PKEYS.map(function(k){var o=S.pets[k]||{};return(o.n||0)+"."+(o.lv||1)+"."+Math.floor((o.xp||0)/5)}).join("|");if(key===petKeyR)return;petKeyR=key;
 var sb=petSub();$("pets").innerHTML="Subestadísticas de todas tus mascotas: <b>+"+sb.a+" ataque</b> · <b>+"+sb.h+" vida</b> (a cada personaje)";
 /* LISTA COMPACTA (2026-12-02, idea de un amigo del usuario: «tardo media hora en bajar»): cada mascota es UNA FILA (dibujo, nombre, ★ y lo que da); la equipada va primero. Tocar el DIBUJO equipa/quita; ℹ️ (o tocar el nombre) abre `petInfo` con todo el detalle. Antes: cada mascota mostraba en la lista sus dos recuadros (victorias/pasiva y nivel/subestadísticas), stats y botín. */
 el.innerHTML=PKEYS.slice().sort(function(a,b){return(b===eq)-(a===eq)}).map(function(k){
  var P=PETS[k],o=S.pets[k]||{n:0,lv:1,xp:0},s=petStars(k,o.n),un=s>0,sp=EN[k],st="",i;
  for(i=0;i<P.s.length;i++)st+=i<s?"★":"☆";
  return '<div class="pet row'+(un?"":" lock")+(eq===k?" eqd":"")+'"><div class="pimg"'+(un?' data-pe="'+k+'" role="button" aria-label="'+(eq===k?"Quitar":"Equipar")+' '+P.n+'"':'')+'><img src="'+sp.i[0]+'" alt=""></div>' /* sin escala `sp.m` en la lista (2026-12-04): el Murciélago alfa (×1,55) y el Oso (×1,35) se salían por arriba de su rectángulo; la imagen ya se ajusta al recuadro */
   +'<div class="pinf" data-pi="'+k+'"><b>'+(un?P.n:"???")+'</b>'+(un?' <span class="pst">'+st+'</span>':'')+(eq===k?' <span class="peq">EQUIPADA</span>':'')
   +'<div class="pps">'+(un?petTxt(k,s,1)+' <span class="dim">· Nv '+(o.lv||1)+' · '+petSubTxt(k)+'</span>':'<span class="dim">⚔️ '+fmt(o.n)+' / '+P.s[0]+' victorias</span>')+'</div></div>'
   +'<button class="btn pinb" data-pi="'+k+'" aria-label="Detalle">ℹ️</button></div>'}).join("");
}
function petInfo(k){var eq=petEqd();
  var P=PETS[k],o=S.pets[k]||{n:0,lv:1,xp:0},s=petStars(k,o.n),un=s>0,nx=P.s[s],pv=s?P.s[s-1]:0,st="",i,sp=EN[k];
  for(i=0;i<P.s.length;i++)st+=i<s?"★":"☆";
  var pr=nx?Math.min(100,(o.n-pv)/(nx-pv)*100):100,lv=o.lv||1,xn=xpNeed(lv),xr=lv>=LVMAX?100:Math.min(100,(o.xp||0)/xn*100),nl=lv<10?10:lv<20?20:lv<30?30:0;
  /* Dos recuadros causa → efecto: VICTORIAS suben ★ y mejoran la PASIVA; el NIVEL (experiencia) da SUBESTADÍSTICAS (debajo de la pasiva) */
  var bs='<div class="pbx pbs"><div class="pbh"><span class="pst">'+st+'</span> suben con <b>victorias</b></div><div class="dim">⚔️ Victorias: '+fmt(o.n)+(nx?" / "+nx+" para ★"+(s+1):" (máximo de estrellas)")+'</div><div class="bar thin"><i style="width:'+pr+'%"></i></div>'
   +'<div class="pps">'+(un?'Pasiva (solo equipada): <b>'+petTxt(k,s)+'</b> al equipo'+(nx?' <span class="dim">(con ★'+(s+1)+': '+petTxt(k,s+1,1)+')</span>':''):'Pasiva: <b>???</b> <span class="dim">(por descubrir)</span>')+'</div></div>';
  var bl='<div class="pbx pbl"><div class="pbh">'+(un?'<b>Nivel '+lv+'</b> sube con <b>experiencia</b>':'<b>Nivel</b>')+'</div>'
   +(un?'<div class="dim">'+(lv>=LVMAX?"Nivel máximo":"✨ Experiencia: "+Math.floor(o.xp||0)+" / "+xn+" (solo equipada)")+'</div><div class="bar thin"><i style="width:'+xr+'%"></i></div>'
    +'<div class="psb">Subestadísticas (siempre activas): <b>'+petSubTxt(k)+'</b> · '+petN(o)+'/4'+(nl?' <span class="dim">(otra al nivel '+nl+')</span>':'')+'</div>'
    :'<div class="psb">Subestadísticas: <b>???</b> <span class="dim">(por descubrir)</span></div>')+'</div>';
  var P2=PETS[k];popup('<h2>'+(un?'🐾 '+P2.n+' ★'+s:'🐾 ???')+'</h2>'+(eq===k?'<p><span class="peq">EQUIPADA</span></p>':'')+bs+bl+(un?petStatTxt(k)+petDropTxt(k):'')+(un?'<p style="text-align:center"><button class="btn" data-pe="'+k+'">'+(eq===k?"Quitar":"Equipar")+'</button></p>':''))}

/* PIEZAS DE EQUIPO ÚNICAS (2026-11-29). EQ[id]=[nombre,tipo,icono,rareza,nivel de armamento] es solo la plantilla. Cada pieza real es {u:id único,t:plantilla,l:nivel de armamento,s:[[stat,valor],...]}.
   - STAT FIJA (SLF, sin azar): no se guarda, se calcula con fixedVal(p) = FLAT[stat][rareza] × 1,1^(nivel−30). FLAT son los valores a nivel 30; la misma curva ×1,1 por nivel que los personajes, así el set pesa lo mismo (8 %…55 % del personaje según rareza) a cualquier nivel.
   - STATS AL AZAR (p.s): salen de SLP (sin repetir) dentro del rango de la rareza; las planas NO escalan con el nivel (2026-12-04; antes sí) y valen RNDF (la mitad del valor de nivel 30). Nº de stats por rareza: NST (común y poco común solo la fija).
   Stats: a=ataque, h=vida, d=defensa (planos), pa=% ataque (solo arma), ph=% vida, c=% daño crítico, v=velocidad (solo botas). Al añadir stats nuevas: SN, SLP, rangos y eqBonus. El nivel de armamento es FIJO: cada pieza es de un nivel y se queda así (no sube con experiencia ni luchando). Más adelante habrá mejoras +1…+5 (con objetos, dinero o piedras de mejora que saldrán de destruir equipo sobrante). */
var NST=[1,1,2,3,4],LREF=30,
 SLF={arma:"a",baston:"a",casco:"d",peto:"h",piernas:"d",botas:"h",guantes:"a",anillo:"a",colgante:"h",pendientes:"a"},
 SLP={arma:["pa","c","pc","v","h","d"],baston:["pa","sa","h","d","ph"],casco:["h","ph","c"],peto:["d","ph","c"],piernas:["h","ph","c"],botas:["d","v","ph","c"],guantes:["c","pc","d","h","ph","sa"],anillo:["c","pc","h","d","ph","sa"],colgante:["c","pc","ph","d","a","sa"],pendientes:["c","pc","h","d","ph","sa"]},
 SN={sa:"Sanación",a:"Ataque",h:"Vida",d:"Defensa",pa:"% Ataque",ph:"% Vida",c:"Daño crítico",pc:"Prob. crítico",v:"Velocidad"},
 FLAT={a:[18,30,45,67,97],h:[105,175,264,397,571],d:[14,22,35,55,45]}, /* 2026-11-29: el equipo pesa más (set completo ≈ 12/20/30/45/65 % según rareza; antes 8/12/20/35/55) */
 PCT={pa:[0,0,[3,6],[5,9],[8,14]],ph:[0,0,[3,6],[5,9],[8,14]],c:[0,0,[5,10],[8,15],[12,25]],pc:[0,0,[2,4],[3,6],[5,9]],v:[0,0,[2,4],[3,6],[5,9]],sa:[0,0,[4,8],[7,12],[10,18]]},RNDF=.5;
/* STATS AL AZAR (sorteo): cada hueco (stat 1, 2, 3…) se sortea por separado con la MISMA tabla de probabilidades en todas las rarezas: las «especiales» (RP) con su probabilidad fija y las «normales» (a, h, d: planas, las malas) se reparten el resto. La rareza solo cambia el valor y el nº de huecos. Las stats se pueden repetir y la fija del tipo también puede salir al azar. ORD = orden fijo en que se muestran las stats en TODOS los paneles. */
var RP={ph:.15,c:.12,v:.06,pc:.06,pa:.06,sa:.10},ORD=["a","h","d","pa","ph","pc","c","v","sa"];
/* SANACIÓN (`sa`, %; 2026-12-02, nombre elegido por el usuario): sube lo que cura Lyra (cada cura = ataque·LYK·(1+sa/100) a cada aliado, ver `lyHeal`). Solo AL AZAR (PCT.sa), en anillos, colgantes, pendientes, guantes y bastones. La stat FIJA del bastón es el ATAQUE (`SLF.baston`; antes, el mismo día, era la sanación). `tk(t)` = «tipo con clase»: bastón o el tipo normal. */
function tk(t){return WSTAFF[t]?"baston":EQ[t][1]}
function lvF(l){return l<LREF?l/LREF:Math.pow(1.1,l-LREF)} /* 2026-11-29: por debajo de nivel 30 las piezas suben en LINEA (nivel/30): la de nivel 10 da 1/3 de la de nivel 30 (antes 0,15, casi nada) */
function fixedVal(p){var e=EQ[p.t];return Math.max(1,Math.round(FLAT[SLF[tk(p.t)]][e[3]]*lvF(p.l)))}
function pstats(p){return[[SLF[tk(p.t)],fixedVal(p)]].concat(p.s.slice().sort(function(a,b){return ORD.indexOf(a[0])-ORD.indexOf(b[0])}))}
function statRange(k,r,l){var p=PCT[k];if(p){var x=p[r]||p[2];return[x[0],x[1]]}var mx=FLAT[k][r]*RNDF;return[Math.max(1,Math.round(mx*.7)),Math.max(1,Math.round(mx))]}
function rollStat(k,r,l){var g=statRange(k,r,l);return Math.round(g[0]+Math.random()*(g[1]-g[0]))}
function sPool(ty){var f=SLF[ty],a=SLP[ty].slice();if(a.indexOf(f)<0)a.push(f);return a}
/* Cada hueco al azar (stat 1, stat 2…) se sortea por SEPARADO y empezando de cero, con la misma tabla de probabilidades en todas las rarezas (RP las especiales; las planas a, h, d se reparten lo que queda). Se pueden repetir. */
function slotQ(ty){var pool=sPool(ty),q={},tot=0,cs=pool.filter(function(k){return!RP[k]});
 pool.forEach(function(k){if(RP[k]){q[k]=RP[k];tot+=RP[k]}});cs.forEach(function(k){q[k]=(1-tot)/cs.length});return q}
function pickStats(ty,m){var q=slotQ(ty),ks=Object.keys(q),out=[],i,j,x;
 for(i=0;i<m;i++){x=Math.random();for(j=0;j<ks.length-1;j++){x-=q[ks[j]];if(x<0)break}out.push(ks[j])}return out}
function rollPiece(t,lv){
 var e=EQ[t],r=e[3],ty=tk(t),l=lv||e[4],st=pickStats(ty,NST[r]-1).map(function(k){return[k,rollStat(k,r,l)]});
 st.sort(function(a,b){return ORD.indexOf(a[0])-ORD.indexOf(b[0])});
 return{u:++S.nu,t:t,l:l,s:st,n:1}} /* n:1 = pieza NUEVA (sin ver); se quita al tocarla o equiparla */
function legacyQ(){ /* la misión antigua «Cazador de la selva» (selva1) ya no existe: si estaba completada sin recoger, se paga ahora */
 var o=S.q&&S.q.selva1;if(!o)return;
 if(o.st===2){S.gil+=1000;S.cry+=3;var ids=Object.keys(EQ).filter(function(k){return EQ[k][4]<=QLVMAX&&!EQ[k][5]&&!CRAFTED[k]});S.bag.push(rollPiece(ids[Math.floor(Math.random()*ids.length)]))}
 delete S.q.selva1}
function eqMigrate(){
 var nb=[],old=S.bag;S.nu=S.nu||0;
 function fix(p){if(p&&p.t==="baston_selva")p.t="baston_roble"; /* Bastón de la Selva QUITADO (2026-12-02, repetía al de roble): las piezas guardadas pasan a Bastón de roble con sus stats */if(!p||typeof p!=="object"||!EQ[p.t]||!Array.isArray(p.s))return null;if(p.l===undefined){p.l=EQ[p.t][4];p.s=p.s.slice(1)}
  var rg=RLV[EQ[p.t][3]],nl=Math.min(rg[1],Math.max(rg[0],p.l)); /* nivel fuera del rango de su rareza (2026-11-30): se lleva al rango y las stats planas se reescalan */
  p.l=nl;p.s=p.s.map(function(x){return(x[0]==="a"||x[0]==="h"||x[0]==="d")?[x[0],Math.min(x[1],statRange(x[0],EQ[p.t][3],nl)[1])]:x}); /* 2026-12-04: las stats planas al azar YA NO suben con el nivel (valor fijo por rareza); las piezas viejas con valores inflados se recortan al máximo de su rareza */
  var need=NST[EQ[p.t][3]]-1-p.s.length; /* REPARACIÓN (2026-12-01): una pieza guardada cuando su plantilla era de menor rareza (p. ej. los escalones de Orin, que pasaron de verde a azul) se queda sin las stats al azar que le tocan: se le sortean ahora (con su rareza y nivel) */
  if(need>0){pickStats(tk(p.t),need).forEach(function(k){p.s.push([k,rollStat(k,EQ[p.t][3],p.l)])});p.s.sort(function(a,b){return ORD.indexOf(a[0])-ORD.indexOf(b[0])})}
  return p}
 if(Array.isArray(old))old.forEach(function(p){p=fix(p);if(p)nb.push(p)});
 else if(old&&typeof old==="object")Object.keys(old).forEach(function(id){var n=+old[id]||0,i;if(EQ[id])for(i=0;i<n;i++)nb.push(rollPiece(id))});
 S.bag=nb;
 Object.keys(S.eq).forEach(function(k){var p=S.eq[k];if(typeof p==="string"&&EQ[p])p=rollPiece(p);p=fix(p);if(p)S.eq[k]=p;else delete S.eq[k]});
 Object.keys(S.eqc).forEach(function(id){var m=S.eqc[id];Object.keys(m).forEach(function(k){var p=m[k];if(typeof p==='string'&&EQ[p])p=rollPiece(p);p=fix(p);if(p)m[k]=p;else delete m[k]})});
 giveStaff()}
function stLine(x){var k=x[0],v=x[1];return(k==="pa"||k==="ph"||k==="c"||k==="pc"||k==="sa"?"+"+v+"% ":"+"+v+" ")+(k==="pa"?"Ataque":k==="ph"?"Vida":SN[k])}
function eqStat(p){return pstats(p).map(stLine).join(" · ")}
function pcHtml(p){return'<div class="dim">Nivel de armamento <b>'+p.l+'</b> <span class="dim">(máx. '+RLV[EQ[p.t][3]][1]+')</span></div>'+pstats(p).map(function(x,i){return '<div>'+(i?'':'★ ')+stLine(x)+(i?'':' <span class="dim">(fija)</span>')+'</div>'}).join("")}
function tplTxt(t){var e=EQ[t],n=NST[e[3]]-1;return"Nivel "+e[4]+" (máx. "+RLV[e[3]][1]+") · Fija: "+stLine([SLF[tk(t)],fixedVal({t:t,l:e[4]})])+(n?" · +"+n+" stat"+(n>1?"s":"")+" al azar":"")}
function rngTxt(k,r,l){var g=statRange(k,r,l);return"+"+(g[0]===g[1]?g[0]:g[0]+"-"+g[1])+(k==="pa"||k==="ph"||k==="c"||k==="pc"||k==="sa"?" %":"")}
function probTxt(t){var e=EQ[t],r=e[3],ty=tk(t),fx=SLF[ty],n=NST[r]-1,pool=sPool(ty),pr=slotQ(ty);
 var h='<div><b>Stat fija:</b> '+stLine([fx,fixedVal({t:t,l:e[4]})])+' (siempre igual)</div>';
 if(n<1)return h+'<div class="dim">Esta pieza solo lleva su stat fija: no tiene stats al azar.</div>';
 h+='<div class="dim">Lleva '+n+' stat'+(n>1?'s':'')+' al azar, que se sortean por separado y pueden repetirse (incluso coincidir con la fija). Probabilidad de cada stat en cada hueco:</div>';
 ORD.forEach(function(k){var nm=k==="pa"?"% Ataque":k==="ph"?"% Vida":SN[k];
  if(pool.indexOf(k)<0){h+='<div class="crpr off"><span>'+nm+'</span><b>—</b><span class="dim">no sale</span></div>';return}
  var q=pr[k]*100;h+='<div class="crpr"><span>'+nm+(k===fx?" <small>(como la fija)</small>":"")+'</span><b>'+(Math.round(q*10)/10).toString().replace('.',',')+' %</b><span class="dim">'+rngTxt(k,r,e[4])+'</span></div>'});
 return h}
/* PIEZA NUEVA Y MEJOR (2026-11-30): en la Mochila, una pieza recién conseguida (`p.n`) solo se marca «⬆ NUEVO» si además MEJORA al equipo (puntuación `eqScore` > la actual al ponérsela en su hueco; en anillos, probando los dos). Si es peor, no se marca nada. */
/* EQUIPO POR PERSONAJE (2026-12-02, idea del usuario): cada personaje tiene sus 10 huecos. Kuro en `S.eq`; Valerius (24) y Lyra (25) en `S.eqc[id]` (antes: solo el protagonista llevaba equipo). Las piezas son COMPARTIDAS: una pieza está en la Mochila o en UN solo personaje, y se pasa de uno a otro sin gastar nada. Solo el arma tiene clase: espada (katanas; Kuro y Valerius) o bastón (Lyra y futuros con bastón), ver `wcl`/`CWC`. */
var WSTAFF={baston_ent:1,baston_roble:1,baston_colmillo:1,baston_alfa:1,baston_bestia:1,baston_dr1:1,baston_dr2:1,baston_dr3:1},CWC={26:"espada",24:"espada",25:"baston"},WCN={espada:"espada",baston:"bastón"},EQC=[26,24,25],invChar=26;
function wcl(t){return WSTAFF[t]?"baston":"espada"}
function canUse(id,p){return EQ[p.t][1]!=="arma"||wcl(p.t)===(CWC[id]||"espada")}
function tyName(t){var e=EQ[t];return e[1]==="arma"?"Arma ("+WCN[wcl(t)]+")":TN[e[1]]}
function EQM(id){if(id===26||id===undefined)return S.eq;return S.eqc[id]||(S.eqc[id]={})}
function shn(id){return CH[id][0].split(" ")[0]}
function giveStaff(){if(!S.own[25])return;var m=EQM(25);if(m.arma)return;if(S.bag.some(function(p){return wcl(p.t)==="baston"&&EQ[p.t][1]==="arma"}))return;m.arma=rollPiece("baston_ent")}
function eqScore(id){id=id===undefined?26:id;var s=st(id),L=foeOf(S.stage).lv;return s.atk*(id===25?1+s.sa/100:1+s.cr/100*(1+s.cd/100))*s.hp/(1-dred(s.def,L))*s.vel}
function lyHeal(){var s=st(25);return s.atk*LYK*(1+s.sa/100)} /* lo que cura Lyra a CADA aliado en una cura (la Plegaria curativa es su ataque básico, repartido en 3 pulsos) */
function eqBetter(p,id){if(id===undefined)return EQC.some(function(c){return S.own[c]&&canUse(c,p)&&eqBetter(p,c)});
 var m=EQM(id),ty=EQ[p.t][1],ss=ty==="anillo"?["anillo1","anillo2"]:[ty],base=eqScore(id),r=false;
 ss.forEach(function(k){var o=m[k];m[k]=p;var v=eqScore(id);if(o)m[k]=o;else delete m[k];if(v>base*1.0005)r=true});return r}
function bagIx(u){for(var i=0;i<S.bag.length;i++)if(S.bag[i].u===u)return i;return-1}
function eqBonus(id){var o={a:0,h:0,fa:0,fh:0,d:0,v:0,c:0,pc:0,sa:0},m=EQM(id);Object.keys(m).forEach(function(k){pstats(m[k]).forEach(function(x){var q=x[0],v=x[1];
 if(q==="a")o.fa+=v;else if(q==="h")o.fh+=v;else if(q==="pa")o.a+=v/100;else if(q==="ph")o.h+=v/100;else if(q==="d")o.d+=v;else if(q==="v")o.v+=v;else if(q==="c")o.c+=v;else if(q==="pc")o.pc+=v;else if(q==="sa")o.sa+=v})});return o}
function eqTxt(b){return[b.fa?"+"+fmt(b.fa)+" ATQ":"",b.a?"+"+Math.round(b.a*100)+"% ATQ":"",b.fh?"+"+fmt(b.fh)+" PV":"",b.h?"+"+Math.round(b.h*100)+"% PV":"",b.d?"+"+b.d+" DEF":"",b.v?"+"+b.v+" VEL":"",b.c?"+"+b.c+"% daño crít.":"",b.pc?"+"+b.pc+"% prob. crít.":"",b.sa?"+"+b.sa+"% sanación":""].filter(Boolean).join(" · ")||"ninguna"}
function eqSlotFor(ty,id,p){if(ty!=="anillo")return ty;var m=EQM(id);if(!m.anillo1)return"anillo1";if(!m.anillo2)return"anillo2";if(!p)return"anillo1";
 /* LOS DOS ANILLOS PUESTOS (2026-12-02, pedido del usuario): el nuevo sustituye al PEOR de los dos (el hueco donde, al ponerlo, mejor queda el personaje según `eqScore`). Antes: siempre sustituía al primer anillo aunque el segundo fuera peor. */
 var bs="anillo1",bv=-1;["anillo1","anillo2"].forEach(function(k){var o=m[k];m[k]=p;var v=eqScore(id);m[k]=o;if(v>bv){bv=v;bs=k}});return bs}
/* BRILLO DEL NOMBRE EN LA MOCHILA (2026-12-02, pedido del usuario): solo si a ese personaje le falta una pieza en algún hueco Y hay en la Mochila una que pueda usar para ese hueco libre. */
function eqFill(c){var m=EQM(c);return S.bag.some(function(p){return canUse(c,p)&&!m[eqSlotFor(EQ[p.t][1],c)]})}
function eqPut(u,quiet){var i=bagIx(u);if(i<0)return;var id=invChar,p=S.bag[i],e=EQ[p.t];if(!canUse(id,p)){log(shn(id)+" no puede usar "+e[0]+": es un arma de otra clase.");return}
 var m=EQM(id),s=eqSlotFor(e[1],id,p),old=m[s];
 S.bag.splice(i,1);if(old)S.bag.push(old);delete p.n;m[s]=p;if(id===26&&S.tutEq===1){S.tutEq=2;S.tutUp=1;ST0(upShow,400)}invSel=null;
 dirty=true;initHP();save();log(shn(id)+" se equipa: "+e[0]+".");renderInv()}
/* PASAR UNA PIEZA DE UN PERSONAJE A OTRO (QoL 2026-12-02, un toque desde su ficha): si el otro ya lleva algo en ese hueco, se intercambian (si el de vuelta no le sirve al primero, va a la Mochila). */
function eqPass(from,s,to){var mf=EQM(from),p=mf[s];if(!p||!S.own[to]||to===from||!canUse(to,p))return;
 var mt=EQM(to),ts=eqSlotFor(EQ[p.t][1],to,p),q=mt[ts];mt[ts]=p;
 if(q&&canUse(from,q))mf[s]=q;else{delete mf[s];if(q)S.bag.push(q)}
 invSel=null;dirty=true;initHP();save();log(shn(from)+" pasa "+EQ[p.t][0]+" a "+shn(to)+(q?" (y recibe "+EQ[q.t][0]+")":"")+".");renderInv()}
/* EQUIPAR LO MEJOR (QoL 2026-12-02): por cada hueco, la pieza de la Mochila que más sube la puntuación del personaje (`eqScore`). No quita nada a los demás personajes. */
function eqBest(){var id=invChar,m=EQM(id),n=0;
 ["arma","casco","peto","piernas","botas","guantes","anillo","anillo","colgante","pendientes"].forEach(function(ty){
  var bp=null,bs=null,bv=eqScore(id)*1.0005;
  S.bag.forEach(function(p){if(EQ[p.t][1]!==ty||!canUse(id,p))return;(ty==="anillo"?["anillo1","anillo2"]:[ty]).forEach(function(sl){var o=m[sl];m[sl]=p;var v=eqScore(id);if(o)m[sl]=o;else delete m[sl];if(v>bv){bv=v;bp=p;bs=sl}})});
  if(bp){var old=m[bs];S.bag.splice(S.bag.indexOf(bp),1);if(old)S.bag.push(old);delete bp.n;m[bs]=bp;n++}});
 invSel=null;dirty=true;initHP();save();log(n?shn(id)+" se equipa lo mejor de la Mochila ("+n+" pieza"+(n>1?"s":"")+").":"Nada de la Mochila mejora el equipo de "+shn(id)+".");renderInv()}
/* SUBIR DE NIVEL LAS PIEZAS (2026-11-30): solo las EQUIPADAS (toca la pieza en el muñeco → «Subir de nivel»). Sube 1 nivel hasta el máximo de su rareza (`RLV`). Cuesta `upCost`: piedras de mejora + oro. Las stats planas al azar (a/h/d) se reescalan con `lvF`, la fija sale sola de `fixedVal`. */
/* PODER DE EQUIPO (2026-12-02, idea del usuario: «un nivel de equipo recomendado, poder de equipo»). Cada pieza equipada vale nivel × PWR[rareza] (blanca 1, verde 1,5, azul 2,2, morada 3,2, legendaria 4,5); el poder de un personaje es la suma de sus piezas y el del EQUIPO es la MEDIA de los personajes del equipo (decisión del usuario). Cada etapa tiene un poder RECOMENDADO (`recPow`, tramos de PWREC, interpolado; tras la 50 +4 % por etapa): se ve en la línea de la etapa en verde (lo cumples), amarillo (80 %+) o rojo; tocándolo sale el detalle (`powShow`). Referencias: 31 = los 3 con verde Nv18; 35 = azul Nv25; 40 = protagonista con 5 moradas; 50 = protagonista todo legendario Nv42 y compañeros morados. */
var PWR=[1,1.5,2.2,3.2,4.5],PWREC={1:5,5:8,7:10,8:13,9:20,10:53,12:65,14:91,15:108,17:153,18:162,20:194,22:242,24:284,26:307,28:370,30:464,31:490,33:592,35:730,36:834,38:903,40:983,42:1099,44:1167,46:1245,48:1369,50:1574},powKey=""; /* recomendado TOTAL (equipo + árbol + nivel), ver «NIVEL EN EL PODER» */
/* NIVEL EN EL PODER (2026-12-02, pedido del usuario: «el oso pide 85 y me lo paso de sobra con 33»): cada nivel del personaje suma LVPW=5. El RECOMENDADO (PWREC) es el poder TOTAL MÍNIMO para ganar (definición del usuario: «con el recomendado te lo pasas jugando bien —habilidades, pociones, magias que tengas—; por debajo te dan una paliza»): medido con `tools/equilibrio/recal.js` = poder con el que, jugando bien, se gana la MITAD de las veces; con un 85 % se gana 0-10 % (desde la 13) y con un 115 % ~95 %. Colores: rojo por debajo, amarillo justo (100-110 %), verde con margen (110 %+). Antes (mismo día): equipo + árbol de un jugador normal, que hasta la 30 pedía casi el doble de lo necesario, y rojo solo por debajo del 80 %. */
/* ÁRBOL EN EL PODER (2026-12-02, pedido del usuario: «la subida de las stats de habilidades también es poder»): cada punto GASTADO en el árbol de habilidades (nodos, habilidades y barras) suma TRPW al poder del personaje. Antes: el poder era solo el equipo. */
var TRPW=3,LVPW=5;
function ipol(T,n){var ks=Object.keys(T).map(Number).sort(function(a,b){return a-b}),i;if(n<=ks[0])return T[ks[0]];for(i=1;i<ks.length;i++)if(n<=ks[i]){var a=ks[i-1],b=ks[i];return T[a]+(T[b]-T[a])*(n-a)/(b-a)}return T[ks[ks.length-1]]}
function trPow(id){return TRG[id]&&S.own[id]?TRPW*trSpent(id):0}
function lvPow(id){return S.own[id]?LVPW*(S.own[id].lv||1):0}
function eqPow(id){var m=EQM(id),t=0;Object.keys(m).forEach(function(k){if(m[k]&&EQ[m[k].t])t+=pPow(m[k])});return t}
function pPow(p){return Math.round((p.l||1)*PWR[EQ[p.t][3]])}
var PETPW=.5,PETPQ=.25; /* MASCOTAS EN EL PODER (2026-12-05, pedido del usuario; antes no contaban): cada 1 % de pasiva de la mascota EQUIPADA en ataque, vida, defensa o velocidad suma PETPW (0,5 %) del poder del personaje; crítico (puntos) y veneno/sangrado, PETPQ (0,25 %); las subestadísticas planas (+ataque y +vida de TODAS las mascotas) valen PETPW por su % sobre el ataque/vida del personaje sin ellas. El RECOMENDADO (PWREC) se subió un 8 % desde la etapa 10 a ojo, sin recalibrar. */
function petPow(id){if(!S.own[id])return 0;var pb=petBonus(),ps=petSub(),s=st(id),xa=s.atk/(1+pb.a)-ps.a,xh=s.hp/(1+pb.h)-ps.h,w=PETPW*(pb.a+pb.h+pb.d+pb.v)+PETPQ*(pb.c+pb.t)+PETPW*((xa>0?ps.a/xa:0)+(xh>0?ps.h/xh:0));return Math.round((eqPow(id)+trPow(id)+lvPow(id))*w)}
function chPow(id){return eqPow(id)+trPow(id)+lvPow(id)+petPow(id)}
function teamPow(){var ids=team();if(!ids.length)return 0;return Math.round(ids.reduce(function(a,i){return a+chPow(i)},0)/ids.length)}
function recPow(n){return Math.round(n>50?PWREC[50]+1555*(Math.pow(1.04,n-50)-1):ipol(PWREC,n))}
function powCol(p,r){return p>=r*1.1?"#7be08a":p>=r?"#ffd84a":"#ff6a5a"}
function powShow(){var r=recPow(S.stage),p=teamPow();popup("<h2>💪 Poder de equipo</h2><p>Etapa "+S.stage+": poder recomendado <b>"+fmt(r)+"</b>. Tu equipo tiene <b style=\"color:"+powCol(p,r)+"\">"+fmt(p)+"</b> (la media de tus personajes).</p><ul>"+team().map(function(i){return "<li>"+CH[i][0]+": <b>"+fmt(chPow(i))+"</b> <small>(equipo "+fmt(eqPow(i))+" + árbol "+fmt(trPow(i))+" + nivel "+fmt(lvPow(i))+" + mascotas "+fmt(petPow(i))+")</small></li>"}).join("")+"</ul><p>Cada pieza equipada suma su <b>nivel</b> × su <b>rareza</b> (blanca ×1, verde ×1,5, azul ×2,2, morada ×3,2, legendaria ×4,5), cada punto gastado en el <b>árbol de habilidades</b> suma "+TRPW+" y cada <b>nivel</b> del personaje suma "+LVPW+" y las <b>mascotas</b> suman un poco más (su pasiva equipada y sus subestadísticas). Para subirlo: <b>fabrica</b> piezas mejores en el Taller, <b>súbelas de nivel</b> en la Mochila y <b>gasta tus puntos</b> en Habilidades. El recomendado es el <b>mínimo</b> para ganar jugando bien (habilidades, pociones, magias): por debajo, el enemigo te dará una paliza.</p>","eq")}
function stoneL(l){return Math.round(1+.1*l+8*Math.pow(l/50,6))} /* piedras de subir una pieza del nivel l al l+1: sube nivel a nivel y se dispara cerca del 50 (2 en el 10, 4 en el 30, 7 en el 40, 14 en el 49). Una pieza de punta a punta de su rareza: blanca 14, verde 23, azul 32, morada 50, legendaria 90. Historia: hasta el 2026-12-02 escalones 6/9/12/15; el 2026-12-02 round(3+0,2·l+30·(l/50)^6) y ese mismo día (estudio de equilibrio) bajada a ~1/3 porque un jugador normal tardaba ~12 días en el verde y ~56 en el legendario (objetivo del usuario: verde 3-4 días, legendario 2-3 semanas) */
function upCost(p){return{s:stoneL(p.l),g:Math.round(50*Math.pow(1.127,p.l))}} /* oro de subir de nivel: 50·1,127^l (2026-12-02, decisión del usuario «que pida menos oro»: con 100·1,127^l el oro era lo que más frenaba en el Clan y sobraban piedras; con 50 se gastan las dos y la etapa 50 llega ~6 días antes). Pieza de punta a punta: verde ~3.000, azul ~9.500, morada ~31.000, legendaria ~102.000. Antes, el mismo día: 100·1,127^l; equipo de 30 piezas ≈ 4-5 días de oro de un jugador normal en el verde y ~15 en el legendario. Antes: 11·l·1,13^l (2026-12-01; el oro era el cuello de botella: azul ~20 días, morado ~43, legendario ~87) y antes 20·l·1,12^l */
function upPiece(p,nl){return{u:p.u,t:p.t,l:nl,s:p.s}} /* 2026-12-04: al subir de nivel solo cambia la stat fija; las del azar se quedan igual */
function upBlock(p,sl){var e=EQ[p.t],mx=RLV[e[3]][1],h='<div class="upb">';
 if(p.l>=mx)return h+'<div class="dim">Nivel máximo de su rareza (Nv '+mx+').</div><div class="dim">Ya no puede subir más.</div><button class="btn" disabled>Nivel máximo</button></div>'; /* el botón (apagado) se queda en su sitio para que «Quitar» y «Pasar a…» no suban bajo el dedo al llegar al máximo (2026-12-02, se quejó un amigo del usuario) */
 var c=upCost(p),have=S.mats.piedra_mejora||0,ok=have>=c.s&&S.gil>=c.g;
 return h+'<div>⬆ Subir a <b>Nv '+(p.l+1)+'</b> (máx. '+mx+'): <span style="color:'+(have>=c.s?'inherit':'#e66')+'">'+MAT.piedra_mejora[1]+' '+c.s+' <span class="dim">(tienes '+have+')</span></span> · <span style="color:'+(S.gil>=c.g?'inherit':'#e66')+'">💰 '+fmt(c.g)+' oro</span></div><div class="dim">Quedaría: '+eqStat(upPiece(p,p.l+1))+'</div><button class="btn'+(S.tutUp===1?' gd':'')+'" data-a="up" data-s="'+sl+'"'+(ok?'':' disabled')+'>Subir de nivel</button></div>'}
var UPT=0;
function eqUp(sl){UPT=performance.now();var m=EQM(invChar),p=m[sl];if(!p)return;var e=EQ[p.t],c=upCost(p);if(p.l>=RLV[e[3]][1]||(S.mats.piedra_mejora||0)<c.s||S.gil<c.g)return;
 S.mats.piedra_mejora-=c.s;S.gil-=c.g;m[sl]=upPiece(p,p.l+1);if(S.tutUp===1)S.tutUp=2;
 dirty=true;initHP();save();log(e[0]+" sube a Nv "+(p.l+1)+" (−"+c.s+" "+MAT.piedra_mejora[0]+", −"+fmt(c.g)+" oro).");invKey="";renderInv()}
function upShow(){popup('<h2>⬆️ ¡Sube de nivel tu equipo!</h2><p>Las piezas se pueden <b>mejorar</b>. Cada rareza tiene un nivel máximo: blanca 10, verde 20, azul 30, morada 40 y legendaria 50.</p><p>1. Toca la pieza que llevas puesta (en el muñeco).<br>2. Pulsa <b>«Subir de nivel»</b>.</p><ul><li>Cada subida cuesta <b>🌠 piedras de mejora</b> y <b>oro</b>.</li><li>Las piedras las sueltan <b>todos los monstruos</b>, pero pocas: úsalas con cabeza.</li></ul><p class="dim">Te regalamos unas cuantas piedras para empezar.</p>')}
function eqTake(s){var m=EQM(invChar),p=m[s];if(!p)return;delete m[s];S.bag.push(p);invSel=null;
 dirty=true;initHP();save();log(shn(invChar)+" se quita: "+EQ[p.t][0]+".");renderInv()}
/* DESTRUIR EQUIPO SOBRANTE (2026-12-02, idea del usuario): una pieza de la Mochila se destruye y da Piedras de Ascensión = `DSTONE[rareza]` + la MITAD de las piedras que gastaste en subirla de nivel (`spentStones`, se calcula con la fórmula de `upCost` desde el nivel de la plantilla hasta el actual; el oro NO se devuelve). Nunca se destruye lo EQUIPADO. Piezas que piden confirmar Sí/No: azules o mejores, subidas de nivel, o «NUEVO» que mejora a alguien. «Destruir sobrantes» = piezas que no mejoran a ningún personaje (`eqBetter`), por rareza y sin legendarias. */
var DSTONE=[1,2,4,8,16],invDel=0,invDelOpen=false,invDelR=-1;
function spentStones(p){var s=0,l;for(l=EQ[p.t][4];l<p.l;l++)s+=stoneL(l);return s}
function destroyGain(p){return DSTONE[EQ[p.t][3]]+Math.floor(spentStones(p)/2)}
function destroyAsk(p){return EQ[p.t][3]>=2||spentStones(p)>0||!!(p.n&&eqBetter(p))}
function spares(){return S.bag.filter(function(p){return EQ[p.t][3]<4&&!eqBetter(p)})}
function destroyPieces(list){var tot=0,n=0,nm="";list.forEach(function(p){var i=bagIx(p.u);if(i<0)return;tot+=destroyGain(p);n++;nm=EQ[p.t][0];S.bag.splice(i,1)});if(!n)return;
 S.mats.piedra_mejora=(S.mats.piedra_mejora||0)+tot;invSel=null;invDel=0;invDelR=-1;dirty=true;save();
 log(n>1?"Destruyes "+n+" piezas sobrantes: +"+tot+" "+MAT.piedra_mejora[0]+".":"Destruyes "+nm+": +"+tot+" "+MAT.piedra_mejora[0]+".");renderInv()}
function lvTag(l){return '<b class="clv" title="Nivel '+l+'">'+l+'</b>'} /* nivel de armamento en la esquina de la pieza (equipada o guardada) */
function invCell(ic,n,sub,sel,att,rar,lv){return '<button class="cell'+(sel?" on":"")+'"'+(rar!==undefined?' style="--c:var(--r'+rar+')"':"")+' '+att+'>'+(lv?lvTag(lv):"")+'<span class="ci">'+ic+'</span><span class="cn">'+n+'</span>'+(sub?'<span class="cs">'+sub+'</span>':"")+'</button>'}
/* MOCHILA = equipo + inventario (2026-11-29; la pantalla «Inventario» se eliminó: era lo mismo sin el muñeco): `bagHtml` se pinta debajo del muñeco, con apartados: ⚔️ Equipo (piezas SIN equipar, con filtro por hueco; se equipan desde aquí), 🧱 Materiales (por tipo), 🧪 Objetos y 💠 Gemas. `invCat` = apartado, `invTy` = filtro de equipo, `invSel` = selección. */
var invCat="eq",invTy="",MGRP=[["Recolección",["wood","ore","esquirla"]],["Mejora",["piedra_mejora"]],["De enemigos",null],["De jefes",["colmillo_alfa","colmillo_jabali_alfa","ala_murcielago_alfa","nucleo_bestia","escama_dragon","nucleo_golem","tentaculo"]],["Del Clan",["acero_clan","sello_clan"]]];
function matGroups(){ /* materiales por tipo; los de recolección siempre se ven, el resto solo si tienes */
 var used={};MGRP.forEach(function(g){if(g[1])g[1].forEach(function(m){used[m]=1})});
 return MGRP.map(function(g){var l=(g[1]||MATK.filter(function(m){return !used[m]})).filter(function(m){return g[0]==="Recolección"||(S.mats[m]||0)>0});return[g[0],l]}).filter(function(g){return g[1].length})}
function bagHtml(){
 var nm=0,ni=0;MATK.forEach(function(m){if((S.mats[m]||0)>0)nm++});Object.keys(ITEMS).forEach(function(k){if(S.items[k])ni++});
 var nn=0;S.bag.forEach(function(p){if(p.n&&eqBetter(p))nn++});
 var tabs=[["eq","⚔️","Equipo",S.bag.length+(nn?" ⬆"+nn:"")],["mat","🧱","Materiales",nm],["it","🧪","Objetos",ni],["gem","💠","Gemas",S.gems.length]];
 var h='<div class="bgtabs">'+tabs.map(function(t){return '<button class="bgt'+(t[0]===invCat?" on":"")+(t[0]==="eq"&&!ul("eqp")?" lk":"")+'" data-bc="'+t[0]+'"><span>'+t[1]+'</span> '+t[2]+' <b>'+t[3]+'</b></button>'}).join("")+'</div>',c="";
 if(invCat==="eq"){
  var ty=[["","Todo"]].concat(SLOTS.filter(function(x){return x[0]!=="anillo2"}).map(function(x){var k=x[0]==="anillo1"?"anillo":x[0];return[k,x[2]]}));
  if(S.bag.length)h+='<button class="btn" data-a="best">⚡ Equipar lo mejor a '+shn(invChar)+'</button>';
  h+='<div class="bgchips">'+ty.map(function(t){return '<button class="bgc'+(t[0]===invTy?" on":"")+'" data-bt="'+t[0]+'" title="'+(t[0]?TN[t[0]]:"Todo")+'">'+t[1]+'</button>'}).join("")+'</div>';
  var sp=spares();
  if(sp.length){h+='<button class="btn" data-a="dsp">🔨 Destruir sobrantes ('+sp.length+')'+(invDelOpen?' ▴':' ▾')+'</button>';
   if(invDelOpen){h+='<div class="dim" style="margin:4px 0">Sobrantes = piezas de la Mochila que no mejoran a ningún personaje (no se incluyen las legendarias). Cada una da piedras según su rareza, más la mitad de las que gastaste en subirla.</div><div class="bgchips">';
    [0,1,2,3].forEach(function(r){var l=sp.filter(function(p){return EQ[p.t][3]===r});if(!l.length)return;var g=0;l.forEach(function(p){g+=destroyGain(p)});h+='<button class="bgc'+(invDelR===r?" on":"")+'" data-dr="'+r+'">'+RN[r]+' ×'+l.length+' → +'+g+' '+MAT.piedra_mejora[1]+'</button>'});
    h+='</div>';
    if(invDelR>-1){var l2=sp.filter(function(p){return EQ[p.t][3]===invDelR}),g2=0;l2.forEach(function(p){g2+=destroyGain(p)});if(l2.length)h+='<div style="margin:4px 0">¿Destruir <b>'+l2.length+'</b> pieza'+(l2.length>1?'s':'')+' ('+RN[invDelR].toLowerCase()+') y recibir <b>+'+g2+' '+MAT.piedra_mejora[1]+'</b>?</div><button class="btn" data-a="drok">Sí, destruir</button> <button class="btn" data-a="drno">No</button>'}}}
  var nw={};S.bag.forEach(function(p){if(p.n&&eqBetter(p))nw[p.u]=1});
  S.bag.filter(function(p){return !invTy||EQ[p.t][1]===invTy}).sort(function(a,b){return(nw[b.u]||0)-(nw[a.u]||0)||EQ[b.t][3]-EQ[a.t][3]||(EQ[a.t][1]<EQ[b.t][1]?-1:EQ[a.t][1]>EQ[b.t][1]?1:0)||a.u-b.u}).forEach(function(p){var e=EQ[p.t];c+=invCell(e[2],e[0],(e[1]==="arma"?WCN[wcl(p.t)][0].toUpperCase()+WCN[wcl(p.t)].slice(1):TN[e[1]])+" Nv "+p.l+" · "+stLine(pstats(p)[0]),invSel&&invSel.k==="bag"&&invSel.id===p.u,'data-b="'+p.u+'"'+(nw[p.u]?' data-nw="1"':""),e[3],p.l)});
  return h+(c?'<div class="bag">'+c+'</div>':'<div class="dim" style="margin-top:6px">'+(S.bag.length?'No tienes piezas de ese tipo sin equipar.':'No tienes piezas de equipo sin equipar.')+'</div>')}
 if(invCat==="mat"){
  matGroups().forEach(function(g){h+='<div class="bgh">'+g[0]+'</div><div class="bag">'+g[1].map(function(m){return invCell(MAT[m][1],MAT[m][0],"×"+(S.mats[m]||0),invSel&&invSel.k==="mat"&&invSel.id===m,'data-m="'+m+'"',MAT[m][3])}).join("")+'</div>'});
  return h}
 if(invCat==="it"){
  Object.keys(ITEMS).forEach(function(k){if(S.items[k])c+=invCell(ITEMS[k].i||"🧪",ITEMS[k].n,"×"+S.items[k],invSel&&invSel.k==="it"&&invSel.id===k,'data-i="'+k+'"')});
  JOBK.forEach(function(j){if(S.scr[j])c+=invCell(SCR[j].ic,SCR[j].n,"×"+S.scr[j],invSel&&invSel.k==="sc"&&invSel.id===j,'data-sc="'+j+'"',3)});
  return h+(c?'<div class="bag">'+c+'</div>':'<div class="dim" style="margin-top:6px">No tienes objetos de uso. Se compran en la tienda de Daren padre. Los pergaminos salen de los cofres.</div>')}
 S.gems.forEach(function(g){var ow=gemOwner(g.u);c+=invCell(MG[g.m].ic,"Gema de "+MG[g.m].n,ow!==null?"en "+CH[ow][0].split(" ")[0]:"libre",invSel&&invSel.k==="gem"&&invSel.id===g.u,'data-gm="'+g.u+'"',3)});
 return h+(c?'<div class="bag">'+c+'</div>':'<div class="dim" style="margin-top:6px">Aún no tienes gemas de magia.</div>')}
function invDetail(){
 var d='<span class="dim">Toca una pieza, un objeto o un hueco para ver sus datos.</span>';
 if(!invSel)return d;
 if(invSel.k==="bag"&&bagIx(invSel.id)>-1){var p1=S.bag[bagIx(invSel.id)],e1=EQ[p1.t],cur=EQM(invChar)[eqSlotFor(e1[1],invChar,p1)],cu=canUse(invChar,p1);
  d='<b style="color:var(--r'+e1[3]+')">'+e1[2]+' '+e1[0]+'</b><div class="dim">'+tyName(p1.t)+' · '+RN[e1[3]]+'</div>'+pcHtml(p1)+(cu?"":'<div style="color:#e66;margin-top:4px">🚫 '+shn(invChar)+' no puede usar este tipo de arma ('+WCN[wcl(p1.t)]+').</div>')+(cur?'<div class="dim" style="margin-top:4px">Ahora llevas: <b>'+EQ[cur.t][0]+'</b> (Nv '+cur.l+') · '+eqStat(cur)+'</div>':'<div class="dim" style="margin-top:4px">Ese hueco está vacío.</div>')+(cu&&eqBetter(p1,invChar)?'<div style="color:var(--gold);margin-top:4px">⬆ Mejora el equipo de '+shn(invChar)+'</div>':'')+'<button class="btn" data-a="eq" data-id="'+p1.u+'"'+(cu?'':' disabled')+'>Equipar a '+shn(invChar)+'</button>'+(invDel===p1.u?'<div style="margin-top:6px">¿Destruir <b>'+e1[0]+'</b> y recibir <b>+'+destroyGain(p1)+' '+MAT.piedra_mejora[1]+'</b>?'+(spentStones(p1)?' <span class="dim">(incluye '+Math.floor(spentStones(p1)/2)+' devueltas por lo que la subiste)</span>':'')+'</div><button class="btn" data-a="dok" data-id="'+p1.u+'">Sí, destruir</button> <button class="btn" data-a="dno">No</button>':'<button class="btn" data-a="dest" data-id="'+p1.u+'">🔨 Destruir (+'+destroyGain(p1)+' '+MAT.piedra_mejora[1]+')</button>')}
 else if(invSel.k==="slot"){var p2=EQM(invChar)[invSel.s],e2=p2&&EQ[p2.t];d=e2?'<b style="color:var(--r'+e2[3]+')">'+e2[2]+' '+e2[0]+'</b><div class="dim">'+tyName(p2.t)+' · '+RN[e2[3]]+' · equipada</div>'+pcHtml(p2)+'<div><button class="btn" data-a="un" data-s="'+invSel.s+'">Quitar</button>'+EQC.filter(function(c){return c!==invChar&&S.own[c]&&canUse(c,p2)}).map(function(c){return' <button class="btn" data-a="pass" data-s="'+invSel.s+'" data-to="'+c+'">➡ Pasar a '+shn(c)+'</button>'}).join("")+'</div>'+upBlock(p2,invSel.s):'<span class="dim">Hueco vacío: '+SLOTS.filter(function(x){return x[0]===invSel.s})[0][1]+'. Toca una pieza sin equipar para ponértela.</span>'}
 else if(invSel.k==="mat"&&invSel.id==="esquirla"){var en=S.mats.esquirla||0;d='<b style="color:var(--r2)">🔷 Esquirla arcana</b><div class="dim">'+MAT.esquirla[4]+' Reúne '+GEMN+' y fúndelas para obtener una gema de magia al azar.</div><div class="bar"><i style="width:'+Math.min(100,en/GEMN*100)+'%;background:var(--hp)"></i></div><div class="dim">Tienes '+en+' / '+GEMN+'</div><button class="btn" data-a="fuse"'+(en>=GEMN?"":" disabled")+'>🔮 Fusionar '+GEMN+' esquirlas</button>'}
 else if(invSel.k==="gem"&&gemByU(invSel.id)){var gg=gemByU(invSel.id),go2=gemOwner(gg.u);d='<b style="color:var(--r3)">'+MG[gg.m].ic+' Gema de '+MG[gg.m].n+'</b><div class="dim">'+MG[gg.m].d+'</div><div class="dim">'+(go2!==null?"Equipada en "+esc(CH[go2][0])+".":"Sin equipar.")+' Se equipa en Personajes → Habilidades.</div>'}
 else if(invSel.k==="mat"&&MAT[invSel.id]){var mm=MAT[invSel.id],mn=S.mats[invSel.id]||0;d='<b style="color:var(--r'+mm[3]+')">'+mm[1]+' '+mm[0]+'</b><div class="dim">'+mm[4]+(invSel.id==='piedra_mejora'?'':' Sirve para fabricar equipo en el Taller. Precio de venta: '+mm[2]+' oro.')+'</div>'+(invSel.id==='acero_clan'?'<button class="btn" data-a="sealfuse"'+(mn>=SFUSE?"":" disabled")+'>📜 Fundir '+SFUSE+' → 1 Sello del Clan</button>'+(mn>=SFUSE*2?' <button class="btn" data-a="sealfuse" data-all="1">Fundir todo (×'+Math.floor(mn/SFUSE)+' sellos)</button>':'')+'<div class="dim">Tienes '+mn+' / '+SFUSE+'</div>':'')+(mm[2]&&invSel.id!=='piedra_mejora'?'<div class="dim">'+(S.npc?'Se vende a los comerciantes: Daren (NPCs → Daren → Tienda) u Orin, cuando lo encuentres.':'Todavía no conoces a ningún mercader: llegarás a uno en el Clan Musaäshi.')+'</div>'+(S.npc&&mn?'<button class="btn" data-go="npc">🛍️ Ir a la tienda de Daren</button>':''):'')}
 else if(invSel.k==="it"&&ITEMS[invSel.id])d='<b>'+ITEMS[invSel.id].n+'</b><div class="dim">'+ITEMS[invSel.id].d+'. Se usa en combate.</div>'+itemDropTxt(invSel.id);
 else if(invSel.k==="sc"&&SCR[invSel.id])d='<b style="color:var(--r3)">'+SCR[invSel.id].ic+' '+SCR[invSel.id].n+'</b><div class="dim">'+SCR[invSel.id].d+' Si ya está activo, suma 30 minutos. Solo se consigue en cofres al volver atrás entre zonas.</div>'+(bAct(invSel.id)?'<div class="dim">🔥 Activo: quedan '+bLeft(invSel.id)+'</div>':"")+'<button class="btn" data-a="usc" data-j="'+invSel.id+'">Usar</button>';
 return d}
function renderInv(){
 var pe=$("p-eq");if(!S.own[26]||pe.hidden)return;
 var lkE=!ul("eqp");if(lkE&&invCat==="eq")invCat="mat";pe.classList.toggle("lkeq",lkE);
 if(!S.own[invChar])invChar=26;var key=JSON.stringify([S.eq,S.eqc,S.bag,S.mats,S.items,S.scr,bAct("wood"),bAct("ore"),S.gems,S.gs,invSel,invCat,invTy,CH[26][0],pe.hidden,lkE,invChar,!!S.own[24],!!S.own[25],invDel,invDelOpen,invDelR]);if(key===invKey)return;invKey=key;
 var h;
 if(!pe.hidden){
  var b=eqBonus(invChar),mq=EQM(invChar);h='';
  $("invt").textContent="Mochila de "+shn(invChar);
  var chs=EQC.filter(function(c){return S.own[c]}),ich=$("invch");ich.hidden=chs.length<2;ich.innerHTML='<span class="bgl">👥 Equipar a:</span>'+chs.map(function(c){return'<button class="bgc'+(c===invChar?" on":"")+(eqFill(c)?" gl":"")+'" data-ic="'+c+'">'+(c===26?CH[26][0]:shn(c))+'</button>'}).join("");
  var dg=$("dfig");dg.className="dfig"+(invChar===24?" vai":invChar===25?" ly":"");dg.src=invChar===24?VIDLE[0]:invChar===25?LY.f[0]:HE.idle[0];dg.dataset.f="";
  var sx=stBreak(invChar);$("invb").textContent=lkE?"🔒 El muñeco y el equipo se abren cuando consigas tu primera pieza de equipo.":"Bonificación del equipo: "+eqTxt(b)+"  →  Ataque total "+fmt(sx.a.tot)+" · PV total "+fmt(sx.h.tot);
  SLOTS.forEach(function(sl){var s=sl[0];var d=SLOTS.filter(function(x){return x[0]===s})[0],id=mq[s],e=id&&EQ[id.t];
   h+='<button class="slot sl-'+s+(e?" full":"")+(invSel&&invSel.k==="slot"&&invSel.s===s?" on":"")+'" data-s="'+s+'"'+(e?' style="--c:var(--r'+e[3]+')"':"")+'>'+(e?lvTag(id.l):"")+'<span class="ci">'+(e?e[2]:d[2])+'</span><span class="cn">'+(e?e[0]:d[1])+'</span></button>'});
  $("eqg").innerHTML=h;
  var ip=invSel&&(invSel.k==="bag"||invSel.k==="slot");$("bgq").innerHTML=bagHtml();$("eqd").className="invd"+(ip?" pop "+invPop:"");$("eqd").innerHTML=(ip?'<button class="icl" data-a="iclose" aria-label="Cerrar">✕</button>':"")+invDetail();
 }
}
var VIM=VIDLE.map(function(u){var i=new Image();i.src=u;return i});
var VSEQ=[0,1,2,3,4,5,4,3,2,1];
function valAnim(){
 [].forEach.call(document.querySelectorAll(".vai"),function(e){var f=VIDLE[VSEQ[Math.floor(clk(e)/150)%VSEQ.length]],c=e.getAttribute("src");if(c!==f&&VIDLE.indexOf(c)>-1)e.src=f})}
var LYI=LY.f.concat(LY.heal.map(function(p){return p.u}),LY.buff.u,LY.bust).map(function(u){var i=new Image();i.src=u;return i});
function lyAnim(){
 [].forEach.call(document.querySelectorAll("img.ly"),function(e){var f=LY.f[Math.floor(clk(e)/280)%LY.f.length];if(e.getAttribute("src")!==f)e.src=f})}
function heroAnim(){syncAnim();valAnim();lyAnim();enAnim();var i=hcbIdx($("dfig")),pn=$("p-eq"),im=$("dfig");if(pn&&!pn.hidden&&im&&invChar===26&&im.dataset.f!==String(i)){im.dataset.f=i;im.src=HE.idle[i]}
 [].forEach.call(document.querySelectorAll("img.fh"),function(e){var i=hcbIdx(e);if(e.dataset.f!==String(i)){e.dataset.f=i;e.src=HE.idle[i]}}); /* protagonista en el muñeco del perfil de un amigo (`frDoll`) */
 [].forEach.call(document.querySelectorAll(".hcb"),function(e){var i=hcbIdx(e);if(e.dataset.f!==String(i)){e.dataset.f=i;e.src=HE.combat[i]}})}
function initInv(){setInterval(heroAnim,60);
 ["p-eq"].forEach(function(pid){$(pid).addEventListener("click",function(e){
  var bt=e.target.closest("button");if(!bt)return;
  if(bt.dataset.a==="eq")return eqPut(+bt.dataset.id);
  if(bt.dataset.a==="iclose"){invSel=null;return renderInv()}
  if(bt.dataset.a==="fuse")return gemFuse();
  if(bt.dataset.a==="sealfuse"&&!bt.disabled)return sealFuse(!!bt.dataset.all);
  if((bt.dataset.a==="un"||bt.dataset.a==="pass")&&performance.now()-UPT<800)return; /* tras «Subir de nivel» se ignoran 0,8 s «Quitar» y «Pasar a…»: al subir rápido se pasaba la pieza a otro personaje sin querer */
  if(bt.dataset.a==="un")return eqTake(bt.dataset.s);
  if(bt.dataset.a==="best")return eqBest();
  if(bt.dataset.a==="dest"){var dp=S.bag[bagIx(+bt.dataset.id)];if(!dp)return;if(destroyAsk(dp)){invDel=dp.u;return renderInv()}return destroyPieces([dp])}
  if(bt.dataset.a==="dok"){var dq=S.bag[bagIx(+bt.dataset.id)];return dq?destroyPieces([dq]):undefined}
  if(bt.dataset.a==="dno"){invDel=0;invDelR=-1;return renderInv()}
  if(bt.dataset.a==="dsp"){invDelOpen=!invDelOpen;invDelR=-1;return renderInv()}
  if(bt.dataset.a==="drok"){return destroyPieces(spares().filter(function(p){return EQ[p.t][3]===invDelR}))}
  if(bt.dataset.dr!==undefined){invDelR=+bt.dataset.dr;return renderInv()}
  if(bt.dataset.a==="usc")return useScroll(bt.dataset.j);
  if(bt.dataset.a==="pass")return eqPass(invChar,bt.dataset.s,+bt.dataset.to);
  if(bt.dataset.ic){invChar=+bt.dataset.ic;invSel=null;return renderInv()}
  if(bt.dataset.a==="up")return eqUp(bt.dataset.s);
  if(bt.dataset.go)return goPanel(bt.dataset.go);
  if(bt.dataset.bc){if(bt.dataset.bc==="eq"&&!ul("eqp"))return lockMsg("stats");invCat=bt.dataset.bc;invSel=null;return renderInv()}
  if(!ul("eqp")&&(bt.dataset.s||bt.dataset.b||bt.dataset.bt!==undefined))return lockMsg("stats");
  if(bt.dataset.bt!==undefined){invTy=bt.dataset.bt;invSel=null;return renderInv()}
  if(bt.dataset.b){var np=S.bag[bagIx(+bt.dataset.b)];if(np&&np.n){delete np.n;dirty=true}
   /* DOBLE TOQUE (2026-12-02): dos toques seguidos a la misma pieza la equipan solos si el hueco está libre */
   var nT=Date.now(),dbl=invLast.id===+bt.dataset.b&&nT-invLast.t<500;invLast={id:+bt.dataset.b,t:nT};
   if(dbl&&np&&canUse(invChar,np)&&!EQM(invChar)[eqSlotFor(EQ[np.t][1],invChar)]){invDel=0;return eqPut(np.u,1)}}
  var br=bt.getBoundingClientRect();invPop=br.top+br.height/2>innerHeight/2?"pt":"pb";
  invDel=0;invSel=bt.dataset.s?{k:"slot",s:bt.dataset.s}:bt.dataset.b?{k:"bag",id:+bt.dataset.b}:bt.dataset.m?{k:"mat",id:bt.dataset.m}:bt.dataset.i?{k:"it",id:bt.dataset.i}:bt.dataset.sc?{k:"sc",id:bt.dataset.sc}:bt.dataset.gm?{k:"gem",id:+bt.dataset.gm}:null;
  renderInv()})});
}
var JOBS={wood:{n:"Talar",mat:"Madera",ic:"🪵",tool:"🪓",base:1/12},ore:{n:"Minar",mat:"Mineral",ic:"💎",tool:"⛏",base:1/14}},JOBK=["wood","ore"],FCAP=100,FLMAX=15,fkey="",fsKey={},FA={wood:{k:"f",d:[260,280,120,160,160,300],hit:2},ore:{k:"m",d:[260,260,300,140,200,220],hit:3}};
JOBS.wood.ic=ic("wood")||JOBS.wood.ic;JOBS.ore.ic=ic("ore")||JOBS.ore.ic;JOBS.wood.tool=ic("wood")||JOBS.wood.tool;JOBS.ore.tool=ic("ore")||JOBS.ore.tool;
FW.imgs=FW.f.concat(FW.m).map(function(u){var i=new Image();i.src=u;return i});
function fLv(id,j){var f=(S.farmLv[id]=S.farmLv[id]||{});return f[j]=f[j]||{lv:1,xp:0}}
function fNeed(l){return Math.round(20*Math.pow(1.25,l-1))}
function fRate(j){var F=S.farm[j];if(F.id===null)return 0;return JOBS[j].base*(1+.12*(fLv(F.id,j).lv-1))*(bAct(j)?SCRM:1)}
function farmOf(id){for(var i=0;i<JOBK.length;i++)if(S.farm[JOBK[i]].id===id)return JOBK[i];return null}
function farmXp(id,j,n){
 var o=fLv(id,j);if(o.lv>=FLMAX){o.xp=0;return}
 o.xp+=n;
 while(o.lv<FLMAX&&o.xp>=fNeed(o.lv)){o.xp-=fNeed(o.lv);o.lv++;log(CH[id][0]+" sube a nivel "+o.lv+" de "+JOBS[j].n.toLowerCase()+".")}
 if(o.lv>=FLMAX)o.xp=0;
}
/* PERGAMINOS DE FARMEO Y EVENTO DEL COFRE (2026-12-02, pedido del usuario): al cruzar de zona con `travel` (Selva <-> Clan) y solo si ya habías llegado al Clan (nunca la primera vez), hay un `EVP` de probabilidad de cofre. Da 1-2 pergaminos al azar (leñador/minero). Cada uno, al usarlo, hace x`SCRM` la producción de ese oficio `SCRT` ms (el tiempo corre aunque estés fuera; usar otro suma tiempo). Estado: `S.scr` (cuántos hay) y `S.bst` (momento en que acaba el efecto). */
var EVP=.02,EVMAX=.5,EVDAY=3,SCRM=2,SCRT=30*60000,SCR={wood:{n:"Pergamino del Leñador",ic:"📜",d:"Talas el doble de rápido durante 30 minutos."},ore:{n:"Pergamino del Minero",ic:"📜",d:"Minas el doble de rápido durante 30 minutos."}};
function chestP(){return (itDay().c||0)>=EVDAY?0:Math.min(EVMAX,EVP*(S.chW||0))} /* anti-trampa (cambiado el 2026-12-02): la probabilidad al cruzar es EVP (2 %) por cada victoria desde el último cruce (`S.chW`), tope EVMAX (50 %); el contador vuelve a 0 en CADA cruce; red de seguridad: máximo EVDAY (3) cofres al día (`itDay().c`) */
function bAct(j){return (S.bst[j]||0)>Date.now()}
function bLeft(j){var m=Math.max(0,Math.ceil(((S.bst[j]||0)-Date.now())/1000));return Math.floor(m/60)+":"+("0"+m%60).slice(-2)}
function useScroll(j){
 if(!(S.scr[j]>0))return;
 var go=function(){if(!(S.scr[j]>0))return;S.scr[j]--;S.bst[j]=Math.max(Date.now(),S.bst[j]||0)+SCRT;log(SCR[j].ic+" Usas el "+SCR[j].n.toLowerCase()+": "+JOBS[j].n.toLowerCase()+" x"+SCRM+" durante 30 min más.");dirty=true;save();invKey="";render()};
 if(S.farm[j].id===null)return askConfirm("Nadie está "+(j==="wood"?"talando":"minando"),"El efecto empieza ya y el tiempo corre aunque no haya nadie. ¿Usarlo igualmente?","Usar",go);
 go()}
function chestEvent(){
 var o=document.createElement("div");o.className="evt";
 o.innerHTML='<div class="evc"><button class="evch" aria-label="Abrir el cofre">🧰</button><p class="evtx">Entre las sombras del camino asoma el cofre de un guerrero que nunca volvió.</p><p class="evh">👆 Toca el cofre para abrirlo</p></div>';
 document.body.appendChild(o);void o.offsetWidth;o.classList.add("on");
 var open=0;
 o.addEventListener("click",function(){
  if(open){o.remove();return}
  open=1;o.classList.add("open");itDay().c=(itDay().c||0)+1;
  var got={wood:0,ore:0},n=Math.random()<.25?2:1,i,h="";
  for(i=0;i<n;i++){var j=Math.random()<.5?"wood":"ore";got[j]++;S.scr[j]=(S.scr[j]||0)+1}
  JOBK.forEach(function(j){if(got[j]){h+='<div class="evr">'+SCR[j].ic+' <b>'+SCR[j].n+'</b> ×'+got[j]+'<br><span>'+SCR[j].d+'</span></div>';log("🧰 Cofre: "+SCR[j].n+" ×"+got[j]+".")}});
  o.querySelector(".evtx").textContent="Lo que los caídos dejaron para el camino, ahora es tuyo.";
  var hn=o.querySelector(".evh");hn.insertAdjacentHTML("beforebegin",h);hn.textContent="👆 Toca para seguir · se usan en Farmeo o en la Mochila";
  dirty=true;save();invKey="";render()});
}
function farmTick(){
 var now=Date.now();
 JOBK.forEach(function(j){
  var F=S.farm[j];
  if(F.id===null||!S.own[F.id]){F.t=now;return}
  var dt=Math.max(0,(now-F.t)/1000),bs=Math.max(0,Math.min(now,S.bst[j]||0)-F.t)/1000;dt+=bs*(SCRM-1);F.t=now; /* pergamino: el tiempo con efecto cuenta doble (también si estabas fuera) */
  if(F.store>=FCAP){F.acc=0;return}
  F.acc+=dt*fRate(j);var n=Math.floor(F.acc);
  if(n>0){n=Math.min(n,FCAP-F.store);F.acc-=Math.floor(F.acc);F.store+=n;if(j==="ore"&&fLv(F.id,j).lv>=FRLV){var fi,fc=0;for(fi=0;fi<n;fi++)if(Math.random()<FRP)fc++;if(fc){S.mats.esquirla=(S.mats.esquirla||0)+fc;log("🔷 Entre el mineral encuentras "+fc+" esquirla"+(fc>1?"s":"")+" arcana"+(fc>1?"s":"")+" ("+S.mats.esquirla+"/"+GEMN+" para fusionar).");invKey="";skKey="";mgKey=""}}farmXp(F.id,j,n);fpop(j,n);dirty=true}
 });
}
function farmFree(id){if(id===26&&S.team.indexOf(id)<0&&S.own[id]){S.team.unshift(id);partyKey="";arenaKey="";initHP();log(CH[id][0]+" vuelve al equipo de combate.")}}
function farmAssign(j,id){
 if(id!==26)return;
 var F=S.farm[j];if(F.id===id)return;
 var old=F.id,from=farmOf(id);
 if(from)S.farm[from].id=null;
 if(old!==null&&!from)farmFree(old);
 var k=S.team.indexOf(id);if(k>-1){S.team.splice(k,1);partyKey="";arenaKey="";initHP()}
 F.id=id;F.t=Date.now();F.acc=0;dirty=true;
 log(CH[id][0]+" empieza a "+JOBS[j].n.toLowerCase()+"."+(team().length?"":" ¡Ojo! No queda nadie en el equipo de combate."));
 save();render();
}
function farmUnassign(j){var F=S.farm[j];if(F.id===null)return;var id=F.id;F.id=null;log(CH[id][0]+" deja de "+JOBS[j].n.toLowerCase()+".");farmFree(id);dirty=true;save();render()}
function farmCollect(j){var F=S.farm[j];if(!F.store)return;S.mats[j]=(S.mats[j]||0)+F.store;log("Recoges "+F.store+" de "+JOBS[j].mat+".");F.store=0;if(j==="ore"&&F.frag){S.mats.esquirla=(S.mats.esquirla||0)+F.frag;log("🔷 Entre el mineral hay "+F.frag+" esquirla"+(F.frag>1?"s":"")+" arcana"+(F.frag>1?"s":"")+" ("+S.mats.esquirla+" / "+GEMN+").");F.frag=0}save();render()}
function fbg(j){return j==="wood"?"assets/img/farm_bg_wood.webp":"assets/img/farm_bg_ore.webp"}
function rng(seed){return function(){seed=(seed*1664525+1013904223)%4294967296;return seed/4294967296}}
function drawCrate(cv){ /* almacén del farmeo (2026-12-01): cajón de tablas dibujado por código */
 var W=40,H=34;cv.width=W;cv.height=H;var c=cv.getContext("2d"),r=rng(3),x,y;
 for(y=0;y<H;y++)for(x=0;x<W;x++){var edge=x<2||x>=W-2||y<2||y>=H-2,pl=y%9===8,sh=Math.floor(r()*14);c.fillStyle=edge?"#3a2410":pl?"#4a2e14":"rgb("+(140+sh)+","+(96+sh)+","+(52+sh/2)+")";c.fillRect(x,y,1,1)}
 for(x=2;x<H-2;x++){c.fillStyle="#5a3a1a";c.fillRect(x+1,x,2,2);c.fillRect(W-x-3,x,2,2)}
}
function buildFarm(){
 var L=$("farml");L.innerHTML="";
 JOBK.forEach(function(j){
  var d=document.createElement("div");d.className="fcard";d.dataset.j=j;
  d.innerHTML='<h3>'+JOBS[j].tool+' '+JOBS[j].n+' · '+JOBS[j].mat+' <button class="btn finf" data-inf="1" aria-label="Información del oficio">ℹ</button></h3>'+
   '<div class="fscene" id="fs-'+j+'" style="background-image:url('+fbg(j)+')"><img class="ftr" alt="" hidden><div class="fch" hidden></div><img class="fsp" alt="" hidden>'+
   '<button class="fbox" aria-label="Recoger '+JOBS[j].mat.toLowerCase()+'"><canvas class="fcr"></canvas><span class="fbl"></span><span class="fbb"><i></i></span></button>'+
   '<div class="fempty">👆 Toca para '+JOBS[j].n.toLowerCase()+'</div><div class="fask" hidden>¿Dejar de '+JOBS[j].n.toLowerCase()+'? <button class="btn" data-fa="yes">✔</button><button class="btn" data-fa="no">✖</button></div></div>'+
   '<div class="finfo"><div class="fwho"></div><div class="xbar"><i class="fxi"></i></div><div class="fst"></div><div class="fsc" hidden><span class="fsb"></span> <button class="btn" data-sc="1"></button></div></div>';
  L.appendChild(d);
  drawCrate(d.querySelector(".fcr"));
 });
 L.addEventListener("click",function(e){
  var card=e.target.closest(".fcard");if(!card)return;var j=card.dataset.j,F=S.farm[j],ask=card.querySelector(".fask");
  var b=e.target.closest("button");
  if(b&&b.dataset.inf){jobInfo(j);return}
  if(b&&b.dataset.sc){useScroll(j);return}
  if(b&&b.classList.contains("fbox")){if(F.store){var n=F.store;farmCollect(j);fpop(j,n,1)}return}
  if(b&&b.dataset.fa==="yes"){ask.hidden=true;farmUnassign(j);return}
  if(b&&b.dataset.fa==="no"){ask.hidden=true;return}
  if(!e.target.closest(".fscene"))return;
  if(F.id===null){if(S.own[26])farmAssign(j,26)}
  else{ask.hidden=false;clearTimeout(ask._t);ask._t=setTimeout(function(){ask.hidden=true},4000)}
 });
}
function jobInfo(j){ /* botón ℹ del oficio (2026-12-04, pedido del usuario): tabla de producción por nivel de oficio. Se cierra con «Entendido» o pulsando fuera. La producción usa la misma fórmula que fRate (sin pergamino). */
 var F=S.farm[j],cur=F.id!==null?fLv(F.id,j).lv:0,h='<h2>'+JOBS[j].tool+' '+JOBS[j].n+': producción por nivel</h2><p class="dim">Cada nivel de oficio sube la producción un 12 % de la base. Se sube con la práctica (nivel máx. '+FLMAX+').</p><table class="jtab" style="width:100%;text-align:center"><tr><th>Nivel</th><th>'+JOBS[j].mat+' / min</th><th>Práctica para subir</th></tr>',i;
 for(i=1;i<=FLMAX;i++)h+='<tr'+(i===cur?' style="color:var(--gold)"':'')+'><td>'+i+(i===cur?' ◀':'')+'</td><td>'+(JOBS[j].base*60*(1+.12*(i-1))).toFixed(1)+'</td><td>'+(i<FLMAX?fNeed(i):"—")+'</td></tr>';
 h+='</table><p class="dim">Con un pergamino la producción se multiplica por '+SCRM+' mientras dura.</p>';
 var o=document.createElement("div");o.className="ovl";o.innerHTML='<div class="win long">'+h+'<p style="text-align:center"><button class="btn">Entendido</button></p></div>';
 o.addEventListener("click",function(e){if(e.target===o||e.target.closest("button"))o.remove()});document.body.appendChild(o)}
function fScene(j){
 var F=S.farm[j],sc=$("fs-"+j),id=F.id,mode=id===null?"empty":(id===26?"anim":"idle"),key=mode+"|"+id;
 if(fsKey[j]===key)return;fsKey[j]=key;
 var q=function(s){return sc.querySelector(s)};
 q(".fempty").hidden=mode!=="empty";q(".fsp").hidden=mode!=="anim";q(".fask").hidden=true;
 var idle=mode==="idle",showT=mode==="empty"||idle; /* en vacío se ve el árbol/la mina para poder tocarlos */
 q(".ftr").hidden=!showT;q(".fch").hidden=!idle;
 q(".ftr").src=j==="wood"?FW.tree:FW.rock; /* el mineral es el mismo dibujo que sale al minar (farm_13 = montón de farm_09 recortado, mismo lienzo 340x340) */if(idle){q(".fch").innerHTML=art(id);var im=q(".fch img");if(im)A(im,[{transform:"translateY(0)"},{transform:"translateY(-3px)"},{transform:"translateY(0)"}],1400,{iterations:Infinity})}
 if(mode==="anim"){q(".fsp").src=FW[FA[j].k][0];fIdx[j]=-1}
}
function fpop(j,n,box){
 if($("p-farm").hidden)return;var sc=$("fs-"+j);if(!sc)return;
 var p=document.createElement("div");p.className="fpop"+(box?" fpb":"");p.innerHTML="+"+n+" "+JOBS[j].ic;sc.appendChild(p);
 A(p,[{transform:"translateY(0)",opacity:1},{transform:"translateY(-60px)",opacity:0}],1100);ST(function(){p.remove()},1100);
}
var fIdx={};
function farmAnim(){
 if($("p-farm").hidden)return;
 JOBK.forEach(function(j){
  if(S.farm[j].id!==26)return;
  var c=FA[j],d=c.d,cy=d.reduce(function(a,b){return a+b},0),t=Date.now()%cy,i=0,a=0;while(i<d.length-1&&t>=a+d[i]){a+=d[i];i++}
  if(i!==fIdx[j]){fIdx[j]=i;var sc=$("fs-"+j),im=sc.querySelector(".fsp");if(im&&!im.hidden)im.src=FW[c.k][i];
   if(i===c.hit)A(sc,[{transform:"translate(0,0)"},{transform:"translate(-3px,2px)"},{transform:"translate(3px,-1px)"},{transform:"translate(0,0)"}],150)}
 });
}
function updFarm(){
 JOBK.forEach(function(j){
  var F=S.farm[j],d=$("farml").querySelector('.fcard[data-j="'+j+'"]');if(!d)return;
  fScene(j);
  var id=F.id,o=id!==null?fLv(id,j):null,rt=fRate(j)*60;
  d.querySelector(".fwho").textContent=id===null?"Sin personaje asignado":CH[id][0]+" · Nv de oficio "+o.lv+(o.lv>=FLMAX?" (máx)":" ("+o.xp+"/"+fNeed(o.lv)+")");
  d.querySelector(".fxi").style.width=(o?(o.lv>=FLMAX?100:o.xp/fNeed(o.lv)*100):0)+"%";
  d.querySelector(".fst").textContent=id===null?"Producción: —":"Producción: "+rt.toFixed(1)+"/min"+(bAct(j)?" (x"+SCRM+")":"");
  var sb=d.querySelector(".fsc"),sn=S.scr[j]||0;sb.hidden=!(sn||bAct(j));sb.querySelector(".fsb").textContent=bAct(j)?"🔥 x"+SCRM+" · "+bLeft(j):"";var sbt=sb.querySelector("button");sbt.hidden=!sn;sbt.textContent=SCR[j].ic+" "+(bAct(j)?"+30 min":"Usar pergamino")+" (×"+sn+")";
  var bx=d.querySelector(".fbox");bx.querySelector(".fbl").innerHTML=JOBS[j].ic+" "+F.store+"/"+FCAP;bx.querySelector(".fbb i").style.width=(F.store/FCAP*100)+"%";
  bx.classList.toggle("has",F.store>0);bx.classList.toggle("full",F.store>=FCAP);
 });
 $("mats").innerHTML=JOBK.map(function(j){return JOBS[j].ic+" "+JOBS[j].mat+": "+(S.mats[j]||0)}).join("   ");
}
/* Carta de personaje (también la usa el tutorial `cardTut`). */
function pcardH(id){return '<div class="pc'+(id===26?" hero":" comp")+'" data-id="'+id+'" style="--c:var(--r'+CH[id][2]+')">'+(id===26?'<div class="hbadge">★ Protagonista</div>':'<button class="swp" data-sw="'+id+'" aria-label="Cambiar acompañante" title="Cambiar acompañante">🔄</button>')+'<div class="e">'+art(id)+(KOI[id]?'<img class="kox k'+id+'" alt="" src="'+KOI[id]+'">':'')+'</div><div class="plv"></div><div class="pn">'+CH[id][0].split(" ")[0]+'</div><div class="pbar"><i class="php"></i></div><div class="pt"></div><div class="ybar"><i></i></div><div class="tbar"><i></i></div><div class="xbar"><i></i></div><div class="pxt"></div><div class="pst"></div></div>'}
function buildParty(){
 var ids=team(),away=!!S.own[26]&&ids.indexOf(26)<0,key=ids.join(",")+"|"+(away?1:0);if(key===partyKey)return;partyKey=key;
 var h="",cs=ids.filter(function(i){return i!==26}),i;
 var pcard=pcardH;
 if(S.own[26])h+=away?'<div class="pc hero away dim" role="button"><div class="hbadge">★ Protagonista</div><div class="e">⛏️</div>'+CH[26][0]+'<br>Farmeando<br><small>👆 Toca para traerlo</small></div>':pcard(26);
 for(i=0;i<2;i++)h+=cs[i]!==undefined?pcard(cs[i]):'<div class="pc comp empty dim"><div class="e">➕</div>Acompañante</div>';
 $("team").innerHTML=h;
}
function updParty(){
 initHP();
 [].forEach.call($("team").querySelectorAll(".pc[data-id]"),function(c){
  var id=+c.dataset.id,m=mhp(id),hp=Math.max(0,AH[id]||0),y=Math.min(ybMax(id),YB[id]||0),q=CQ[id];
  var wasKo=c._k;c._k=hp<=0;c.classList.toggle("ko",hp<=0);if(hp<=0&&wasKo===false)(function(i){if(i)A(i,[{translate:"0 -20px",transform:"scale(1.03,1.14)",opacity:0},{translate:"0 0",transform:"scale(1.07,.9)",opacity:1,offset:.5},{translate:"0 0",transform:"none",opacity:1}],520)})(c.querySelector(".kox"));c.classList.toggle("rdy",y>=1&&hp>0&&!q);c.classList.toggle("qd",!!q);
  c.querySelector(".php").style.width=(hp/m*100)+"%";
  c.querySelector(".pt").textContent="PV "+fmt(hp)+" / "+fmt(m);
  c.querySelector(".ybar i").style.width=(y/ybMax(id)*100)+"%";c.querySelector(".ybar").style.setProperty("--n",Math.round(ybMax(id)*2));
  c.querySelector(".tbar i").style.width=Math.min(100,(TGA[id]||0)*100)+"%";
  var o=S.own[id],lv=o.lv||1,mx=lvMax(o);c.querySelector(".plv").textContent=lv>=mx?(mx>=LVMAX?"Nv MAX":"Nv "+lv+" (tope)"):"Nv "+lv;c.querySelector(".xbar i").style.width=(lv>=mx?100:Math.min(100,(o.xp||0)/xpNeed(lv)*100))+"%";var pxe=c.querySelector(".pxt");if(pxe)pxe.textContent=lv>=mx?(mx>=LVMAX?"EXP al máximo":"EXP en el tope"):"EXP "+fmt(Math.floor(o.xp||0))+" / "+fmt(xpNeed(lv));
  c.querySelector(".pst").textContent=hp<=0?"Caído":q?("En espera: "+(q.t==="skill"?skName(id,q.s):q.t==="magic"?MG[q.m].n:ITEMS[q.i].n)+(qReady(id,q)?"":" (al cargar)")):(STN[id]>0?"💫 Aturdido ("+STN[id]+")":PSN[id]?"☠ Veneno":(y>=1?"¡Listo! Toca para actuar":"Toca para preparar"));
 });
 allyEls().forEach(function(x){var k=!alive(+x.dataset.id),was=x._k;x._k=k;x.classList.toggle("ko",k);if(k&&was===false)koFall(x)});
 if(cmdFor!==null&&(!alive(cmdFor)||CQ[cmdFor]))closeCmd();
if(cmdFor!==null)updStrip();
 $("etg").style.width=Math.min(100,TGE*100)+"%";
 $("auto").innerHTML=autoOk()?"Auto habilidades: "+(S.auto?"SÍ":"NO"):LKI("Auto habilidades ");
 var bl=team().filter(function(i){return BF[i]>0}).map(function(i){return CH[i][0]+" "+BF[i]}).join(", ");bl=bl?"Bendición celestial +30% ataque (turnos: "+bl+")":"";
 var ps=team().filter(function(i){return PSN[i]}).map(function(i){return CH[i][0]}).join(", ");
updBadges();
 $("thpt").textContent=team().length?(bl+(bl&&ps?" · ":"")+(ps?"Envenenado: "+ps:"")):"Sin equipo: invoca personajes";
}
/* Iconos de estado (buffs/debuffs) sobre la cabeza: [icono, clase g=ventaja d=desventaja, turnos o "" si no tiene límite, texto]. Para añadir un estado nuevo, una línea en stOf (aliados) o foeSt (enemigos). */
function stOf(id){var l=[];if(id===25&&(PROV>0||PVA))l.push([ic("st_taunt"),"g pv",PROV+(PVA?1:0),"Provocar: los próximos ataques del enemigo van contra ella y recibe un 30 % menos de daño"]);if(HT[id]>0)l.push([ic("haste"),"g",Math.ceil(HT[id]),"Prisa: la barra amarilla carga el doble de rápido"]);if(RFL[id])l.push(["🔵","g",RFL[id],"Reflejos: puedes esquivar los próximos ataques del enemigo"]);if(BF[id]>0)l.push([ic("bless"),"g",BF[id],"Bendición celestial: +30% de ataque"]);if(SHL[id]>0)l.push([ic("st_shield"),"g",Math.ceil(SHL[id]),"Escudo de luz: recibes un 30% menos de daño"]);if(FOT[id]>0&&(id===24||id===26))l.push([ic("focus"),"g",FOT[id],"Foco: "+FOC_P+"% de crítico y +"+FOC_CD+"% de daño crítico durante "+FOT[id]+" turnos de este personaje"]);if(PSN[id])l.push([ic("st_poison"),"d","","Veneno"]);if(STN[id]>0)l.push([ic("st_stun"),"d",STN[id],"Aturdido: no puede atacar durante "+STN[id]+" turno"+(STN[id]>1?"s":"")+" suyo"+(STN[id]>1?"s":"")+" (sus barras siguen cargando). La Panacea lo cura"]);return l}
function foeSt(){var l=FB.map(function(b){return [ic("st_bleed"),"d",b.t,"Sangrado: "+fmt(b.d)+" de daño por turno"]});if(FP>0)l.push([ic("st_poison"),"d",FP,"Veneno: 3% de la vida máxima por turno y -10% de ataque"]);if(BRK>0)l.push(["💢","d",BRK,"Defensa rota: la defensa del enemigo baja un 75 %"]);if(ICE>0)l.push([ic("ice"),"d",Math.ceil(ICE),"Hielo: el enemigo ataca el doble de lento"]);return l}
function putBadges(el,l){
 var h=l.map(function(b){return '<span class="sb '+b[1]+'" title="'+b[3]+'">'+b[0]+(b[2]!==""?'<i>'+b[2]+'</i>':"")+'</span>'}).join(""),c=el.querySelector(":scope>.sbs");
 if(!c){if(!h)return;c=document.createElement("div");c.className="sbs";el.appendChild(c)}
 if(c.dataset.h!==h){c.dataset.h=h;c.innerHTML=h}
}
function updBadges(){allyEls().forEach(function(el){var id=+el.dataset.id;putBadges(el,alive(id)?stOf(id):[]);el.classList.toggle("shl",alive(id)&&SHL[id]>0)});var f=$("foe");if(f){putBadges(f,vict?[]:foeSt());f.classList.toggle("iced",ICE>0&&!vict);icyEdge();var bc=f.querySelector(":scope>.sbs"),bi=f.firstChild,bs=bi&&bi.dataset&&bi.dataset.sp?EN[bi.dataset.sp]:null;if(bc){var mb=bs&&bs.by?2-bs.by*bi.offsetHeight:2;mb=Math.min(mb,f.offsetTop-bc.offsetHeight-12);bc.style.marginBottom=mb!==2?mb+"px":""}}} /* enemigos muy altos (oso, 2026-12-03): si los iconos no caben encima de la cabeza (se salían por arriba de la arena y se cortaban), bajan lo justo para quedar dentro */
/* ---- Pestaña Estadísticas: desglose de ataque y vida de cada personaje (misma fórmula que st()) ---- */
var stSel=26,stKey="",ROLN={B:"Equilibrado",T:"Tanque",D:"Dañador",H:"Sanador"};
function stBreak(id){
 var o=S.own[id],c=CH[id],m=lvM(o.lv||1),f=RF[c[3]],b=RB[c[2]],q=eqBonus(id),pb=petBonus(),ps=petSub(),tr=trBonus(id),out={};
 [["a",0],["h",1]].forEach(function(z){var k=z[0],base=b[z[1]]*f[z[1]],A1=base*m,pf=k==="a"?ps.a:ps.h,eq=A1*q[k]+(k==="a"?q.fa:q.fh),sub=A1+eq+pf+tr[k];
  out[k]={base:base,lv:base*(m-1),eq:eq,eqp:q[k],tree:tr[k],pet:pf,pas:sub*pb[k],pasp:pb[k],tot:sub*(1+pb[k])}});
 var s=st(id),qq=eqBonus(id),d0=RDEF[c[3]]+c[2]*1.5;
 var d1=dBase(id)+qq.d+tr.d,v1=Math.max(VMIN,Math.min(VMAX,vBase(id)+qq.v+tr.v));
 out.d={base:d0,lv:dBase(id)-d0,eq:qq.d,tree:tr.d,pas:s.def-d1,pasp:pb.d,tot:s.def};
 out.v={base:vBase(id),lv:0,eq:qq.v,tree:tr.v,pas:s.vel-v1,pasp:pb.v,tot:s.vel};
 out.sa={base:0,lv:0,eq:qq.sa,tree:0,tot:s.sa};
 out.c={base:CD0,lv:0,eq:qq.c,tree:tr.c,tot:s.cd};
 out.p={base:PC0,lv:0,eq:qq.pc,tree:tr.pc,pas:s.cr-PC0-qq.pc-tr.pc,tot:s.cr};
 return out;
}
function stBlock(ic,name,d,suf,txt){suf=suf||"";
 var seg=[["Base","#6f7fd8",d.base],["Nivel","#4aa8ff",d.lv],["Equipo","#38d27a",d.eq],["Mascotas (subestadística)","#ff9a4a",d.pet],["Mascota equipada (pasiva)","#b070ff",d.pas],["Árbol de habilidades","#e0c040",d.tree]],
  tot=d.tot||1,pc=function(x){return Math.round(x*1000)/10};
 var h='<div class="stb"><div class="sth"><span>'+ic+' '+name+'</span><b>'+fmt(d.tot)+suf+'</b></div><div class="stbar">'+seg.map(function(x){return x[2]>0?'<i style="width:'+(x[2]/tot*100)+'%;background:'+x[1]+'" title="'+x[0]+'"></i>':""}).join("")+'</div><div class="stl">';
 seg.forEach(function(x,i){if(!(x[2]>0))return;var ex=i===2&&d.eqp?" <small>(+"+pc(d.eqp)+"%)</small>":i===4&&d.pasp?" <small>(+"+pc(d.pasp)+"%)</small>":"";
  h+='<div><span class="dot" style="background:'+x[1]+'"></span>'+x[0]+ex+'<b>'+(i===0?"":x[2]<0?"":"+")+fmt(x[2])+suf+'</b></div>'});
 return h+'</div>'+(txt?'<div class="dim" style="margin-top:4px">'+txt+'</div>':"")+'</div>';
}
function renderStats(){
 var pn=$("p-stats");if(pn.hidden)return;
 var ids=skIds();if(!ids.length)return;if(ids.indexOf(stSel)<0)stSel=ids[0];
 var id=stSel,o=S.own[id],key=JSON.stringify([id,o,S.eq,S.pets,S.petEq,CH[26][0],BF[id]||0,ids,S.stage]);if(key===stKey)return;stKey=key;
 var c=CH[id],B=stBreak(id),fl=foeOf(S.stage),h='<div class="sumrow skhd"><button class="btn" data-a="prev"'+(ids.length<2?" disabled":"")+'>◀</button><div class="skn">'+esc(c[0])+'</div><button class="btn" data-a="next"'+(ids.length<2?" disabled":"")+'>▶</button></div>';
 h+='<div class="stp" style="--c:var(--r'+c[2]+')"><div class="stf">'+art(id,"p")+'</div><div class="sti"><div class="stn">'+esc(c[0])+'</div><div>Nivel <b>'+(o.lv||1)+'</b>'+((o.lv||1)>=lvMax()?' <small>(tope)</small>':"")+'</div><div class="dim">'+RN[c[2]]+' · '+ROLN[c[3]]+'</div><div class="dim">'+(id===26?"Protagonista":"Copias: "+(o.n||1))+'</div></div></div>';
 var xlv=o.lv||1,xmx=lvMax(o),xnd=xpNeed(xlv),xnow=Math.floor(o.xp||0);
 h+='<div class="stx"><b>⭐ Experiencia</b>'+(xlv>=xmx?'<div class="dim">'+(xmx>=LVMAX?"Nivel máximo.":"Está en el tope de nivel que permite tu etapa.")+'</div>':'<div class="xbar xlg"><i style="width:'+Math.min(100,xnow/xnd*100)+'%"></i></div><div><b>'+fmt(xnow)+' / '+fmt(xnd)+'</b> <span class="dim">('+Math.floor(Math.min(100,xnow/xnd*100))+' %) · te faltan <b>'+fmt(xnd-xnow)+'</b> para el nivel '+(xlv+1)+'</span></div>')+'</div>';
 h+=stBlock(ic("atk"),"Ataque",B.a,"",id===25?"Lyra no pega: su <b>curación escala con su ataque</b>. Cada cura recupera <b>"+fmt(B.a.tot*LYK*(1+B.sa.tot/100))+"</b> de vida a cada aliado (ataque × "+LYK.toString().replace(".",",")+" × sanación).":undefined)+stBlock(ic("hp"),"Vida (PV)",B.h);
 h+=stBlock(ic("def"),"Defensa",B.d,"","Quita un <b>"+Math.round(allyRed(id)*100)+" %</b> del daño de un enemigo de la etapa actual (Nv "+fl.lv+"). No frena sangrado ni veneno.");
 h+=stBlock(ic("speed"),"Velocidad",B.v,"","Su barra de turno tarda <b>"+(300/B.v.tot).toFixed(2)+" s</b> en llenarse (100 = 3 s; más es más rápido).");
 if(id===25)h+=stBlock(ic("heal")||"💗","Sanación",B.sa,"%","Aumenta un <b>"+Math.round(B.sa.tot)+" %</b> lo que cura (se multiplica con su ataque). Sale de anillos, colgantes, pendientes, guantes y bastones (al azar).");
 if(id===24||id===26)h+=stBlock(ic("crit"),"Prob. de crítico",B.p,"%","Cada ataque normal tiene un <b>"+Math.round(B.p.tot)+" %</b> de que aparezca el aro del crítico. Si lo aciertas, el golpe hace más daño; si lo fallas, nada.");
 if(id===24||id===26)h+=stBlock(ic("critdmg"),"Daño crítico",B.c,"%","Un crítico hace x<b>"+(1+B.c.tot/100).toFixed(2)+"</b> de daño.");
 if(BF[id]>0)h+='<div class="stx">✨ Bendición activa (+30 % ataque, '+BF[id]+' turnos): en combate el ataque es <b>'+fmt(B.a.tot*1.3)+'</b></div>';
 {var eqm=EQM(id),eqs=Object.keys(eqm).map(function(k){var p=eqm[k],e=p&&EQ[p.t];return e?'<div>'+e[2]+' '+e[0]+' <b>'+eqStat(p)+'</b></div>':""}).join("");h+='<h3 class="skl">Equipo puesto</h3><div class="stx">'+(eqs||'<span class="dim">Sin equipo. Fabrica piezas en el Taller.</span>')+'</div>'}
 var pk=PKEYS.filter(function(k){return S.pets[k]&&petStars(k,S.pets[k].n)>0}),pe=petEqd();
 h+='<h3 class="skl">Mascotas</h3><div class="stx">'+(pk.length?pk.map(function(k){var ss=petSubTxt(k),eqd=k===pe;return '<div class="pr">🐾 '+PETS[k].n+' <small>Nv '+(S.pets[k].lv||1)+'</small>'+(eqd?' <small>(equipada)</small>':"")+'<b>'+(ss?ss:"")+(eqd?(ss?" · ":"")+"pasiva "+petTxt(k,petStars(k,S.pets[k].n)):"")+'</b></div>'}).join(""):'<span class="dim">Aún no tienes mascotas.</span>')+'</div>';
 $("stbody").innerHTML=h;
}
function stClick(e){var b=e.target.closest("button[data-a]");if(!b||b.disabled)return;var ids=skIds(),i=ids.indexOf(stSel);stSel=ids[(i+(b.dataset.a==="prev"?ids.length-1:1))%ids.length];stKey="";render()}
/* ---- Pestaña Habilidades ---- */
var trScrG="",skSel=26,skKey="",mgSel=26,mgKey="",skAsked=false;
/* MODO AUTOMÁTICO POR PERSONAJE (2026-12-01, pedido del usuario): S.au[id]={m:"smart"|"mine",r:[{c:condición,s:habilidad}]}. "smart" = el juego decide; "mine" = se miran las reglas de arriba abajo y manda la primera que se cumpla y se pueda usar; si ninguna, se guarda la barra. s: "" = la primera habilidad, "prov" = Provocar, "hold" = guardar la barra. */
var AUMAX=3,AUC={always:"Siempre",ally25:"Un compañero con menos del 25 % de vida",ally50:"Un compañero con menos del 50 % de vida",ally75:"Un compañero con menos del 75 % de vida",melt:"Él mismo con menos del 50 % de vida",megt:"Él mismo con más del 50 % de vida",flt25:"Enemigo con menos del 25 % de vida",flt50:"Enemigo con menos del 50 % de vida",flt75:"Enemigo con menos del 75 % de vida",fgt25:"Enemigo con más del 25 % de vida",fgt50:"Enemigo con más del 50 % de vida",fgt75:"Enemigo con más del 75 % de vida",boss:"El enemigo es un jefe"};
function auCfg(id){var a=S.au&&S.au[id];return a&&Array.isArray(a.r)?a:{m:"smart",r:id===25?[{c:"ally50",s:"prov"},{c:"always",s:""}]:[{c:"always",s:""}]}}
function auEdit(id){S.au=S.au||{};return S.au[id]=JSON.parse(JSON.stringify(auCfg(id)))}
function allyUnder(id,p){return team().some(function(i){return i!==id&&alive(i)&&AH[i]<mhp(i)*p})}
function auCond(id,c){var me=AH[id]/mhp(id),f=eHP/eMax(),F=curFoe(),n=+c.replace(/\D/g,"")/100;
 if(c==="always")return true;if(c==="boss")return!!(F.b||F.v);if(c==="melt")return me<.5;if(c==="megt")return me>.5;
 if(c.indexOf("ally")===0)return allyUnder(id,n);if(c.indexOf("flt")===0)return f<n;if(c.indexOf("fgt")===0)return f>n;return false}
/* Kuro: kKey(s) = habilidad que se lanzaría con la orden `s` ("" = la elige el juego: jefe → veneno, Sombras, sangrado; enemigo normal → sangrado, Sombras, veneno; salta la que no sirve ahora, p. ej. veneno ya puesto) */
function kKey(s){var l=kuroSk();if(s&&l.indexOf(s)>-1)return s;var f=curFoe(),o=(f.b||f.v)?["venom","shadow","bleed"]:["bleed","shadow","venom"],i;o=o.filter(function(k){return l.indexOf(k)>-1});for(i=0;i<o.length;i++)if(!(o[i]==="venom"&&FP>1))return o[i];return o[0]||null}
function auCan(id,s){if(id===25)s=lKey(s)||s;if(s==="rev")return revCan(id)&&ybMax(id)>=1.5;if(s==="prov")return provOk(id)&&PROV<=0&&!lyraSolo();if(id===24){var vk=vKey(s);return vk!==null&&!(vk==="cross"&&BRK>0)}var sk=skl(id);if(!sk)return false;
 if(id===25)return!lyraSolo()&&!team().every(function(i){return !alive(i)||BF[i]>1});if(id===26){var k=kKey(s);return k!==null&&!(k==="venom"&&FP>1)}return true}
/* qué lanza el automático en este turno: "" / "prov", o null = nada */
function auPick(id){var a=auCfg(id),i,r;
 if(a.m!=="mine"){if(auCan(id,"rev")&&(YB[id]||0)>=1.5)return"rev";if(auCan(id,"prov")&&AH[id]>mhp(id)*.5&&allyUnder(id,.5))return"prov";if(id===25)return lSk().indexOf("bless")>-1&&auCan(id,"bless")?"bless":null;return auCan(id,"")?(id===26?kKey(""):""):null}
 for(i=0;i<a.r.length;i++){r=a.r[i];if(!auCond(id,r.c))continue;if(r.s==="hold")return null;if(auCan(id,r.s))return r.s}
 return null}
function auName(id,s){return s==="hold"?"Guardar la barra":(!s)?"La que elija el juego":skName(id,s)}
/* Apartado «Automático» de Personajes → Habilidades */
function autoBlock(id){
 var h='<h3 class="skl">🤖 Automático</h3><div class="stx aub">';
 if(!skl(id))return h+'<div class="dim">Se podrá configurar cuando tenga una habilidad.</div></div>';
 var a=auCfg(id),mine=a.m==="mine";
 h+='<div class="aum"><button class="btn'+(mine?"":" on")+'" data-au="smart">Inteligente</button><button class="btn'+(mine?" on":"")+'" data-au="mine">Mis prioridades</button></div>';
 if(!mine)h+='<div class="dim">'+(id===25?(provOk(id)?"Lyra provoca si un compañero baja de media vida y ella está por encima; si no, lanza la Bendición cuando se acaba.":"Lanza la Bendición cuando se acaba."):"Lanza su habilidad en cuanto la barra amarilla está llena.")+'</div>';
 else{h+='<div class="dim">Se miran de arriba abajo: se lanza la primera que se cumpla.</div>';
  var sks=[""].concat(eqSk(id),["hold"]);
  a.r.forEach(function(r,i){h+='<div class="aur"><div class="aurh"><b>'+(i+1)+'.º</b><button class="btn" data-au="up" data-i="'+i+'" aria-label="Subir"'+(i?"":" disabled")+'>▲</button><button class="btn" data-au="down" data-i="'+i+'" aria-label="Bajar"'+(i<a.r.length-1?"":" disabled")+'>▼</button><button class="btn" data-au="del" data-i="'+i+'" aria-label="Quitar">✕</button></div>'+
   '<label>Si…<select data-ausel="c" data-i="'+i+'">'+Object.keys(AUC).map(function(c){return '<option value="'+c+'"'+(c===r.c?" selected":"")+'>'+AUC[c]+'</option>'}).join("")+'</select></label>'+
   '<label>Lanza<select data-ausel="s" data-i="'+i+'">'+sks.map(function(s){return '<option value="'+s+'"'+(s===r.s?" selected":"")+'>'+auName(id,s)+'</option>'}).join("")+'</select></label></div>'});
  h+=(a.r.length<AUMAX?'<button class="btn" data-au="add">+ Añadir regla</button>':"")+'<div class="dim">Si no se cumple ninguna, guarda la barra.</div>'}
 return h+'<div class="dim">El automático solo funciona en etapas e incursiones ya superadas.</div></div>'}
function auClick(b){var id=skSel,k=b.dataset.au,i=+b.dataset.i,a=auEdit(id),t;
 if(k==="smart"||k==="mine")a.m=k;else if(k==="add"&&a.r.length<AUMAX)a.r.push({c:"always",s:""});else if(k==="del")a.r.splice(i,1);
 else{var j=k==="up"?i-1:i+1;if(a.r[i]&&a.r[j]){t=a.r[i];a.r[i]=a.r[j];a.r[j]=t}}
 dirty=true;save();skKey="";mgKey="";render()}
function auChange(e){var s=e.target.closest("select[data-ausel]");if(!s)return;var a=auEdit(skSel),r=a.r[+s.dataset.i];if(!r)return;r[s.dataset.ausel]=s.value;dirty=true;save();skKey="";mgKey="";render()}
function skPending(){return !!S.own[26]&&(S.own[26].lv||1)>=5&&!kuroLearned().length}
function skIds(){return Object.keys(S.own).map(Number).sort(function(a,b){return a===26?-1:b===26?1:a-b})}
var skNode="c"; /* nodo seleccionado de la red (ver `treeHtml`) */
/* ===== RED DE HABILIDADES DE KURO (interfaz) ===== el mapa se desplaza con el dedo; los nodos pegados a uno desbloqueado brillan si te llegan los puntos */
var trW=1280,trSL=null,trST=0,trZ=.75,TRZMIN=.2,TRZMAX=1.5,trP={},trDrag=null,trPinch=null,trMoved=false;
try{var z0=parseFloat(localStorage.getItem("cc-trz"));if(z0>=TRZMIN&&z0<=TRZMAX)trZ=z0}catch(e){}
/* ZOOM DEL MAPA (2026-12-01, pedido del usuario): barra con − / + / «Ver todo», rueda del ratón y pellizco con dos dedos; se arrastra con el dedo o el ratón. `.trw` mide W×zoom (para que el scroll cuadre) y `.trc` se escala con transform. El zoom se recuerda en localStorage. */
function trApply(z){
 z=Math.max(TRZMIN,Math.min(TRZMAX,z));trZ=z;var W=trW,w=$("trw"),c=w&&w.firstChild,r=$("trzr");
 if(w){w.style.width=W*z+"px";w.style.height=W*z+"px";c.style.transform="scale("+z+")"}if(r)r.value=Math.round(z*100);
 var l=$("trzl");if(l)l.textContent=Math.round(z*100)+" %";try{localStorage.setItem("cc-trz",z)}catch(e){}}
function trZoomAt(z,cx,cy){
 var v=$("trv");if(!v)return;z=Math.max(TRZMIN,Math.min(TRZMAX,z));var rc=v.getBoundingClientRect(),px=cx-rc.left+v.scrollLeft,py=cy-rc.top+v.scrollTop,k=z/trZ;
 trApply(z);v.scrollLeft=px*k-(cx-rc.left);v.scrollTop=py*k-(cy-rc.top);trSL=v.scrollLeft;trST=v.scrollTop}
function trZoomC(z){var v=$("trv");if(!v)return;var rc=v.getBoundingClientRect();trZoomAt(z,rc.left+rc.width/2,rc.top+rc.height/2)}
function trFit(){var v=$("trv");if(!v)return;trApply(Math.min(v.clientWidth,v.clientHeight)/trW);v.scrollLeft=0;v.scrollTop=0;trSL=0;trST=0}
function trDown(e){var v=e.target.closest&&e.target.closest("#trv");if(!v)return;trP[e.pointerId]={x:e.clientX,y:e.clientY};var ids=Object.keys(trP);
 if(ids.length===1){trDrag={sl:v.scrollLeft,st:v.scrollTop,x:e.clientX,y:e.clientY};trMoved=false}
 else if(ids.length===2){var a=trP[ids[0]],b=trP[ids[1]];trPinch={d:Math.hypot(a.x-b.x,a.y-b.y)||1,z:trZ};trDrag=null;trMoved=true}}
function trMove(e){if(!trP[e.pointerId])return;trP[e.pointerId]={x:e.clientX,y:e.clientY};var v=$("trv");if(!v)return;var ids=Object.keys(trP);
 if(ids.length>=2&&trPinch){var a=trP[ids[0]],b=trP[ids[1]];trZoomAt(trPinch.z*(Math.hypot(a.x-b.x,a.y-b.y)||1)/trPinch.d,(a.x+b.x)/2,(a.y+b.y)/2)}
 else if(trDrag){var dx=e.clientX-trDrag.x,dy=e.clientY-trDrag.y;if(Math.abs(dx)+Math.abs(dy)>6)trMoved=true;if(trMoved){v.scrollLeft=trDrag.sl-dx;v.scrollTop=trDrag.st-dy;trSL=v.scrollLeft;trST=v.scrollTop}}}
function trUp(e){if(!trP[e.pointerId])return;delete trP[e.pointerId];var ids=Object.keys(trP),v=$("trv");
 if(ids.length<2)trPinch=null;if(!ids.length)trDrag=null;else if(ids.length===1&&v){var p=trP[ids[0]];trDrag={sl:v.scrollLeft,st:v.scrollTop,x:p.x,y:p.y}}}
function trWheel(e){if(!e.target.closest("#trv"))return;e.preventDefault();trZoomAt(trZ*(e.deltaY<0?1.12:1/1.12),e.clientX,e.clientY)}
function treeHtml(id){
 var g=TRG[id],W=2*g.cx,pts=trPts(id),h='<div class="trp"><span>⭐ Puntos: <b>'+pts+'</b> <span class="dim">('+TRPL+' por nivel · gastados '+trSpent(id)+')</span></span><button class="btn" data-a="treset"'+(trL(id).length?"":" disabled")+'>↺ Restablecer</button></div>';
 if(S.trNew&&id===26)h+='<div class="skc"><div class="dim">🔄 <b>El árbol ha cambiado:</b> ahora es más grande, ganas '+TRPL+' puntos por nivel y solo puedes llevar '+TREQ+' habilidades equipadas. Se te han devuelto los puntos; he vuelto a desbloquear lo que tenías si te llegaban.</div><button class="btn" data-a="trok">Entendido</button></div>';
 trW=W;var eqs=eqSk(id),lrn=trLearned(id);
 var bo=trBonus(id),bl=["a","h","d","pc","c","v"].filter(function(s){return bo[s]>0}).map(function(s){return '<span class="trb">'+TRSTAT[s][1]+' +'+trN(Math.round(bo[s]*10)/10)+' '+TRSTAT[s][0]+'</span>'});if(bo.seg)bl.push('<span class="trb">'+ic("barnode")+' +'+bo.seg+' segmento'+(bo.seg>1?"s":"")+' de barra amarilla</span>');
 h+='<div class="trs"><b>✨ Poder del árbol</b><div>'+(bl.length?bl.join(""):'<span class="dim">Todavía nada: desbloquea nodos pequeños para ganar estadísticas.</span>')+'</div><div class="dim">Habilidades despertadas: '+(lrn.length?lrn.map(function(k){return skInfo(id,k).ic+' '+skInfo(id,k).n}).join(" · "):"ninguna todavía")+'</div></div>';
 h+='<div class="tre"><span>🎯 Equipadas <b>'+eqs.length+'/'+TREQ+'</b></span>'+[0,1,2,3].map(function(i){var k=eqs[i];return k?'<button class="tqs on" data-a="tqc" data-k="'+k+'" aria-label="Quitar '+skInfo(id,k).n+'" style="border-color:'+skInfo(id,k).col+'"><span>'+skInfo(id,k).ic+'</span><small>'+skInfo(id,k).n+'</small></button>':(lrn.length>eqs.length?'<button class="tqs free" data-a="tpk" aria-label="Elegir una habilidad"><span>＋</span><small>elegir</small></button>':'<button class="tqs" disabled><span>·</span><small>vacío</small></button>')}).join("")+'</div><div class="dim" style="font-size:15px">Toca un hueco libre (＋) para elegir una de tus habilidades desbloqueadas; toca una equipada para quitarla. Las habilidades que desbloqueas se equipan solas si hay hueco.</div>';
 var cut=h.length;h+='<div class="trz"><button class="btn" data-a="tzm" aria-label="Alejar">−</button><input type="range" id="trzr" min="25" max="150" value="'+Math.round(trZ*100)+'" aria-label="Zoom"><button class="btn" data-a="tzp" aria-label="Acercar">+</button><span class="dim" id="trzl">'+Math.round(trZ*100)+' %</span><button class="btn" data-a="tzf">Ver todo</button></div><div class="dim" style="font-size:15px">Arrastra para moverte; pellizca, usa la rueda del ratón o la barra para acercar y alejar. Toca un nodo para ver qué da.</div><div class="trv" id="trv"><div class="trw" id="trw" style="width:'+W*trZ+'px;height:'+W*trZ+'px"><div class="trc" style="width:'+W+'px;height:'+W+'px;transform:scale('+trZ+')"><svg viewBox="0 0 '+W+' '+W+'">'+g.E.map(function(e){var A1=g.N[e[0]],B1=g.N[e[1]],on=(e[0]==="c"||trHas(id,e[0]))&&(e[1]==="c"||trHas(id,e[1]));return '<line class="'+(on?"on":"")+'" x1="'+A1.x+'" y1="'+A1.y+'" x2="'+B1.x+'" y2="'+B1.y+'"/>'}).join("")+'</svg>';
 Object.keys(g.N).forEach(function(k){var N=g.N[k],on=k==="c"||trHas(id,k),can=trCan(id,k),near=!on&&trAvail(id,k)&&!can&&!trNeed(id,k),sk=N.kind==="k",ic=sk?skInfo(id,N.sk).ic:N.ic;
  h+='<button class="tn2 '+N.kind+(sk&&eqs.indexOf(N.sk)>-1?" eqd":"")+(on?" on":can?" can":near?" near":"")+(k===skNode?" sel":"")+'" style="left:'+N.x+'px;top:'+N.y+'px" data-n="'+k+'" aria-label="'+(sk?skInfo(id,N.sk).n:N.t)+'"><span>'+ic+'</span>'+(N.cost>1?'<small>'+N.cost+'</small>':'')+'</button>'});
 h+='</div></div></div>';
 var tail=h;h=""; /* la tarjeta de info sale FLOTANDO sobre la red (2026-12-02; antes: debajo de la red, había que bajar) */
  var N=g.N[skNode]||g.N.c,on=N.id==="c"||trHas(id,N.id),sk=N.kind==="k",hk=sk?skInfo(id,N.sk):null;
 h+='<div class="skc'+(on?" on":"")+'"><div class="skt"><span class="ski"'+(hk?' style="border-color:'+hk.col+'"':"")+'>'+(hk?hk.ic:N.ic)+'</span><b>'+(hk?hk.n:N.t)+'</b></div><div class="dim">'+(hk?hk.d:N.d)+'</div><div class="sko">'+(N.id==="c"?"":N.kind==="z"?"Habilidad · próximamente":sk?"Habilidad · cuesta "+N.cost+" puntos":N.kind==="b"?"Cuesta "+N.cost+" puntos":"")+'</div>';
 if(N.kind==="z")h+='<div class="sko">🔒 Todavía no se puede desbloquear.</div>';
 else if(N.id!=="c"){if(on)h+='<div class="sko">✔ Desbloqueado</div>'+(sk?(eqs.indexOf(N.sk)>-1?'<button class="btn" data-a="tqs" data-k="'+N.sk+'">Quitar de las equipadas</button>':eqs.length<TREQ?'<button class="btn" data-a="tqe" data-k="'+N.sk+'">Equipar ('+eqs.length+'/'+TREQ+')</button>':'<div class="sko">Ya llevas '+TREQ+' equipadas: quita una (toca su hueco de arriba) para equipar esta.</div>'):"");else if(trCan(id,N.id))h+='<button class="btn" data-a="tunl" data-k="'+N.id+'">Desbloquear ('+N.cost+' '+(N.cost>1?"puntos":"punto")+')</button>';else if(trAvail(id,N.id)&&trNeed(id,N.id))h+='<div class="sko">🔒 '+trNeed(id,N.id)+'</div>';else if(trAvail(id,N.id))h+='<div class="sko">Te faltan '+(N.cost-pts)+' punto'+(N.cost-pts>1?"s":"")+'.</div>';else{var pp=trPath(id,N.id);if(!pp||!pp.length)h+='<div class="sko">Bloqueado: no hay camino hasta este nodo.</div>';else if(trNeed(id,N.id))h+='<div class="sko">🔒 '+trNeed(id,N.id)+'</div>';else{var pc=trCost(id,pp);h+='<div class="sko">Está lejos: para llegar hay que desbloquear antes '+(pp.length-1)+' nodo'+(pp.length>2?"s":"")+' del camino. En total '+pc+' punto'+(pc>1?"s":"")+'.</div>'+(pts>=pc?'<button class="btn" data-a="tgo" data-k="'+N.id+'">Desbloquear el camino ('+pc+' puntos)</button>':'<div class="sko">No tienes puntos suficientes (te faltan '+(pc-pts)+').</div>')}}}
 return tail.replace('<div class="trv" id="trv">','<div class="trh"><div class="trv" id="trv">')+(skNode!=="c"?h.replace('<div class="skt">','<button class="tcl" data-a="tclose" aria-label="Cerrar">✕</button><div class="skt">')+'</div>':"")+'</div>'}
/* El apartado de gemas está en gris y bloqueado hasta tener la primera gema (2026-11-30): esquirlas → fusionarlas → tutorial → gema → tutorial de magias. Sin pistas de dónde salen las esquirlas (es un secreto). */
function gemUnl(){return S.gems.length>0||S.tutGem>=1}
function gemBlock(id){
 if(!gemUnl())return '<h3 class="skl">💠 Gemas de magia 🔒</h3><div class="stx glk"><div class="dim">Bloqueado: todavía no has conseguido ninguna gema de magia.</div><div class="gslots gblk"><button class="gslot" disabled><span class="gic">'+ic("gem_empty")+'</span><b>Hueco vacío</b></button><button class="gslot" disabled><span class="gic">'+ic("gem_empty")+'</span><b>Hueco vacío</b></button></div></div>';
 var a=(S.gs[id]||[0,0]).slice(0,2),h='<h3 class="skl">💠 Gemas de magia</h3><div class="stx"><div class="dim">Cada gema da una magia que sale en el menú de combate (✨ Magia) de este personaje. Tiene 2 huecos. Para conseguir gemas, funde '+GEMN+' esquirlas arcanas en la Mochila.</div><div class="gslots gblk">';
 [0,1].forEach(function(i){var g=gemByU(a[i]);h+='<button class="gslot'+(g?" on":"")+'" data-gs="'+i+'">'+(g?'<span class="gic">'+MG[g.m].ic+'</span><b>'+MG[g.m].n+'</b><small>Toca para quitar</small>':'<span class="gic">'+ic("gem_empty")+'</span><b>Hueco vacío</b>')+'</button>'});
 h+='</div><div class="gblk" style="margin-top:8px"><b>Gemas disponibles</b></div>';
 var free=S.gems.filter(function(g){return gemOwner(g.u)===null}),used=S.gems.filter(function(g){var o=gemOwner(g.u);return o!==null&&o!==id});
 h+=free.length?free.map(function(g){return '<div class="gem"><span>'+MG[g.m].ic+' <b>Gema de '+MG[g.m].n+'</b><small class="dim"> '+MG[g.m].d+'</small></span><button class="btn" data-ge="'+g.u+'">Equipar</button></div>'}).join(""):'<div class="dim">No tienes gemas libres.</div>';
 if(used.length)h+='<div class="dim" style="margin-top:4px">'+used.map(function(g){return MG[g.m].ic+' '+MG[g.m].n+' (en '+esc(CH[gemOwner(g.u)][0])+')'}).join(" · ")+'</div>';
 h+='<div class="dim gblk" style="margin-top:6px">🔷 Esquirlas arcanas: <b>'+(S.mats.esquirla||0)+' / '+GEMN+'</b> (se funden en la Mochila)</div></div>';
 return h}
function renderSk(){
 if($("p-sk").hidden)return;
 var ids=skIds();if(!ids.length)return;if(ids.indexOf(skSel)<0){skSel=ids[0];skNode="c"}
 var id=skSel,lv=S.own[id].lv||1,key=id+"|"+lv+"|"+JSON.stringify(S.tr)+"|"+ids.join(",")+"|"+CH[26][0]+"|"+skNode+"|"+JSON.stringify([S.au,S.tq,S.trNew]);if(key===skKey)return;skKey=key;
 var tv=$("trv");if(tv){trSL=tv.scrollLeft;trST=tv.scrollTop}
 var h='<div class="sumrow skhd"><button class="btn" data-a="prev"'+(ids.length<2?" disabled":"")+'>◀</button><div class="skn">'+CH[id][0]+'<small> · Nv '+lv+'</small></div><button class="btn" data-a="next"'+(ids.length<2?" disabled":"")+'>▶</button></div>';
 h+=treeHtml(id);
 h+=autoBlock(id);
 $("skbody").innerHTML=h;
 if(TRG[id]){var t2=$("trv");if(t2){if(trSL===null){t2.scrollLeft=trW/2*trZ-t2.clientWidth/2;t2.scrollTop=trW/2*trZ-t2.clientHeight/2}else{t2.scrollLeft=trSL;t2.scrollTop=trST}}}
}
/* PESTAÑA «MAGIAS» (2026-12-01, pedido del usuario): las gemas de magia tienen su propia pestaña en Personajes (antes eran un apartado al final de Habilidades, difícil de encontrar). Mismo selector ◀ ▶ de personaje; `gemBlock(id)` pinta huecos y gemas. Más adelante: fusionar gemas para subir de nivel, etc. */
function renderMg(){
 if($("p-mg").hidden)return;
 var ids=skIds();if(!ids.length)return;if(ids.indexOf(mgSel)<0)mgSel=ids[0];
 var id=mgSel,key=id+"|"+ids.join(",")+"|"+CH[26][0]+"|"+JSON.stringify([S.gems,S.gs,S.mats.esquirla||0,S.tutGem||0]);if(key===mgKey)return;mgKey=key;
 var h='<div class="sumrow skhd"><button class="btn" data-a="prev"'+(ids.length<2?" disabled":"")+'>◀</button><div class="skn">'+CH[id][0]+'<small> · Nv '+(S.own[id].lv||1)+'</small></div><button class="btn" data-a="next"'+(ids.length<2?" disabled":"")+'>▶</button></div>';
 $("mgbody").innerHTML=h+gemBlock(id)}
function mgClick(e){
 var gb=e.target.closest("button[data-gs]"),ge=e.target.closest("button[data-ge]");if(gb){gemUnequip(mgSel,+gb.dataset.gs);return}if(ge){gemEquip(mgSel,+ge.dataset.ge);return}
 var b=e.target.closest("button[data-a]");if(!b||b.disabled)return;var ids=skIds(),i=ids.indexOf(mgSel);
 if(b.dataset.a==="prev")mgSel=ids[(i+ids.length-1)%ids.length];else if(b.dataset.a==="next")mgSel=ids[(i+1)%ids.length];
 mgKey="";render()}
function skClick(e){
 var au=e.target.closest("button[data-au]");if(au){if(!au.disabled)auClick(au);return}
 var nb=e.target.closest("button[data-n]");if(nb){skNode=nb.dataset.n;skKey="";mgKey="";render();return}
 var b=e.target.closest("button[data-a]");if(!b||b.disabled)return;var a=b.dataset.a,ids=skIds(),i=ids.indexOf(skSel);
 if(a==="prev"){skSel=ids[(i+ids.length-1)%ids.length];skNode="c";trSL=null}
 else if(a==="next"){skSel=ids[(i+1)%ids.length];skNode="c";trSL=null}
 else if(a==="tzm"){trZoomC(trZ/1.25);return}
 else if(a==="tzp"){trZoomC(trZ*1.25);return}
 else if(a==="tzf"){trFit();return}
 else if(a==="tclose"){skNode="c";skKey="";render();return}
 else if(a==="tunl"){trUnlock(skSel,b.dataset.k);return}
 else if(a==="tgo"){trGo(skSel,b.dataset.k);return}
 else if(a==="tqe"){trEquip(skSel,b.dataset.k);return}
 else if(a==="tqs"){trUnequip(skSel,b.dataset.k);return}
 else if(a==="tqc"){skAskDel(skSel,b.dataset.k);return}
 else if(a==="tpk"){skPick(skSel);return}
 else if(a==="trok"){S.trNew=0;dirty=true;save();skKey=""}
 else if(a==="treset"){askConfirm("¿Restablecer el árbol?","Se quitan TODOS los nodos desbloqueados y recuperas todos los puntos para repartirlos otra vez. Es gratis.","Sí, restablecer",function(){trReset(skSel)});return}
 skKey="";mgKey="";render();
}
/* TUTORIAL DE INVOCAR: tras ganar la etapa 1 (o al caer) sin acompañantes y con cristales, ventana que lleva a Invocar; la pestaña brilla hasta la primera invocación (S.tutSum). Solo, el segundo lobo es muy duro y no se llega al nivel 2. */
var sumAsked=false;
function sumPending(){return !S.tutSum&&!S.pulls&&!comps().length&&S.cry>=3}
function sumCheck(){
 if(!sumPending()){if(S.pulls)S.tutSum=1;return}if(sumAsked||S.best<1||document.querySelector(".ovl"))return;sumAsked=true;guide("sum")}
function sumShow(){popup('<h2>🔮 ¡Invoca a tu primer compañero!</h2><p>Tienes <b>'+S.cry+' cristales</b>: justo para una invocación (3 cristales).</p><p>Solo, '+CH[26][0]+' no podrá con los siguientes enemigos. Invoca a un acompañante para que luche a tu lado.</p><p class="dim">Pulsa el botón <b>«Invocar»</b> de esta pantalla.</p>')}
/* TUTORIAL DEL PUNTO DE CONTROL: la primera vez que se supera uno, tras el cartel (que dura poco) sale una ventana explicada; el combate espera (vict) hasta cerrarla. */
function cpTut(cb){
 var o=document.createElement("div");o.className="ovl";
 o.innerHTML='<div class="win long"><h2>🚩 ¡Punto de control!</h2><p>Has llegado a tu primer <b>punto de control</b>. Hay uno en la etapa 5 y otro después de cada jefe (10, 20, 30…).</p><h3>¿Para qué sirve?</h3><ul><li>Si tu equipo cae, <b>no empiezas de cero</b>: vuelves a la etapa <b>'+(cp()+1)+'</b>.</li><li>Mientras avanzas por etapas nuevas no se puede volver atrás ni repetir etapa: solo avanzar. Si pulsas ◀ en ese tramo, el juego te avisa y te lleva al punto de control.</li></ul><h3>Ahora puedes farmear</h3><p>Todo lo que queda <b>detrás del punto de control</b> ya es libre:</p><ul><li>Con <b>◀ ▶</b> o tocando el mapa de arriba viajas a cualquier etapa anterior.</li><li>Con <b>«Repetir etapa»</b> peleas siempre contra los mismos enemigos: así ganas <b>oro, experiencia, materiales</b> y avanzas las misiones sin arriesgar nada.</li><li>Se desbloquea <b>Velocidad x2</b> para que vaya más rápido.</li><li>Si cierras el juego, el modo <b>AFK</b> sigue ganando victorias por ti en esas etapas.</li></ul><p>⛏️ Además, se ha abierto <b>Fabricar → Farmeo</b>: ahora te lo enseño.</p><p class="dim">Consejo: si un enemigo te cuesta mucho, vuelve a una etapa anterior, repítela hasta subir de nivel y regresa más fuerte.</p><p><button class="btn" data-y="1">¡Entendido!</button></p></div>';
 o.addEventListener("click",function(e){var b=e.target.closest("button");if(!b)return;o.remove();if(cb)cb()});
 document.body.appendChild(o);
}
/* ===== DESBLOQUEO PROGRESIVO DE MENÚS (2026-11-29) =====
 Los menús bloqueados se ven en gris con 🔒 (clase `lk` en el .tab original, que syncNav copia a los botones de grupo y subpestañas) y al tocarlos sale `lockMsg`. Estado: `S.unl` = {bag,eqp,sk,pet,farm,craft}. Se abren así: bag = primer botín (`dropItems`), eqp = primera pieza (`qClaim` de Orin; abre Equipo y Estadísticas), sk = protagonista Nv 5, pet = primera mascota, farm = primer punto de control (`win`), craft = llegar al Clan (`S.npc`, Daren). `unlMigrate()` abre lo que una partida vieja ya tenía. LKT[pestaña] = [clave, nombre, pista]. */
var LKT={mkt:["mkt","Mercado","Se abre cuando superes al jefe de la etapa 30. Hasta ahí el juego se juega sin mercado (es como el tutorial); después podrás comprar y vender con otros jugadores."],eq:["bag","Mochila","Se abre cuando consigas tu primer botín: los enemigos sueltan materiales y objetos al derrotarlos."],stats:["eqp","Estadísticas","Se abre cuando consigas tu primera pieza de equipo."],sk:["sk","Habilidades","Se abre cuando el protagonista llegue al nivel 5."],pet:["pet","Mascotas","Se abre cuando desbloquees tu primera mascota."],farm:["farm","Farmeo","Se abre cuando superes tu primer punto de control (etapa 5)."],mg:["mg","Magias","Se abre cuando consigas tu primera gema de magia."],craft:["craft","Taller","Se abre cuando llegues al Clan Musaäshi y conozcas a Daren padre."]};
function ul(k){return !!(S.unl&&S.unl[k])}
function unlMigrate(){
 if(!S.unl||typeof S.unl!=="object")S.unl={};
 if(S.unlM===2)return;S.unlM=2;
 var u=S.unl,mt=0;Object.keys(S.mats).forEach(function(k){mt+=S.mats[k]||0});
 if(mt>0||S.bag.length||S.best>=3){u.bag=1;S.tutBag=2}
 if(S.bag.length||Object.keys(S.eq).length||S.mt||(S.eqq&&S.eqq.length)){u.eqp=1;S.tutEq=S.tutEq||2}
 if(S.own[26]&&(S.own[26].lv||1)>=5)u.sk=1;
 PKEYS.forEach(function(k){if(S.pets[k]&&S.pets[k].n>=PETS[k].s[0]){u.pet=1;S.tutPet=1}});
 if(S.best>=5||S.farm.wood.id!==null||S.farm.ore.id!==null){u.farm=1;S.tutCp=1}
 if(S.npc||S.best>=31)u.craft=1}
function lockMsg(p){
 var l=LKT[p]||LKT.eq;if(document.querySelector(".ovl"))return;
 var o=document.createElement("div");o.className="ovl";
 o.innerHTML='<div class="win"><h2>🔒 '+l[1]+'</h2><p>'+l[2]+'</p><p><button class="btn">Vale</button></p></div>';
 o.addEventListener("click",function(e){if(e.target.closest("button")||e.target===o)o.remove()});document.body.appendChild(o)}
function unlCheck(){
 var u=S.unl;if(!u)return;
 if(S.tutSk===1&&$("p-sk").hidden)guide("sk");if(S.tutGem===1&&$("p-mg").hidden)guide("gem"); /* si se va sin equipar la gema, se vuelve a iluminar el camino */
 if(!u.sk&&S.own[26]&&(S.own[26].lv||1)>=5){u.sk=1;dirty=true}
 if(!u.mg&&gemUnl()){u.mg=1;dirty=true}
 if(!S.tutAcero&&(S.mats.acero_clan||0)>0){S.tutAcero=1;dirty=true;guide("acero")} /* primer Acero del Clan (también si cae en AFK): ilumina la Mochila y explica la fundición */
 if(!S.tutEsq&&S.npc&&(S.mats.esquirla||0)>0){dirty=true;if(S.gems.length||S.tutGem)S.tutEsq=2;else{S.tutEsq=1;DLN=0;guide("esq")}} /* primera esquirla (con Daren ya conocido; si cae antes, en cuanto llegues al Clan): ilumina NPCs → Hablar → Charlar para oír su mensaje de las esquirlas (2026-12-04) */
 if(!u.craft&&S.npc){u.craft=1;dirty=true}
 if(!u.mkt&&S.best>=30){u.mkt=1;dirty=true} /* MERCADO (2026-12-04, decisión del usuario): se abre al superar al jefe de la etapa 30 (S.best = etapa más alta superada) */
 if(u.mkt&&!S.tutMkt&&(S.npc||S.best>=31)&&!gcur()&&!document.querySelector(".ovl")){S.tutMkt=1;dirty=true;guide("mkt")} /* tutorial del Mercado: cuando ya no quedan otras guías en cola */
 if(!u.eqp&&(S.bag.length||Object.keys(S.eq).length)){u.eqp=1;dirty=true}
 if(!u.pet)PKEYS.forEach(function(k){if(S.pets[k]&&S.pets[k].n>=PETS[k].s[0]){u.pet=1;dirty=true;if(!S.tutPet){S.tutPet=1;guide("pet")}}});
 Object.keys(LKT).forEach(function(p){var t=tabEl(p);if(t)t.classList.toggle("lk",!ul(LKT[p][0]))});
 bagCheck()}
function popup(html,go){ /* ventana de aviso con botón «Entendido» y, si hay `go`, otro que lleva a esa pestaña */
 var o=document.createElement("div");o.className="ovl";o.innerHTML='<div class="win long">'+html+'<p style="text-align:center">'+(go?'<button class="btn" data-y="1">Ir allí</button> ':'')+'<button class="btn" data-y="0">Entendido</button></p></div>';
 o.addEventListener("click",function(e){var b=e.target.closest("button");if(!b)return;o.remove();if(b.dataset.y==="1"&&go)goPanel(go)});document.body.appendChild(o)}
/* ===== TUTORIALES GUIADOS (2026-11-29, idea del usuario) =====
 En vez de abrir la ventana del tutorial de golpe, se ILUMINA el menú donde se explica y sale «👆 Toca aquí»: el tutorial aparece al entrar. `guide(clave)` pone la guía en la cola `S.gq` (se guarda); la primera de la cola es la activa: `syncNav` marca con `gd` el botón del grupo (y de la subpestaña) que lleva a su pestaña y `tapHint` coloca el cartel flotante; al entrar en esa pestaña (`gdone`, en el clic de #tabs) se muestra el tutorial (GD[clave][1]) y la guía se retira. Para añadir una: entrada en GD + función `xShow` + llamar a `guide("x")` donde antes salía la ventana. */
var GD={inc:["inc",function(){incShow()}],bag:["eq",function(){bagShow()}],eqp:["eq",function(){eqShow()}],sk:["sk",function(){if(!S.tutSk){S.tutSk=1;dirty=true;skShow()}}],skc:["battle",function(){}],pet:["pet",function(){petShow()}],farm:["farm",function(){farmShow()}],sum:["sum",function(){sumShow()}],orin:["npc",function(){orinShow()}],daren:["npc",function(){darenShow()}],gem:["mg",function(){if(!gemSeen)gemShow()}],acero:["eq",function(){aceroShow()}],mkt:["mkt",function(){mktShow()}],esq:["npc",function(){esqShow()}],map:["map",function(){}]}; /* map = guía de la barra de etapas (no es una pestaña): se completa al viajar tocando una etapa */
function guide(k){if(!GD[k])return;if(!Array.isArray(S.gq))S.gq=[];if(S.gq.indexOf(k)<0){S.gq.push(k);dirty=true}}
function gcur(){if(!Array.isArray(S.gq))return null;while(S.gq.length&&!GD[S.gq[0]])S.gq.shift();return S.gq.length?GD[S.gq[0]]:null}
function gdone(p){var g=gcur();if(g&&g[0]===p){S.gq.shift();if(p==="map"&&!S.tutLp)S.tutLp=1;dirty=true;ST0(g[1],300)}} /* al viajar tocando el mapa (fin de la guía `map`) se arma el tutorial forzado del bucle (`S.tutLp` 1) */
function tapHint(){
 if(lpOn())return; /* el cartel lo gestiona `lpStep` (2026-12-04) */
 var h=$("taphint"),gm=gcur(),mp=!!gm&&gm[0]==="map"&&!$("p-battle").hidden;$("map").classList.toggle("gdm",mp);
 if(mp&&!document.querySelector(".ovl")){
  if(!h){h=document.createElement("div");h.id="taphint";h.className="taphint";document.body.appendChild(h)}
  var rm=$("map").getBoundingClientRect();h.hidden=false;h.className="taphint wide";h.textContent="👆 ¡Esta barra se puede desplazar! Deslízala con el dedo (o arrastrando) y toca la etapa 1 para viajar a ella.";h.style.left=(rm.left+rm.width/2)+"px";h.style.top=(rm.bottom+6)+"px";return}
 if(h)h.className="taphint";
 /* primera gema sin equipar y ya en Magias (sin guía de menú pendiente): se señala el botón «Equipar» */
 var ge=S.tutGem===1&&!$("p-mg").hidden&&(S.gq||[]).indexOf("gem")<0?document.querySelector("#mgbody button[data-ge]"):null;
 if(ge){
  if(document.querySelector(".ovl")){if(h)h.hidden=true;return}
  ge.classList.add("gd");if(!gemScr){gemScr=true;ge.scrollIntoView({block:"center",behavior:"smooth"})}
  if(!h){h=document.createElement("div");h.id="taphint";h.className="taphint";document.body.appendChild(h)}
  var rg=ge.getBoundingClientRect(),up=rg.top>40,off=rg.bottom<0||rg.top>window.innerHeight;
  h.hidden=off;h.textContent=up?"👇 Equípala aquí":"👆 Equípala aquí";h.style.left=Math.min(rg.left+rg.width/2,window.innerWidth-90)+"px";h.style.top=(up?rg.top-34:rg.bottom+6)+"px";return}
 /* primera esquirla: dentro de NPCs se señala «Hablar» y después «Charlar» (sin guía de menú pendiente) */
 var eb=S.tutEsq===1&&!$("p-npc").hidden&&(S.gq||[]).indexOf("esq")<0?(npcOpen<0?document.querySelector("#npcl button[data-hab]"):document.querySelector('#npcmenu button[data-n="talk"]')):null;
 if(eb){
  if(document.querySelector(".ovl")){if(h)h.hidden=true;return}
  eb.classList.add("gd");
  if(!h){h=document.createElement("div");h.id="taphint";h.className="taphint";document.body.appendChild(h)}
  var re=eb.getBoundingClientRect(),ue=re.top>40,oe=re.bottom<0||re.top>window.innerHeight;
  h.hidden=oe;h.textContent=ue?"👇 Pulsa aquí":"👆 Pulsa aquí";h.style.left=Math.min(re.left+re.width/2,window.innerWidth-90)+"px";h.style.top=(ue?re.top-34:re.bottom+6)+"px";return}
 /* primera incursión sin hacer y ya en Incursiones (sin guía de menú pendiente): se señala el botón «Normal» */
 var ib=S.tutIncB===1&&!$("p-inc").hidden&&(S.gq||[]).indexOf("inc")<0?document.querySelector('#p-inc button[data-inc][data-d="0"]:not([disabled])'):null;
 if(ib){
  if(document.querySelector(".ovl")){if(h)h.hidden=true;return}
  if(!h){h=document.createElement("div");h.id="taphint";h.className="taphint";document.body.appendChild(h)}
  var ri=ib.getBoundingClientRect(),upi=ri.top>40,offi=ri.bottom<0||ri.top>window.innerHeight;
  h.hidden=offi;h.textContent=upi?"👇 Empieza aquí":"👆 Empieza aquí";h.style.left=Math.min(ri.left+ri.width/2,window.innerWidth-90)+"px";h.style.top=(upi?ri.top-34:ri.bottom+6)+"px";return}
 /* primera habilidad de Kuro (tutorial guiado, 2026-12-04): dentro de Habilidades se señala el nodo «Tajo sangrante» y luego el botón de desbloquear el camino */
 var tk=S.tutSk===1&&!$("p-sk").hidden&&(S.gq||[]).indexOf("sk")<0&&skSel===26&&TRG[26]?bleedNode():null;
 if(tk){
  if(document.querySelector(".ovl")){if(h)h.hidden=true;return}
  var sel=skNode===tk,tb=sel?document.querySelector('.skc button[data-a="tgo"],.skc button[data-a="tunl"]'):document.querySelector('#trv button[data-n="'+tk+'"]');
  if(tb){tb.classList.add("gd");if(trScrG!==tk+sel){trScrG=tk+sel;tb.scrollIntoView({block:sel?"nearest":"center",inline:"center"})}
   if(!h){h=document.createElement("div");h.id="taphint";h.className="taphint";document.body.appendChild(h)}
   var rk=tb.getBoundingClientRect(),uk=rk.top>40,ok2=rk.bottom<0||rk.top>window.innerHeight||rk.right<0||rk.left>window.innerWidth;
   h.hidden=ok2;h.textContent=sel?(uk?"👇 Desbloquéala aquí":"👆 Desbloquéala aquí"):(uk?"👇 Toca «Tajo sangrante»":"👆 Toca «Tajo sangrante»");h.style.left=Math.max(70,Math.min(rk.left+rk.width/2,window.innerWidth-90))+"px";h.style.top=(uk?rk.top-34:rk.bottom+6)+"px";return}
  if(h)h.hidden=true;return}
 var b=document.querySelector("#subtabs .gd")||document.querySelector("#gtabs .gd");
 if(!b||document.querySelector(".ovl")){if(h)h.hidden=true;return}
 if(!h){h=document.createElement("div");h.id="taphint";h.className="taphint";document.body.appendChild(h)}
 var r=b.getBoundingClientRect(),below=r.bottom+46<window.innerHeight; /* por debajo del botón con el dedo hacia arriba (👆); si abajo no cabe (barra del móvil), por encima con el dedo hacia abajo (👇) */
 h.hidden=false;h.textContent=below?"👆 Toca aquí":"👇 Toca aquí";h.style.left=(r.left+r.width/2)+"px";h.style.top=(below?r.bottom+6:Math.max(4,r.top-36))+"px"}
function farmShow(){popup('<h2>⛏️ ¡Farmeo!</h2><p>Aquí el protagonista puede <b>talar madera</b> o <b>picar mineral</b>:</p><ul><li>Toca el dibujo (el árbol o la mina) para poner al protagonista a trabajar. Para quitarlo, tócalo a él y confirma con ✔.</li><li>Mientras trabaja <b>no lucha</b>: pelean solo tus acompañantes. Por eso no lo pongas si estás solo.</li><li>Sigue trabajando <b>aunque cierres el juego</b>, hasta llenar el almacén. Luego entras y tocas el <b>cajón</b> de la esquina para recoger lo que se ha guardado.</li><li>Con la práctica sube de nivel y va más rápido.</li></ul><p class="dim">Madera y mineral sirven para fabricar y se pueden vender a los comerciantes. Más adelante conocerás a alguien que te enseñará a fabricar equipo.</p>')}
function skShow(){popup('<h2>🌟 ¡Árbol de habilidades!</h2><p>'+CH[26][0]+' ha llegado al nivel 5 y ya tiene <b>puntos</b> para gastar en su árbol (<b>2 puntos por nivel</b>).</p><ul><li><b>Nodos pequeños</b> (1 punto): dan una mejora fija pequeña, como +ataque, +defensa, +vida o +crítico. Cada rama tiene su estilo.</li><li><b>Habilidades</b> (6 puntos): '+ic('bleed')+' Tajo sangrante, '+ic('venom')+' Estocada venenosa y '+ic('shadow')+' Sombras, repartidas por ramas distintas. Hay más en gris que llegarán en el futuro.</li><li><b>Segmentos de barra amarilla</b> (10 puntos): están muy lejos, en el borde.</li></ul><p>Puedes <b>desbloquear todas las habilidades</b> que quieras, pero solo llevar <b>'+TREQ+' equipadas</b> a la vez. Solo puedes desbloquear un nodo si está <b>pegado a otro que ya tengas</b>, y algunos caminos están cortados: hay que rodear. Arrastra el mapa con el dedo. Si te arrepientes, puedes restablecerlo gratis.</p><p class="dim">Las habilidades equipadas se usan desde el menú de combate (toca la carta del personaje → ✦ Habilidades).</p><p><b>Ahora te guío para desbloquear la primera: Tajo sangrante.</b></p>')}
function orinShow(){popup('<h2>🧙 NPCs</h2><p>Esta pestaña reúne a los <b>personajes que vas conociendo</b> por el mundo. De cada uno verás su ficha: <b>dónde encontrarlo</b>, qué te ofrece y tus misiones con él.</p><p>Ya has conocido al primero, <b>Orin, el Errante</b>. Pulsa «Ver info» en su ficha:</p><ul><li>Verás en qué etapas de la Selva puede aparecer y tu progreso en sus misiones.</li><li>A los NPC escondidos como él <b>no se les habla desde aquí</b>: hay que encontrarlos <b>en combate</b>. Asoman por un lateral («Tss…»): tócalos.</li></ul><p class="dim">A medida que descubras a más NPC, sus fichas irán apareciendo en esta pestaña.</p>')}
function darenShow(){popup('<div class="npcface" style="margin:0 auto 8px">'+npcImg()+'</div><h2>🏘️ ¡Has llegado al Clan Musaäshi!</h2><p>Aquí vive <b>Daren padre</b>. Pulsa «Hablar» para visitarlo:</p><ul><li><b>🛍️ Tienda:</b> vende pociones y otros objetos de uso para el combate.</li><li><b>📜 Misión:</b> te enseña a <b>fabricar equipo</b>. Con ella se abre el <b>Taller</b> (Fabricar → Taller).</li><li><b>💬 Charlar:</b> a veces suelta pistas útiles.</li></ul>')}
function esqShow(){popup('<div class="npcface" style="margin:0 auto 8px">'+npcImg()+'</div><h2>🔷 ¡Tu primera esquirla!</h2><p>Picando mineral has sacado una <b>esquirla arcana</b>. <b>Daren padre</b> sabe qué hacer con ellas.</p><p>Pulsa <b>«Hablar»</b> y luego <b>💬 Charlar</b> para oír lo que te cuenta.</p>')}
function bagShow(){popup('<h2>🎒 ¡Tu primer botín!</h2><p>Los enemigos sueltan <b>materiales</b> y <b>objetos</b> al azar. Todo va a tu <b>Mochila</b>, que ya está abierta.</p><ul><li><b>🧱 Materiales:</b> colmillos, pieles, escamas… Servirán para fabricar equipo más adelante. Si te sobran, se venden a los comerciantes (Daren, Orin).</li><li><b>🧪 Objetos:</b> pociones y antídotos. Se usan en combate: toca la carta de un personaje → «Objeto».</li><li><b>💠 Gemas:</b> aparecerán más adelante.</li></ul><p class="dim">El apartado <b>⚔️ Equipo</b> y el muñeco siguen en gris 🔒: se abren cuando consigas tu primera pieza de equipo.</p>')}
var bagAsked=false;
function bagCheck(){}
function petShow(){popup('<h2>🐾 ¡Primera mascota!</h2><p>Has derrotado tantas veces a este enemigo que se ha unido a ti como <b>mascota</b>.</p><ul><li>Abre <b>Personajes → Mascotas</b> y equípala: solo la mascota equipada gana experiencia y da su pasiva.</li><li>Todas las mascotas desbloqueadas suman sus pequeñas bonificaciones de ataque y vida, aunque no estén equipadas.</li><li>Toca su <b>dibujo</b> para equiparla y el botón <b>ℹ️</b> para ver su ficha (botín, estadísticas, nivel…).</li></ul>')}
/* TUTORIAL DE EQUIPAR: al recibir la primera pieza de Orin (S.tutEq=1) sale una ventana que lleva a la Mochila; la pestaña brilla hasta equipar algo (S.tutEq=2). */
var eqAsked=false;
function eqCheck(){}
function eqShow(){popup('<h2>🛡️ ¡Tu primera pieza de equipo!</h2><p>Orin te ha dado una pieza. Para que '+CH[26][0]+' la use hay que <b>equiparla</b>:</p><p>1. Toca la pieza en el apartado «⚔️ Equipo».<br>2. Pulsa <b>«Equipar»</b>.</p><p>👥 Cuando tengas más compañeros, arriba del todo en la Mochila aparecerán botones con sus nombres: tócalos para <b>equiparles a ellos</b> también.</p><p class="dim">Verás que sube su ataque o su vida. Si te cambias de idea, tócala en el muñeco y pulsa «Quitar».</p>')}
function skCheck(){
 if(skAsked||!skPending())return;skAsked=true;guide("sk")
}
function openCmd(id){cmdFor=id;cmdStep=0;cmdIt=null;renderCmd();spdUpd()}
function closeCmd(){cmdFor=null;renderCmd();spdUpd()}
function slowFx(on){
 var aw=$("aw"),ar=$("arena");aw.classList.toggle("slowmo",on);
 document.getAnimations().forEach(function(a){
  var ef=a.effect,tg=ef&&ef.target,t=ef&&ef.getComputedTiming&&ef.getComputedTiming();
  if(tg&&t&&t.iterations===Infinity&&ar.contains(tg)&&a.updatePlaybackRate)a.updatePlaybackRate(on?.12:1);
 });
}
var slowOn=false;
/* Franja con la vida y la barra amarilla de los aliados, arriba del menú (las cartas quedan ocultas debajo) */
function cmdStrip(pick){return '<div class="cst">'+team().map(function(i){var ok=cmdIt==="phoenix"?!alive(i):alive(i),tg=pick?'button':'div';return '<'+tg+' class="cs1'+(pick?' pk':'')+'"'+(pick?' data-a="tg" data-t="'+i+'"'+(ok?'':' disabled'):'')+' data-id="'+i+'"><b>'+esc(CH[i][0].split(" ")[0])+' <span class="cst2"></span></b><div class="chb"><i></i></div><span class="cpt"></span><div class="ycb"><i></i></div></'+tg+'>'}).join("")+'</div>'}
function updStrip(){
 [].forEach.call(document.querySelectorAll("#cmd .cs1"),function(e){var id=+e.dataset.id,m=mhp(id),hp=Math.max(0,AH[id]||0);
  e.classList.toggle("ko",hp<=0);e.classList.toggle("me",id===cmdFor);
  e.querySelector(".chb i").style.width=(hp/m*100)+"%";e.querySelector(".ycb i").style.width=Math.min(100,(YB[id]||0)/ybMax(id)*100)+"%";e.querySelector(".ycb").style.setProperty("--n",Math.round(ybMax(id)*2));
  e.querySelector(".cpt").textContent=hp<=0?"Caído":fmt(hp)+" / "+fmt(m);e.querySelector(".cst2").textContent=PSN[id]?"☠":""})
}
/* Efecto de botón al pulsar una carta */
function pressFx(c){A2(c,[{transform:"scale(1)",filter:"brightness(1)"},{transform:"scale(.92)",filter:"brightness(.75)",offset:.45},{transform:"scale(1)",filter:"brightness(1)"}],150);buzz(8)}
function ST0(f,ms){return setTimeout(f,ms)}
function A2(el,k,ms){try{el.animate(k,{duration:ms,easing:"ease-out"})}catch(e){}}
function segTag(n){var s="";for(var i=0;i<n;i++)s+='<i class="on"></i>';return '<span class="seg" title="Gasta '+n+(n>1?" segmentos":" segmento")+' de la barra amarilla">'+s+'</span>'} /* n pips (1-4): cada habilidad/magia/objeto muestra SU coste; los botones de grupo (Habilidades, Magia) no llevan etiqueta porque dentro hay costes distintos */
function renderCmd(){renderCmd0();if(HTUT)healStep()}
function renderCmd0(){
 var c=$("cmd"),want=cmdFor!==null;
 if(want!==slowOn){slowOn=want;slowFx(want)}
 c.parentNode.classList.toggle("cm",want);
 if(cmdFor===null){c.hidden=true;c.innerHTML="";return}
 c.hidden=false;var id=cmdFor,sk=skl(id),h='<div class="ct">'+CH[id][0]+((YB[id]||0)>=1?' · barra amarilla cargada':' · se usará al cargar la barra')+'</div>'+(cmdStep===2?'':cmdStrip(false));
 if(cmdStep===0){
  h+='<button class="btn" data-a="skills">'+ic('skills')+' Habilidades<small>'+(sk?eqSk(id).map(function(k){return skInfo(id,k).n}).join(" · "):"Todavía ninguna")+'</small></button><button class="btn" data-a="items">'+segTag(1)+ic('bag')+' Objeto<small>Gasta 1 segmento</small></button><button class="btn" data-a="magic"'+(magics(id).length?"":" disabled")+'>'+ic('magic')+' Magia'+(magics(id).length?'':'<small>Sin gemas equipadas (Magias)</small>')+'</button>'+(ul("sk")&&sk?'<button class="btn" data-a="aucfg">'+ic('auto')+' Automático: '+(auCfg(id).m==="mine"?"Mis prioridades":"Inteligente")+' ⚙️</button>':"")+'<button class="btn" data-a="x">Cancelar</button>';
 }else if(cmdStep===4){ /* submenú de habilidades (2026-12-01): siempre dos huecos; lo que falta sale con candado */
  var lk=function(n,s){return '<button class="btn" disabled>🔒 '+n+'<small>'+s+'</small></button>'};
  if(id===26)h+=sk?kuroSk().map(function(k){var q2=HSK[k];return '<button class="btn" data-a="skill" data-s="'+k+'">'+segTag(skCost(id,k)*2)+"✦ "+q2.n+"<small>"+q2.d+"</small></button>"}).join(""):(S.own[26].lv||1)<5?lk("Habilidad · Nivel 5","Podrás desbloquearla en Personajes → Habilidades."):kuroLearned().length?lk("Equipa una habilidad","Elige hasta "+TREQ+" en Personajes → Habilidades."):lk("Desbloquea una habilidad","Gasta tus puntos en Personajes → Habilidades.");
  else h+=sk?eqSk(id).map(function(k){var q2=skInfo(id,k),bad=id===25&&k==="rev"&&(REVU||ybMax(id)<1.5);return '<button class="btn" data-a="skill" data-s="'+k+'"'+(bad?" disabled":"")+'>'+segTag(skCost(id,k)*2)+q2.ic+" "+q2.n+"<small>"+q2.d+(bad?(REVU?" Ya la has usado en este combate.":" Necesitas una barra de 3 segmentos: desbloquea un nodo de barra amarilla en el árbol."):"")+"</small></button>"}).join(""):lk(trLearned(id).length?"Equipa una habilidad":"Desbloquea una habilidad","Elige hasta "+TREQ+" en Personajes → Habilidades.");
  h+='<button class="btn" data-a="back">« Volver</button>';
 }else if(cmdStep===3){
  h+='<div class="cg">'+magics(id).map(function(m){return '<button class="btn" data-a="mg" data-m="'+m+'">'+segTag(MG[m].r?2:1)+MG[m].ic+' '+MG[m].n+(MG[m].r?' <span class="rar">· Rara</span>':'')+'<small>'+MG[m].d+'</small></button>'}).join("")+'</div><button class="btn" data-a="back">« Volver</button>';
 }else if(cmdStep===1){
  h+='<div class="cg">';Object.keys(ITEMS).forEach(function(k){var n=S.items[k]||0;h+='<button class="btn" data-a="it" data-k="'+k+'"'+(n?"":" disabled")+'>'+segTag(1)+(ITEMS[k].i||"")+' '+ITEMS[k].n+' ×'+n+'<small>'+ITEMS[k].d+'</small></button>'});
  h+='</div><button class="btn" data-a="back">« Volver</button>';
 }else{
  h+='<div class="pkt">'+(cmdIt==="cura"?MG.cura.n:ITEMS[cmdIt].n)+': escoge un aliado</div>'+cmdStrip(true);
  h+='<button class="btn" data-a="back">« Volver</button>';
 }
 c.innerHTML=h;updStrip();
}
function compPick(rep){
 var ids=Object.keys(S.own).map(Number).filter(function(i){return i!==26&&S.team.indexOf(i)<0}),o=document.createElement("div");o.className="ovl";
 var h='<div class="win"><h2>'+(rep?'Cambiar a '+esc(CH[rep][0])+' por…':'Elige un acompañante')+'</h2>';
 if(!ids.length)h+='<p class="dim">No tienes más acompañantes. Consigue nuevos en <b>Obtener → Invocar</b>.</p><p><button class="btn" data-g="1">Ir a Invocar</button> <button class="btn" data-x="1">Cerrar</button></p>';
 else{ids.forEach(function(i){var s=st(i),fj=farmOf(i);h+='<button class="btn pkc" data-id="'+i+'"'+(fj?" disabled":"")+'><b>'+esc(CH[i][0])+'</b> · '+RN[CH[i][2]]+' · Nv '+(S.own[i].lv||1)+' · '+CH[i][3]+'<small>ATQ '+fmt(s.atk)+' · PV '+fmt(s.hp)+(fj?" · está farmeando":"")+'</small></button>'});h+='<p><button class="btn" data-x="1">Cancelar</button></p>'}
 o.innerHTML=h+'</div>';
 o.addEventListener("click",function(e){var b=e.target.closest("button");if(!b){if(e.target===o)o.remove();return}
  if(b.dataset.x)o.remove();else if(b.dataset.g){o.remove();goPanel("sum")}
  else if(b.dataset.id&&rep&&S.team.indexOf(rep)>-1){var k=S.team.indexOf(rep);delete CQ[rep];S.team[k]=+b.dataset.id;o.remove();dirty=true;partyKey="";arenaKey="";save();log(CH[rep][0]+" sale del equipo y entra "+CH[+b.dataset.id][0]+".");fitTeam();render()}
  else if(b.dataset.id&&!rep&&comps().length<2){S.team.push(+b.dataset.id);o.remove();dirty=true;fitTeam();render()}});
 document.body.appendChild(o);
}
/* TRAER AL PROTAGONISTA DEL FARMEO (2026-12-01, pedido del usuario): tocar su carta «Farmeando» en Batalla pregunta «¿Traer a X?» y, si se acepta, deja de farmear (`farmUnassign`) y vuelve al equipo de combate. */
function farmBring(){
 var j=farmOf(26);if(!j||document.querySelector(".ovl"))return;
 var o=document.createElement("div");o.className="ovl";
 o.innerHTML='<div class="win"><h2>'+JOBS[j].tool+' ¿Traer a '+esc(CH[26][0])+'?</h2><p>'+esc(CH[26][0])+' deja de '+JOBS[j].n.toLowerCase()+' y vuelve al combate. Lo que haya guardado en el almacén no se pierde.</p><div class="sumrow" style="justify-content:center"><button class="btn" data-y="1">Sí</button><button class="btn" data-y="0">No</button></div></div>';
 o.addEventListener("click",function(e){var b=e.target.closest("button");if(!b&&e.target!==o)return;o.remove();if(b&&b.dataset.y==="1"&&farmOf(26))farmUnassign(farmOf(26))});
 document.body.appendChild(o)}
function partyClick(e){
 if(Date.now()<dragEnd)return;var sw=e.target.closest(".swp");if(sw){compPick(+sw.dataset.sw);return}if(e.target.closest(".pc.empty")){compPick();return}if(e.target.closest(".pc.away")){farmBring();return}var c=e.target.closest(".pc[data-id]");if(!c)return;var id=+c.dataset.id;
 if(CQ[id]){delete CQ[id];log("Acción de "+CH[id][0]+" cancelada.");render();return}
 if(!alive(id))return;
 if(c._pr)return;c._pr=1;pressFx(c);ST0(function(){c._pr=0;if(cmdFor===null&&alive(id)&&!CQ[id])openCmd(id);render()},120);
}
function cmdClick(e){
 var b=e.target.closest("button");if(!b||b.disabled)return;var a=b.dataset.a;
 if(a==="x")closeCmd();
 else if(a==="skill"){CQ[cmdFor]={t:"skill",s:b.dataset.s||""};log(CH[cmdFor][0]+" usará "+skName(cmdFor,b.dataset.s)+((YB[cmdFor]||0)>=skCost(cmdFor,b.dataset.s)?" en su turno.":" en cuanto cargue la barra amarilla."));closeCmd()}
 else if(a==="items"){cmdStep=1;renderCmd()}
 else if(a==="aucfg"){var cid=cmdFor;closeCmd();skSel=cid;skNode="c";skKey="";mgKey="";goPanel("sk")}
 else if(a==="skills"){cmdStep=4;renderCmd()}
 else if(a==="magic"){cmdStep=3;renderCmd()}
 else if(a==="mg"&&b.dataset.m==="cura"){cmdIt="cura";cmdStep=2;renderCmd()}
 else if(a==="mg"){CQ[cmdFor]={t:"magic",m:b.dataset.m};log(CH[cmdFor][0]+" lanzará "+MG[b.dataset.m].n+((YB[cmdFor]||0)>=mgBar(b.dataset.m)?" en su turno.":" en cuanto cargue la barra amarilla."));closeCmd()}
 else if(a==="it"){cmdIt=b.dataset.k;cmdStep=2;renderCmd()}
 else if(a==="back"){cmdStep=cmdStep===2?(cmdIt==="cura"?3:1):0;renderCmd()}
 else if(a==="tg"&&cmdIt==="cura"){CQ[cmdFor]={t:"magic",m:"cura",tg:+b.dataset.t};log(CH[cmdFor][0]+" lanzará Cura en "+CH[+b.dataset.t][0]+((YB[cmdFor]||0)>=mgBar("cura")?" en su turno.":" en cuanto cargue la barra amarilla."));closeCmd()}
 else if(a==="tg"){CQ[cmdFor]={t:"item",i:cmdIt,tg:+b.dataset.t};log(CH[cmdFor][0]+" usará "+ITEMS[cmdIt].n+" en "+CH[+b.dataset.t][0]+((YB[cmdFor]||0)>=IBAR?" en su turno.":" en cuanto tenga 1 segmento de barra amarilla."));closeCmd()}
 render();
}

var FN_N=["Limo","Murciélago","Lobo","Llamarada","Fantasma","Lobo","Jabalí","Serpiente","Araña","Oso"],FN_B=["Dragón","Gólem","Kraken","Lobo alfa","Bestia invocada","Jabalí alfa","Murciélago alfa"];
var SELVA=[5,6,1,7,8,9];
function foeOf(n){var v=VAL_ON&&n%15===5,b=bossAt(n)&&!v,z=zoneIx(n),k,cyc=0;
 if(z===0)k=b?(n>=30?4:n>=20?5:3):SELVA[Math.floor((n-1)/5)%SELVA.length];
 else{var m=n-zoneStart(z);k=b?(n===35?6:(n/10-1)%3):Math.floor(m/5)%5;cyc=(b||v)?0:Math.floor(m/25)}
 return{v:v,b:b,k:k,cyc:cyc,n:n,lv:Math.min(FLVMAX,lvOfStage(n)+(v?3:b?BLVZ[Math.min(z,BLVZ.length-1)]:0)),name:v?"Valerius":b?FN_B[k]:FN_N[k]}}
var mapKey="",mapCells=[],mapUser=0,mapDrag=null;
function mapIc(i,f){return f.v?'<img src="'+VIMG.idle+'" alt="" style="height:46px">':enSp(f.k,f.b)?'<img src="'+enSp(f.k,f.b).i[0]+'" alt="" class="'+(f.b?"big":"")+'" style="width:'+(f.b?66:44)+'px;height:'+(f.b?48:32)+'px;object-fit:contain">':enemyImg(f.k,f.b).replace("<img",'<img style="height:'+(f.b?40:32)+'px;filter:hue-rotate('+f.cyc*55+'deg)"')}
function buildMap(){
 var m=$("map"),W=m.clientWidth||360,end=Math.max(60,Math.ceil((S.stage+25)/10)*10),key=W+"|"+end;
 if(key!==mapKey){
  var h="",z,a,e,i,f,cw=Math.floor(W/7);mapKey=key;m.style.setProperty("--cw",cw+"px");
  for(z=0;z<ZN.length;z++){
   a=zoneStart(z);e=ZN[z].len?a+ZN[z].len-1:end;if(a>end)break;e=Math.min(e,end);
   h+='<div class="mz" style="--zc:'+ZN[z].c+'"><div class="mzn"><span>'+ZN[z].n+'</span><small>etapas '+a+(ZN[z].len?'–'+(a+ZN[z].len-1):'+')+'</small></div><div class="mzr">';
   for(i=a;i<=e;i++){f=foeOf(i);h+='<div class="mn'+(f.b?" boss":"")+(f.v?" vboss":"")+(i===a?" zst":"")+(cpAt(i)?" cpt":"")+'" data-n="'+i+'">'+(cpAt(i)?'<span class="mflag">🚩</span>':"")+'<div class="mnum">'+i+'</div><div class="mic">'+mapIc(i,f)+'</div><div class="mnm">'+f.name+'</div></div>'}
   h+='</div></div>';
  }
  m.innerHTML=h;mapCells=[].slice.call(m.querySelectorAll(".mn"));mapCur=0;
 }
 var cur=null,ch=false;m.classList.toggle("rsel",!!RSEL);
 mapCells.forEach(function(c){
 var n=+c.dataset.n,u=n===S.stage,ok=n<=S.best,p=ok&&(n<S.stage||(u&&!!vict));
  c.classList.toggle("new",n===S.best+1);c.classList.toggle("lock",n>S.best+1); /* mapa: ✔ = superada · NUEVA = la primera sin superar (habilidades a mano) · 🔒 = aún no alcanzada */
  c.classList.toggle("past",p);var q=c.querySelector(".mnum"),tx=(ok?"✔ ":"")+n;if(q.textContent!==tx)q.textContent=tx;
  c.classList.toggle("cur",u);if(u)cur=c;c.classList.toggle("gdc",n===1&&!!gcur()&&gcur()[0]==="map");
  c.classList.toggle("go",(n<=cp()||(!RSEL&&canGo(n)))&&(!u||!!RSEL));c.classList.toggle("rt",!RSEL&&rtOn()&&S.route.indexOf(n)>=0);c.classList.toggle("rs",!!RSEL&&RSEL.indexOf(n)>=0);
  if(c.classList.contains("cpt"))c.classList.toggle("cpg",n<=S.best);
 });
 if(cur&&mapCur!==S.stage){var first=!mapCur;mapCur=S.stage;
  if(first||Date.now()-mapUser>5000){var x=cur.offsetLeft+cur.offsetWidth/2-m.clientWidth/2;if(first)m.scrollLeft=x;else m.scrollTo({left:x,behavior:"smooth"})}}
}
var mapCur=0;
(function(){var m=$("map");
 function u(){mapUser=Date.now()}
 m.addEventListener("touchstart",u,{passive:true});m.addEventListener("wheel",u,{passive:true});
 m.addEventListener("pointerdown",function(e){u();if(e.pointerType!=="mouse")return;mapDrag={x:e.clientX,s:m.scrollLeft};m.classList.add("drag");m.setPointerCapture(e.pointerId)});
 m.addEventListener("pointermove",function(e){if(!mapDrag)return;u();m.scrollLeft=mapDrag.s-(e.clientX-mapDrag.x)});
 var moved=0;m.addEventListener("pointerdown",function(e){moved=0;m._x=e.clientX;m._y=e.clientY});
 m.addEventListener("pointermove",function(e){if(Math.abs(e.clientX-m._x)+Math.abs(e.clientY-m._y)>8)moved=1});
 m.addEventListener("click",function(e){if(moved)return;var el=document.elementFromPoint(e.clientX,e.clientY),c=el&&el.closest&&el.closest(".mn");if(!c)return;var n=+c.dataset.n;if(RSEL){if(n>cp()){log(n>S.best?"Esa etapa aún no la has superado.":"Solo puedes poner en el bucle etapas anteriores al último punto de control (etapa "+cp()+").");return}var ix=RSEL.indexOf(n);if(ix<0)RSEL.push(n);else RSEL.splice(ix,1);render();return}if(n===S.stage)return;
  if(n>cp()&&!canGo(n)){log(n>S.best+1?"Esa etapa aún no la has alcanzado.":"Solo puedes viajar a etapas anteriores al último punto de control (etapa "+cp()+").");return}
  rtOff();travel(n);gdone("map")});
 function up(){mapDrag=null;m.classList.remove("drag")}
 m.addEventListener("pointerup",up);m.addEventListener("pointercancel",up);
})();
function vHide(){var d=$("vict");if(d)d.remove()}
function vShow(g,c,it,cpn,dur){
 if($("p-battle").hidden)return;vHide();
 var d=document.createElement("div");d.id="vict";d.className="vict";
 d.innerHTML='<div class="vt">¡VICTORIA!</div><div class="vs">Etapa '+S.stage+' superada</div><div class="vr">+'+fmt(g)+' oro'+(c?' · +'+c+' cristales':'')+'</div>'+(it?'<div class="vr" style="color:#ffd870;font-size:14px">Botín: '+it+'</div>':'')+(cpn?'<div class="vr" style="color:#7be0a0;margin-top:6px">🚩 ¡PUNTO DE CONTROL!</div><div class="vr" style="color:#bfe8cf;font-size:14px;padding:0 14px">Si caes, reaparecerás en la etapa '+(S.stage+1)+'. Puedes repetir en bucle cualquier etapa anterior (◀ y «Repetir etapa») para conseguir oro, nivel y experiencia.</div>':'');if(cpn)d.style.animationDuration=dur+"ms";
 $("arena").appendChild(d);syncAnim();
 [].forEach.call($("allies").children,function(x,i){if(!alive(+x.dataset.id))return; /* los caídos se quedan de rodillas: solo celebra el que sigue en pie */ A(x,[{transform:"none"},{transform:"translateY(-16px)"},{transform:"none"}],420,{delay:i*110+250,iterations:2})});
}
function dissolveFoe(foe){
 var im=foe.querySelector("img"),ar=$("arena");if(!im)return;
 var a=ar.getBoundingClientRect(),r=im.getBoundingClientRect(),kz=(a.width/ar.offsetWidth)||1,w=Math.round(r.width/kz),h=Math.round(r.height/kz);
 if(w<4||h<4){foe.style.visibility="hidden";return}
 var ox=(r.left-a.left)/kz,oy=(r.top-a.top)/kz,cv=document.createElement("canvas"),cx=cv.getContext("2d"),d,P=[],x,y,i,st=w>150?5:4;
 cv.width=w;cv.height=h;
 try{
  var hf=/hue-rotate\([^)]*\)/.exec(im.style.filter||"");if(hf)cx.filter=hf[0];
  if(im.style.scale==="-1 1"){cx.translate(w,0);cx.scale(-1,1)}
  cx.drawImage(im,0,0,w,h);d=cx.getImageData(0,0,w,h).data;
 }catch(e){foe.style.visibility="hidden";return}
 for(y=0;y<h;y+=st)for(x=0;x<w;x+=st){i=(y*w+x)*4;if(d[i+3]>60)P.push({x:x,y:y,c:[d[i],d[i+1],d[i+2]],dx:(Math.random()-.25)*46,dy:-(26+Math.random()*100),dl:60+Math.random()*320+(x/w)*260,l:650+Math.random()*650,s:st-1+(Math.random()<.25?1:0)})}
 foe.style.visibility="hidden";
 var pc=document.createElement("canvas");pc.width=ar.clientWidth;pc.height=ar.clientHeight;pc.style.cssText="position:absolute;left:0;top:0;pointer-events:none;z-index:4";
 ar.appendChild(pc);var g=pc.getContext("2d"),t0=GT();
 (function fr(now){
  var t=GT()-t0,alive=0,k,p,u,al,flash;g.clearRect(0,0,pc.width,pc.height);
  flash=t<140?(1-t/140):0;
  for(k=0;k<P.length;k++){
   p=P[k];u=(t-p.dl)/p.l;if(u>=1)continue;alive++;
   al=u<0?1:1-u;u=Math.max(0,u);
   g.globalAlpha=al;
   g.fillStyle="rgb("+Math.min(255,p.c[0]+flash*200)+","+Math.min(255,p.c[1]+flash*200)+","+Math.min(255,p.c[2]+flash*200)+")";
   if(u>0.55&&(k%5===0))g.fillStyle="#ffe9a8";
   g.fillRect(ox+p.x+p.dx*u,oy+p.y+p.dy*u+26*u*u,p.s*(1-u*.4),p.s*(1-u*.4));
  }
  g.globalAlpha=1;
  if(alive&&t<2600)requestAnimationFrame(fr);else pc.remove();
 })(t0);
}
function evt(k){
 if($("p-battle").hidden)return;
 var foe=$("foe"),to=C(foe);
 if(k==="win"){dissolveFoe(foe);mk("burst","✨",to,"#ffd86b",600)}
 else [].forEach.call($("allies").children,hurtAlly);
}
function giftStart(){
 if(S.gift2)return;S.gift2=1;if(!S.own[26])S.own[26]={n:1};
 fixTeam();dirty=true;
}
function askConfirm(title,msg,yes,cb){
 var o=document.createElement("div");o.className="ovl";
 o.innerHTML='<div class="win"><h2 style="color:#ff6a6a">⚠ '+title+'</h2><p>'+msg+'</p><div class="sumrow" style="justify-content:center"><button class="btn" data-y="1" style="border-color:#ff6a6a">'+yes+'</button><button class="btn" data-y="0">Cancelar</button></div></div>';
 o.addEventListener("click",function(e){var b=e.target.closest("button");if(!b)return;o.remove();if(b.dataset.y==="1")cb()});
 document.body.appendChild(o);
}
function resetAll(){
 STC(victT);vHide();vict=0;
 S=fresh();S.verSeen=VERSION;fkey="";fsKey={};AH={};YB={};TGA={};PSN={};STN={};CQ={};TGE=0;BF={};HT={};SHL={};FOT={};ICE=0;PROV=0;BRK=0;PVA=false;REVU=false;busy=false;gen++;lastRes=[];cmdFor=null;partyKey="";arenaKey="";mapKey="";mapCur=0;
 try{localStorage.removeItem("crystal-chronicles")}catch(e){}
 S.gift=1;giftStart();dirty=true;initHP();spawn();closeCmd();$("log").innerHTML="";
 var bt=document.querySelector('.tab[data-p="battle"]');if(bt)bt.click();
 save();render();log("Partida borrada. ¡Empiezas de cero!");askName(true);
}
var SVP="CCI1:";
function svCode(){save();return SVP+btoa(unescape(encodeURIComponent(JSON.stringify(S))))}
function svExport(){
 var t=$("svt"),c=svCode();t.value=c;
 var ok=function(){$("svm").textContent="Código copiado. Pégalo en el otro dispositivo, en la pestaña Partida, y pulsa «Cargar partida»."},
  man=function(){t.focus();t.select();$("svm").textContent="Código listo. Selecciónalo entero y cópialo a mano."};
 try{navigator.clipboard.writeText(c).then(ok,man)}catch(e){man()}
}
function svParse(c){
 c=(c||"").replace(/\s+/g,"");if(c.indexOf(SVP)!==0)return null;
 try{var o=JSON.parse(decodeURIComponent(escape(atob(c.slice(SVP.length)))));return o&&typeof o==="object"&&typeof o.stage==="number"&&o.own&&typeof o.own==="object"?o:null}catch(e){return null}
}
function svImport(){
 var o=svParse($("svt").value);
 if(!o){$("svm").textContent="Ese código no es válido. Copia el código completo desde la pestaña Partida del otro dispositivo.";return}
 askConfirm("¿Cargar esta partida?","Sustituirá la partida de este dispositivo (etapa "+S.stage+") por la del código (etapa "+o.stage+"). No se puede deshacer.","Sí, cargar",function(){S=o;save();location.reload()});
}
/* GUARDADO EN LA NUBE (2026-12-04, Supabase; detalle en docs/progresion.md). Opcional: sin cuenta todo sigue igual (localStorage + código). Con cuenta, la partida `S` se sube a la tabla `saves` (una fila por jugador, protegida por RLS) y se baja en otro dispositivo. `cc-sync` guarda la marca `updated_at` de la última versión de la nube que este dispositivo vio: si al subir ya no coincide, otro dispositivo subió algo → se pregunta qué partida conservar (nunca se pisa en silencio). Las claves de aquí son PÚBLICAS (publishable); la secreta nunca va en el código. */
var SBU="https://pmobltfpdbayvwvrmuhg.supabase.co",SBK="sb_publishable_EaMXlOceZ2T5_IVNZm3H1Q_zhaILDzj",SB=null,CU=null,SYNK="cc-sync",clSync=null,clLast="",clBusy=false,clPause=false,clStarted="",clMt="",clH=null,clT=0,clSig=null; /* clT = hora (S.t) del último guardado local al arrancar; clSync.lt = la de la última subida/sincronización: si hay menos de 1 minuto de diferencia, aquí solo se jugó el último trocito tras subir y se baja la nube sin preguntar (2026-12-04, segunda corrección: la huella sola casi nunca coincidía porque el juego sigue cambiando hasta cerrar). clH = huella de la partida de este dispositivo nada más arrancar (antes del AFK); clSync.h = huella de la última subida/sincronización: si coinciden, aquí no se ha jugado desde entonces y se baja la nube sin preguntar (2026-12-04) */
try{clSync=JSON.parse(localStorage.getItem(SYNK)||"null")}catch(e){}
function clMark(u,at,h,lt){clSync={u:u,at:at,h:h==null?null:h,lt:lt==null?null:lt};try{localStorage.setItem(SYNK,JSON.stringify(clSync))}catch(e){}}
function clMsg(t){clMt=t;var m=$("clm");if(m)m.textContent=t}
function clHash(s){var h=5381,i=0;for(;i<s.length;i++)h=((h<<5)+h+s.charCodeAt(i))|0;return h}
function clStr(){var t=S.t;S.t=0;var j=JSON.stringify(S);S.t=t;return j}
function clName(){var m=(CU&&CU.user_metadata)||{};return (m.custom_claims&&m.custom_claims.global_name)||m.full_name||m.name||m.user_name||"tu cuenta"}
function clHora(d){try{return new Date(d).toLocaleString("es-ES",{day:"numeric",month:"short",hour:"2-digit",minute:"2-digit"})}catch(e){return ""}}
function clUI(){clUI0();var m=$("clm");if(m&&clMt)m.textContent=clMt}
function clUI0(){var b=$("cloud");if(!b)return;
 if(!SB){b.innerHTML='<p class="dim">La nube no está disponible ahora (sin conexión o bloqueada por el navegador). Puedes usar el código de abajo.</p>';return}
 if(!CU){b.innerHTML='<p class="dim">Entra con tu cuenta y tu partida se guarda sola en la nube. En otro dispositivo, entra con la misma cuenta y sigue donde lo dejaste.</p><div class="sumrow"><button class="btn" data-cl="in:discord">Entrar con Discord</button><button class="btn" data-cl="in:google">Entrar con Google</button></div><div class="dim" id="clm"></div><p class="dim">Privacidad: al entrar, tu partida se guarda en un servidor externo (Supabase) ligada a tu cuenta; solo tú puedes leerla. El creador del juego puede ver en un panel el nombre y, si tu cuenta lo tiene, el correo de quien ha entrado. Es opcional.</p><p class="dim"><a href="privacidad.html" target="_blank" rel="noopener">Política de privacidad</a> · <a href="condiciones.html" target="_blank" rel="noopener">Condiciones de uso</a></p>';return}
 b.innerHTML='<p>☁ Conectado como <b>'+esc(clName())+'</b>. Tu partida se sube sola cada 20 segundos si hay cambios.</p><div class="sumrow"><button class="btn" data-cl="up">Subir ahora</button><button class="btn" data-cl="down">Bajar de la nube</button><button class="btn" data-cl="out">Salir</button></div><div class="sumrow"><button class="btn" data-cl="del">Borrar mi partida de la nube</button></div><div class="dim" id="clm"></div><p class="dim"><a href="privacidad.html" target="_blank" rel="noopener">Política de privacidad</a> · <a href="condiciones.html" target="_blank" rel="noopener">Condiciones de uso</a></p>'}
function clOk(o){return o&&typeof o==="object"&&typeof o.stage==="number"&&o.own&&typeof o.own==="object"}
function clTake(c){STC(victT);S=c.data;clNoSave=true;try{localStorage.setItem("crystal-chronicles",JSON.stringify(S))}catch(e){}fightClear();clMark(CU.id,c.updated_at,null,c.data&&c.data.t);try{sessionStorage.setItem("ccNube","1")}catch(e){}location.reload()} /* se escribe la partida de la nube TAL CUAL (con su S.t) para que al recargar el juego calcule el AFK desde la última vez que se jugó en el otro dispositivo; antes: save() le ponía la hora de ahora y ese AFK se perdía; y se borra el combate guardado, que era del otro juego */
function clAsk(c){
 clPause=true;
 var o=document.createElement("div");o.className="ovl";
 o.innerHTML='<div class="win"><h2>☁ ¿Qué partida conservas?</h2><p>La nube y este dispositivo tienen partidas distintas. La que no elijas se pierde.</p><p><b>Nube:</b> etapa '+(c.stage|0)+' · '+clHora(c.updated_at)+'<br><b>Este dispositivo:</b> etapa '+(S.stage|0)+' · '+clHora(S.t)+'</p><div class="sumrow" style="justify-content:center"><button class="btn" data-k="cloud">Usar la de la nube</button><button class="btn" data-k="local" style="border-color:#ff6a6a">Usar la de este dispositivo</button><button class="btn" data-k="later">Decidir luego</button></div></div>';
 o.addEventListener("click",function(e){var b=e.target.closest("button");if(!b)return;var k=b.dataset.k;o.remove();
  if(k==="cloud"){if(clOk(c.data))clTake(c);else{clPause=false;clMsg("La partida de la nube está dañada; no se ha cambiado nada.")}}
  else if(k==="local"){clPause=false;clUp("force",true)}
  else clMsg("Sincronización en pausa hasta que recargues el juego.")});
 document.body.appendChild(o);
}
function clUp(mode,manual){
 if(!SB||!CU||clPause||clBusy)return;
 if(!mode){if(!clSync||clSync.u!==CU.id)return;mode="upd"}
 save();var s=clStr();if(!manual&&mode==="upd"&&s===clLast)return;
 clBusy=true;var at=new Date().toISOString(),T=SB.from("saves"),q,
  fin=function(r){clBusy=false;
   if(r.error&&r.error.code==="23505"||(mode==="upd"&&!r.error&&(!r.data||!r.data.length))){clStarted="";clStart();return}
   if(r.error){clMsg("No se pudo subir: "+r.error.message);return}
   var u=Array.isArray(r.data)?r.data[0]:r.data;clMark(CU.id,u.updated_at,clHash(s),S.t);clLast=s;clMsg("✓ Subida a la nube ("+clHora(u.updated_at)+").");try{frPush()}catch(e){}};
 if(mode==="ins")q=T.insert({user_id:CU.id,data:S,stage:S.stage|0,updated_at:at}).select("updated_at");
 else if(mode==="force")q=T.upsert({user_id:CU.id,data:S,stage:S.stage|0,updated_at:at}).select("updated_at");
 else q=T.update({data:S,stage:S.stage|0,updated_at:at}).eq("user_id",CU.id).eq("updated_at",clSync.at).select("updated_at");
 q.then(fin,function(e){clBusy=false;clMsg("Sin conexión con la nube; se reintentará.")});
}
function clStart(){
 if(!SB||!CU||clStarted===CU.id)return;clStarted=CU.id;clMsg("Comprobando la nube…");
 SB.from("saves").select("data,stage,updated_at").eq("user_id",CU.id).maybeSingle().then(function(r){
  if(r.error){clStarted="";clMsg("No se pudo leer la nube: "+r.error.message);return}
  var c=r.data;
  if(!c){clUp("ins",true);return}
  if(clSync&&clSync.u===CU.id&&clSync.at===c.updated_at&&((clSync.h!=null&&clSync.h===clH)||(clSync.lt!=null&&clT-clSync.lt<60000))){clMsg("✓ Sincronizado con la nube.");return} /* 2026-12-04: «sincronizado» SOLO si este dispositivo tampoco cambió desde la última subida; antes bastaba que la nube no hubiera cambiado, y una partida NUEVA hecha sin sesión se subía encima de la de la nube */
  if(clSync&&clSync.u===CU.id&&clOk(c.data)&&((clSync.h!=null&&clSync.h===clH)||(clSync.lt!=null&&clT-clSync.lt<60000))){clTake(c);return} /* este dispositivo no ha cambiado desde la última sincronización y la nube es más nueva: se baja sola */
  if(!S.hero&&S.stage<=1&&!S.kills&&clOk(c.data)){clTake(c);return}
  clAsk(c)},function(){clStarted="";clMsg("Sin conexión con la nube.")});
}
function clInit(){
 var pk=$("p-rank");if(pk)pk.addEventListener("click",rkClick);var pf=$("p-fri");if(pf){pf.addEventListener("click",frClick);pf.addEventListener("keydown",function(e){if(e.key!=="Enter"||!SB||!CU)return;if(e.target.id==="frn")frNick();else if(e.target.id==="fra")frAdd()})}frUI();var pc=$("p-chat");if(pc){pc.addEventListener("click",chClick);pc.addEventListener("keydown",function(e){if(e.key==="Enter"&&e.target.id==="chi")chSend("ch")})}var cw=$("chw");if(cw){cw.addEventListener("click",function(e){chwClick(e);chClick(e)});cw.addEventListener("keydown",function(e){if(e.key==="Enter"&&e.target.id==="cwi")chSend("cw")})}document.addEventListener("click",function(e){if(window.innerWidth>=760||!chwOn()||!chwOpen())return;if(e.target.closest("#chw,.ovl"))return;chwSet(false)},true);var pm=$("p-mkt");if(pm){pm.addEventListener("click",mkClick);pm.addEventListener("input",function(e){if(e.target.id==="mkq"){mkQ=e.target.value;mkRender()}})}chUI();chwShow();mkRender();
 try{if(sessionStorage.getItem("ccNube")){sessionStorage.removeItem("ccNube");clMt="✓ Partida actualizada desde la nube.";log("☁ Partida actualizada desde la nube.")}}catch(e){}
 var L=window.supabase;if(!L||!L.createClient){clUI();return}
 try{SB=L.createClient(SBU,SBK,{auth:{persistSession:true,autoRefreshToken:true,detectSessionInUrl:true}})}catch(e){SB=null;clUI();return}
 /* CONTADOR DE JUGADORES (2026-12-04): canal «online» de Supabase con presencia; cada pestaña abierta es una conexión con clave al azar y SIN datos (no se sabe quién es). Cuenta todos los juegos abiertos, hayan entrado o no con cuenta. Si falla, el contador queda oculto. */
 try{var onK="p"+Math.random().toString(36).slice(2,10),onC=SB.channel("online",{config:{presence:{key:onK}}});
  onC.on("presence",{event:"sync"},function(){var ps=onC.presenceState(),n=Object.keys(ps).length,b=$("onl");frOn={};Object.keys(ps).forEach(function(k){(ps[k]||[]).forEach(function(m){if(m&&m.u)frOn[m.u]=1})});if(frVis())frUI();if(!b)return;$("onln").textContent=n;b.hidden=n<1});
  clOnC=onC;onC.subscribe(function(st){if(st==="SUBSCRIBED"){clOnS=1;onC.track({o:1,u:CU?CU.id:null})}})}catch(e){}
 SB.auth.onAuthStateChange(function(ev,s){setTimeout(function(){CU=s&&s.user||null;if(!CU)clStarted="";var nu=CU?CU.id:"";if(nu!==frU){frU=nu;frTried=0;frBt=-1;frPw=-1;frSn="";frUn={};frCv=null;frP=undefined;frL=[];frN=0;frMsg="";frEdit=false}if(clOnC&&clOnS)try{clOnC.track({o:1,u:nu||null})}catch(e){}if(!CU&&chCh){try{SB.removeChannel(chCh)}catch(e){}chCh=null;chM=[]}if(!CU&&frWCh){try{SB.removeChannel(frWCh)}catch(e){}frWCh=null}clUI();frUI();if(!CU){mkL=[];mkMine=[];mkG=0}chUI();chwShow();mkRender();rkUI();if(CU){clStart();frLoad();chSub();chStaff();mkWallet();frWSub();frUnLoad()}},0)});
 setInterval(function(){try{clUp()}catch(e){}},20000);
 /* SUBIDA AL INSTANTE EN CAMBIOS IMPORTANTES (2026-12-04, pedido del usuario: dejar farmeando algo, cerrar y no esperar 20 s): cada 1,5 s se mira una firma de lo importante (etapa, mascota, bucle, ruta, equipo, farmeo elegido, equipo puesto); si cambia, se sube sin esperar al reloj de 20 s. */
 setInterval(function(){try{if(!CU||!clSync||clBusy||clPause)return;var g=JSON.stringify([S.stage,S.petEq,S.loop,S.lpR,S.route,S.team,S.farm&&S.farm.wood&&S.farm.wood.id,S.farm&&S.farm.ore&&S.farm.ore.id,S.eq]);if(g===clSig)return;var f=clSig===null;clSig=g;if(!f)clUp()}catch(e){}},1500);
 setInterval(function(){try{if(CU&&!document.hidden){frLoad();frUnLoad()}}catch(e){}},45000);
 setInterval(function(){try{if(CU&&chSeen()&&!document.hidden)chLoad()}catch(e){}},10000);
 setInterval(function(){try{if(CU)mkWallet()}catch(e){}},45000);setInterval(function(){try{if(CU&&mkVis()&&!document.hidden)mkLoad()}catch(e){}},20000);
 document.addEventListener("visibilitychange",function(){if(document.hidden)try{clUp()}catch(e){}});window.addEventListener("pagehide",function(){try{clUp()}catch(e){}});
 $("cloud").addEventListener("click",function(e){var b=e.target.closest("button[data-cl]");if(!b||!SB)return;var k=b.dataset.cl;
  if(k.indexOf("in:")===0){save();clMsg("Abriendo el inicio de sesión…");SB.auth.signInWithOAuth({provider:k.slice(3),options:{redirectTo:location.origin+location.pathname}})}
  else if(k==="up"){if(!CU)return;if(!clSync||clSync.u!==CU.id){clStarted="";clStart()}else clUp("upd",true)}
  else if(k==="down"){if(!CU)return;SB.from("saves").select("data,stage,updated_at").eq("user_id",CU.id).maybeSingle().then(function(r){
    if(r.error||!r.data||!clOk(r.data.data)){clMsg(r.error?"No se pudo leer la nube.":"Todavía no hay partida en la nube.");return}
    askConfirm("¿Bajar la partida de la nube?","Sustituirá la de este dispositivo (etapa "+S.stage+") por la de la nube (etapa "+(r.data.stage|0)+", "+clHora(r.data.updated_at)+"). No se puede deshacer.","Sí, bajar",function(){clTake(r.data)})})}
  else if(k==="del"){if(!CU)return;askConfirm("¿Borrar tu partida de la nube?","Se borra la copia de la nube (la de este dispositivo no se toca). Después puedes volver a subirla con «Subir ahora». Tu cuenta sigue existiendo: para borrarla del todo, escribe a kenshiin en Discord.","Sí, borrar",function(){SB.from("saves").delete().eq("user_id",CU.id).then(function(r){if(r.error){clMsg("No se pudo borrar: "+r.error.message);return}clSync=null;clLast="";try{localStorage.removeItem(SYNK)}catch(e){}clStarted="";clMsg("✓ Partida borrada de la nube.")})})}
  else if(k==="out"){SB.auth.signOut({scope:"local"})}});
 clUI();
}
/* AMIGOS (2026-12-04; detalle en docs/progresion.md y SQL en docs/supabase_amigos.sql). Tablas `profiles` (apodo y etapa públicos, NO la partida) y `friends` (a pide, b acepta). Todo con RLS. «Conectado» sale del canal de presencia «online», que ahora también publica el id de la cuenta. frP: undefined = cargando, null = sin apodo todavía; frL = relaciones ya con apodo y etapa del otro. */
var frP=undefined,frL=[],frOn={},frMsg="",frSt=-1,frPw=-1,frBusy=false,frEdit=false,frN=0,frU="",frTried=0,frBt=-1,frErr="",clOnC=null,clOnS=0,FRRE=/^[A-Za-z0-9_ ÁÉÍÓÚÜÑáéíóúüñ]{3,16}$/;
function frVis(){var p=$("p-fri");return !!p&&!p.hidden}
function frUI(){var b=$("frb");if(!b)return;var h,me=CU&&CU.id;
 if(!SB)h='<p class="dim">Los amigos necesitan la nube, y no está disponible ahora (sin conexión o bloqueada por el navegador).</p>';
 else if(!CU)h='<p class="dim">Para tener amigos entra con tu cuenta (Discord o Google) en la pestaña Partida.</p><div class="sumrow"><button class="btn" data-fr="go">Ir a Partida</button></div>';
 else if(frP===undefined)h=frErr?'<p>No se pudieron cargar los amigos.</p><p class="dim">'+esc(frErr)+'</p><div class="sumrow"><button class="btn" data-fr="re">Reintentar</button></div>':'<p class="dim">Cargando…</p>';
 else if(frP===null||frEdit)h='<p>Elige tu apodo: es el nombre que verán tus amigos (3 a 16 letras, números o espacios).</p><div class="sumrow"><input id="frn" maxlength="16" placeholder="Tu apodo" value="'+esc(frP?frP.nick:cleanName(S.hero||CH[26][0]))+'" autocomplete="off"><button class="btn" data-fr="nick">Guardar</button>'+(frP?'<button class="btn" data-fr="cx">Cancelar</button>':'')+'</div><p class="dim">Tu apodo y tu etapa los pueden ver los demás jugadores con cuenta.</p>';
 else{var rq=frL.filter(function(x){return !x.ok&&!x.mine}),sn=frL.filter(function(x){return !x.ok&&x.mine}),fr=frL.filter(function(x){return x.ok}).sort(function(a,c){return (frOn[c.id]?1:0)-(frOn[a.id]?1:0)||a.nick.localeCompare(c.nick)});
  h='<p>Tu apodo: <b>'+esc(frP.nick)+'</b> <button class="btn" data-fr="chg">Cambiar</button></p><div class="sumrow"><input id="fra" maxlength="16" placeholder="Apodo de tu amigo" autocomplete="off"><button class="btn" data-fr="add">Añadir amigo</button></div>';
  if(rq.length)h+='<h3>Solicitudes para ti</h3>'+rq.map(function(x){return '<div class="frr"><span>'+esc(x.nick)+' · etapa '+x.stage+'</span><span><button class="btn" data-fr="ok:'+x.id+'">✓ Aceptar</button> <button class="btn" data-fr="no:'+x.id+'">✕</button></span></div>'}).join("");
  if(sn.length)h+='<h3>Enviadas</h3>'+sn.map(function(x){return '<div class="frr dim"><span>Esperando a '+esc(x.nick)+'</span><button class="btn" data-fr="no:'+x.id+'">Cancelar</button></div>'}).join("");
  h+='<h3>Amigos ('+fr.length+')</h3>'+(fr.length?fr.map(function(x){return '<div class="frr tap" data-fr="info:'+x.id+'"><span>'+(frOn[x.id]?'🟢':'⚪')+' '+esc(x.nick)+chTag(x.id)+(frUn[x.id]?' <b class="frb">'+frUn[x.id]+"</b>":"")+'</span><span>Etapa '+x.stage+'</span></div>'}).join(""):'<p class="dim">Todavía no tienes amigos. Escribe arriba el apodo de alguien para enviarle una solicitud.</p>')}
 if(frMsg&&CU)h+='<div class="dim" id="frm">'+esc(frMsg)+'</div>';
 var fa=document.activeElement,keep=fa&&fa.id&&b.contains(fa)?{i:fa.id,v:fa.value}:null;
 b.innerHTML=h;if(keep){var el=$(keep.i);if(el){el.value=keep.v;el.focus()}}}
function frLoad(){if(!SB||!CU||frBusy)return;frBusy=true;var me=CU.id;
 SB.from("profiles").select("nick,stage").eq("user_id",me).maybeSingle().then(function(r){
  if(r.error)throw r.error;frP=r.data||null;if(frP)frSt=frP.stage;
  var pre=Promise.resolve();
  /* APODO AUTOMÁTICO (2026-12-04, pedido del usuario): sin apodo todavía, se usa el nombre del protagonista; si ya lo tiene otra persona o no vale, se pide uno (con ese nombre ya escrito). Solo se intenta una vez por sesión. */
  if(!frP&&!frTried){frTried=1;var nk=cleanName(S.hero||CH[26][0]);
   if(FRRE.test(nk))pre=SB.from("profiles").upsert({user_id:me,nick:nk,stage:S.stage|0,updated_at:new Date().toISOString()}).then(function(q){if(q.error)frMsg=/no permitido/.test(q.error.message)?"El nombre de tu protagonista no está permitido como apodo: elige otro.":q.error.code==="23505"?"El nombre de tu protagonista («"+nk+"») ya lo usa otra persona: elige otro apodo.":"No se pudo crear tu apodo: "+q.error.message;else{frP={nick:nk,stage:S.stage|0};frSt=S.stage|0;frMsg="✓ Tu apodo es «"+nk+"», el nombre de tu protagonista. Puedes cambiarlo cuando quieras."}});
   else frMsg="El nombre de tu protagonista no sirve como apodo (3 a 16 letras, números o espacios): elige uno."}
  return pre.then(function(){return SB.from("friends").select("a,b,status")}).then(function(f){
   if(f.error)throw f.error;var rows=f.data||[],ids=rows.map(function(x){return x.a===me?x.b:x.a});
   if(!ids.length){frL=[];return}
   return SB.from("profiles").select("user_id,nick,stage").in("user_id",ids).then(function(p){
    if(p.error)throw p.error;var m={};(p.data||[]).forEach(function(x){m[x.user_id]=x});
    frL=rows.map(function(x){var id=x.a===me?x.b:x.a,q=m[id]||{};return {id:id,nick:q.nick||"?",stage:q.stage|0,ok:x.status==="ok",mine:x.a===me}})})})
 }).then(function(){frBusy=false;frN=frL.filter(function(x){return !x.ok&&!x.mine}).length;frPush();frErr="";frUI();chUI();if(mkVis())mkRender();render()},function(e){frBusy=false;frErr=String(e&&e.message||e||"error desconocido");frUI()})}
function frPush(){if(!SB||!CU||!frP)return;var bt=S.best|0,pw=teamPow()|0;if(frBt!==bt||frPw!==pw){frBt=bt;frPw=pw;SB.from("profiles").update({best:bt,power:pw}).eq("user_id",CU.id).then(function(){})} /* etapa más alta superada: el servidor la usa para abrir el mercado (profiles.best, ver supabase_mercado.sql); si la columna aún no existe el error se ignora */
 var sn="";try{sn=JSON.stringify(frSnap())}catch(e){}if(sn&&sn!==frSn){frSn=sn;SB.from("profile_public").upsert({user_id:CU.id,data:JSON.parse(sn),updated_at:new Date().toISOString()}).then(function(){},function(){})} /* foto del perfil para los amigos (equipo, mascotas, estadísticas); si la tabla aún no existe, el error se ignora */
 if(frSt===(S.stage|0))return;frSt=S.stage|0;SB.from("profiles").update({stage:frSt,updated_at:new Date().toISOString()}).eq("user_id",CU.id).then(function(){})}
function frFin(ok,t){frMsg=ok?t:"No se pudo: "+t;frUI()}
function frAccept(id){SB.from("friends").update({status:"ok"}).eq("a",id).eq("b",CU.id).then(function(r){frMsg=r.error?"No se pudo aceptar: "+r.error.message:"✓ Ahora sois amigos.";frLoad();frUI()})}
function frDel(id){var me=CU.id;SB.from("friends").delete().or("and(a.eq."+me+",b.eq."+id+"),and(a.eq."+id+",b.eq."+me+")").then(function(r){frMsg=r.error?"No se pudo: "+r.error.message:"✓ Hecho.";frLoad();frUI()})}
function frNick(){var v=($("frn").value||"").trim().replace(/\s+/g," ");
 if(!FRRE.test(v)){frMsg="El apodo debe tener de 3 a 16 letras, números, espacios o _.";frUI();return}
 SB.from("profiles").upsert({user_id:CU.id,nick:v,stage:S.stage|0,updated_at:new Date().toISOString()}).then(function(r){
  if(r.error){frMsg=r.error.code==="23505"?"Ese apodo ya está cogido, prueba otro.":/no permitido/.test(r.error.message)?"Ese apodo no está permitido, elige otro.":"No se pudo guardar: "+r.error.message;frUI();return}
  frP={nick:v,stage:S.stage|0};frSt=S.stage|0;frEdit=false;frMsg="✓ Apodo guardado.";frUI();frLoad()})}
function frAdd(){var v=($("fra").value||"").trim();if(v.length<3){frMsg="Escribe el apodo completo de tu amigo.";frUI();return}
 SB.from("profiles").select("user_id,nick,stage").ilike("nick",v.replace(/[\\%_]/g,"\\$&")).maybeSingle().then(function(r){
  if(r.error||!r.data){frMsg="No hay nadie con ese apodo.";frUI();return}
  var u=r.data;if(u.user_id===CU.id){frMsg="Ese apodo es el tuyo 🙂";frUI();return}
  frReq(u.user_id,u.nick)})}
function frReq(uid,nick){var ex=frL.filter(function(x){return x.id===uid})[0];
 if(ex){if(!ex.ok&&!ex.mine){frAccept(uid);return}frMsg=ex.ok?"Ya sois amigos.":"Ya le enviaste una solicitud.";frUI();return}
 SB.from("friends").insert({a:CU.id,b:uid,status:"pending"}).then(function(r2){frMsg=r2.error?"No se pudo enviar: "+r2.error.message:"✓ Solicitud enviada a "+nick+".";frLoad();frUI()})}
function frCard(id){var x=frL.filter(function(y){return y.id===id})[0];if(!x)return;
 var o=document.createElement("div"),un=frUn[id]||0;o.className="ovl";
 o.innerHTML='<div class="win"><h2>'+esc(x.nick)+chTag(id)+'</h2><p>Etapa '+x.stage+'<br>'+(frOn[id]?'🟢 Conectado ahora':'⚪ No conectado')+'</p><div class="frm"><button class="btn" data-k="w">💬 Susurrar'+(un?' <b class="frb">'+un+'</b>':"")+'</button><button class="btn" data-k="c">👀 Personajes y equipo</button><button class="btn" data-k="p">🐾 Mascotas</button></div><div class="sumrow" style="justify-content:center"><button class="btn" data-k="del" style="border-color:#ff6a6a">Quitar de amigos</button><button class="btn" data-k="x">Cerrar</button></div></div>';
 o.addEventListener("click",function(e){var b=e.target.closest("button");if(!b){if(e.target===o)o.remove();return}var k=b.dataset.k;o.remove();
  if(k==="w")frWhisper(id);else if(k==="c")frView(id,"c");else if(k==="p")frView(id,"p");
  else if(k==="del")askConfirm("¿Quitar a "+esc(x.nick)+" de tus amigos?","Dejaréis de ser amigos. Para volver a serlo hay que enviar otra solicitud.","Sí, quitar",function(){frDel(id)})});
 document.body.appendChild(o)}
function frClick(e){var b=e.target.closest("[data-fr]");if(!b||!SB)return;var k=b.dataset.fr;
 if(k==="go")goPanel("save");
 else if(k==="re"){frErr="";frUI();frLoad()}
 else if(!CU)return;
 else if(k==="nick")frNick();else if(k==="add")frAdd();
 else if(k==="chg"){frEdit=true;frMsg="";frUI()}else if(k==="cx"){frEdit=false;frMsg="";frUI()}
 else if(k.indexOf("ok:")===0)frAccept(k.slice(3));
 else if(k.indexOf("no:")===0)frDel(k.slice(3));
 else if(k.indexOf("info:")===0)frCard(k.slice(5))}
/* CHAT GENERAL (2026-12-04; detalle en docs/progresion.md, SQL en docs/supabase_chat.sql). Tabla `chat` (id, user_id, nick, msg ≤200, created_at) con RLS: la leen todos los jugadores con cuenta y cada uno solo escribe con SU apodo (`profiles`) y borra lo suyo; un disparador limita a 1 mensaje cada 2 s. Llegan en tiempo real (canal de cambios de Supabase) y, por si falla, se recargan cada 10 s con la pestaña abierta. Silenciar a alguien es solo local (`S.mute`). */
var chM=[],chCh=null,chBusy=false,chErr="",chSt={}; /* chSt = quién lleva etiqueta de desarrollador (tabla `staff`, la cargan todos al entrar; solo se edita desde el panel de Supabase) */
function devOk(){var h=location.hostname;return h==="localhost"||h==="127.0.0.1"||!!(CU&&chSt[CU.id])}
function chStaff(){if(!SB||!CU)return;SB.from("staff").select("user_id,titulo").then(function(r){if(r.error)return;chSt={};(r.data||[]).forEach(function(x){chSt[x.user_id]=x.titulo||"Desarrollador"});chUI();frUI();render()},function(){})}
function chTag(id){return chSt[id]?' <span class="chdev">🛠️ '+esc(chSt[id])+"</span>":""}
function chVis(){var p=$("p-chat");return !!p&&!p.hidden}
function chMute(){return S.mute||(S.mute={})}
function chHora(d){try{return new Date(d).toLocaleTimeString("es-ES",{hour:"2-digit",minute:"2-digit"})}catch(e){return ""}}
function chUI(){chDraw("ch");chDraw("cw")}
function chDraw(q){var l=$(q+"l");if(!l)return;var n=$(q+"n"),f=$(q+"f"),me=CU&&CU.id,nm=Object.keys(chMute()).length,t="",show=false;
 if(!SB)t="El chat necesita la nube, y no está disponible ahora (sin conexión o bloqueada por el navegador).";
 else if(!CU)t="Entra con tu cuenta (Discord o Google) en la pestaña Partida para chatear.";
 else if(frP===undefined)t="Cargando…";
 else if(!frP)t="Para escribir necesitas un apodo. Elígelo en la pestaña Amigos.";
 else show=true;
 n.innerHTML=(t?esc(t):"")+(!SB||!CU||frP===undefined?"":(!frP?' <button class="btn" data-ch="fri">Ir a Amigos</button>':""))+(chErr?'<div class="dim">'+esc(chErr)+'</div>':"")+(show&&nm?'<div class="dim">Silenciados: '+nm+' <button class="btn" data-ch="unmute">Quitar silencios</button></div>':"");
 f.hidden=!show;
 var near=l.scrollHeight-l.scrollTop-l.clientHeight<60,mu=chMute(),rows=chM.filter(function(m){return !mu[m.user_id]});
 l.innerHTML=rows.length?rows.map(function(m){return '<div class="chr'+(m.user_id===me?" me":"")+(chSt[m.user_id]?" dev":"")+'" data-ch="m:'+m.id+'"><b>'+esc(m.nick)+'</b>'+chTag(m.user_id)+' <span class="dim">'+chHora(m.created_at)+'</span><div>'+esc(m.msg)+'</div></div>'}).join(""):'<p class="dim">'+(CU?"Todavía no hay mensajes. ¡Escribe el primero!":"")+'</p>';
 if(near)l.scrollTop=l.scrollHeight}
function chLoad(){if(!SB||!CU)return;
 SB.from("chat").select("id,user_id,nick,msg,created_at").order("id",{ascending:false}).limit(50).then(function(r){
  if(r.error){chErr="No se pudo leer el chat: "+r.error.message;chUI();return}
  var first=!chM.length;chM=(r.data||[]).reverse();if(chErr.indexOf("leer")>-1)chErr="";chUI();if(first)["chl","cwl"].forEach(function(k){var l=$(k);if(l)l.scrollTop=l.scrollHeight})},function(){})}
function chSub(){if(chCh||!SB||!CU)return;
 chCh=SB.channel("chat-live").on("postgres_changes",{event:"INSERT",schema:"public",table:"chat"},function(p){var m=p.new;if(m&&!chM.some(function(x){return x.id===m.id})){chM.push(m);if(chM.length>80)chM.shift();if(CU&&m.user_id!==CU.id&&!chMute()[m.user_id]&&!chSeen())chUnread++;chUI();chwBadge()}})
  .on("postgres_changes",{event:"DELETE",schema:"public",table:"chat"},function(p){var id=p.old&&p.old.id;if(id==null)return;chM=chM.filter(function(x){return x.id!==id});chUI()}).subscribe()}
function chSend(q){var i=$(q==="cw"?"cwi":"chi"),v=(i.value||"").replace(/\s+/g," ").trim().slice(0,200);if(!v||!frP||chBusy||!CU)return;chBusy=true;
 SB.from("chat").insert({nick:frP.nick,msg:v}).select("id,user_id,nick,msg,created_at").then(function(r){chBusy=false;
  if(r.error){chErr=/Espera/.test(r.error.message)?"Espera un momento antes de enviar otro mensaje.":/no permitido/.test(r.error.message)?"Ese mensaje contiene palabras no permitidas.":"No se pudo enviar: "+r.error.message;chUI();return}
  chErr="";i.value="";var m=r.data&&r.data[0];if(m&&!chM.some(function(x){return x.id===m.id}))chM.push(m);chUI();["chl","cwl"].forEach(function(k){var l=$(k);if(l)l.scrollTop=l.scrollHeight})},function(){chBusy=false;chErr="Sin conexión con la nube.";chUI()})}
function chCard(id){var m=chM.filter(function(x){return String(x.id)===id})[0];if(!m||!CU)return;
 var mine=m.user_id===CU.id,mu=!!chMute()[m.user_id],fr=frL.some(function(x){return x.id===m.user_id}),
  o=document.createElement("div");o.className="ovl";
 o.innerHTML='<div class="win"><h2>'+esc(m.nick)+'</h2><p class="dim">'+esc(m.msg)+'</p><div class="sumrow" style="justify-content:center">'+(mine?'<button class="btn" data-k="del" style="border-color:#ff6a6a">Borrar mi mensaje</button>':(fr?'<button class="btn" data-k="fr">👤 Ver amigo</button>':'<button class="btn" data-k="add">Añadir amigo</button>')+'<button class="btn" data-k="mute">'+(mu?"Quitar silencio":"Silenciar")+'</button>')+'<button class="btn" data-k="x">Cerrar</button></div></div>';
 o.addEventListener("click",function(e){var b=e.target.closest("button");if(!b){if(e.target===o)o.remove();return}var k=b.dataset.k;o.remove();
  if(k==="del")SB.from("chat").delete().eq("id",m.id).then(function(r){if(r.error){chErr="No se pudo borrar: "+r.error.message}else chM=chM.filter(function(x){return x.id!==m.id});chUI()});
  else if(k==="add"){frReq(m.user_id,m.nick);chErr="✓ Solicitud enviada a "+m.nick+" (mira la pestaña Amigos).";chUI()}
  else if(k==="fr")frCard(m.user_id);
  else if(k==="mute"){var q=chMute();if(q[m.user_id])delete q[m.user_id];else q[m.user_id]=1;save();chUI()}});
 document.body.appendChild(o)}
function chClick(e){var b=e.target.closest("[data-ch]");if(!b)return;var k=b.dataset.ch;
 if(k==="fri")goPanel("fri");else if(k==="send")chSend("ch");else if(k==="sendw")chSend("cw");
 else if(k==="unmute"){S.mute={};save();chUI()}
 else if(k.indexOf("m:")===0)chCard(k.slice(2))}
/* CHAT EN LA PANTALLA PRINCIPAL (2026-12-04, pedido del usuario): `#chw` es un chat flotante (mismos mensajes que la pestaña Chat, otros ids `cw*`) que solo se ve en la pestaña Batalla y con cuenta. Cerrado = botón redondo 💬 (con globito rojo de mensajes nuevos); abierto = panelito pequeño con ✕ y ⤢ (abre la pestaña Chat grande). En pantalla ancha (≥1100 px) empieza abierto; en móvil, cerrado. Lo que elija el jugador se recuerda (`cc-chw`). En móvil, pulsar fuera lo cierra (regla de tarjetas flotantes); en ancha no, para que se quede visible. */
var chwO=null,chUnread=0;try{var chv=localStorage.getItem("cc-chw");chwO=chv==null?null:chv==="1"}catch(e){}
function chwOpen(){return chwO===null?window.innerWidth>=1100:chwO}
function chwOn(){var w=$("chw");return !!w&&!w.hidden}
function chSeen(){return chVis()||(chwOn()&&chwOpen())}
function chwBadge(){var u=$("chwu");if(!u)return;u.hidden=!chUnread||chwOpen();u.textContent=chUnread>9?"9+":chUnread}
function chwShow(){var w=$("chw"),pb=$("p-battle");if(!w||!pb)return;var on=!!CU&&!pb.hidden;w.hidden=!on;if(!on)return;var o=chwOpen();$("chwp").hidden=!o;$("chwb").hidden=o;if(o){chUnread=0;chUI();var l=$("cwl");if(l)l.scrollTop=l.scrollHeight}chwBadge()}
function chwSet(o){chwO=o;try{localStorage.setItem("cc-chw",o?"1":"0")}catch(e){}chwShow();if(o)chLoad()}
function chwClick(e){var b=e.target.closest("[data-cw]");if(!b)return;var k=b.dataset.cw;if(k==="tog")chwSet(!chwOpen());else if(k==="big")goPanel("chat")}
/* MERCADO (2026-12-04, pedido del usuario; propuesta y decisiones en docs/mercado.md, SQL en docs/supabase_mercado.sql). Grupo propio «Mercado» (pestaña `mkt`, panel `#mkb`). Se compra y se vende TODO menos cristales y personajes: equipo (piezas de la Mochila), materiales, objetos y gemas sin equipar. Precio libre (sin topes), comisión del 10 % al vendedor, etapa mínima 11 para vender. Todo pasa por funciones del servidor (`market_list/buy/cancel/collect`): al vender, el objeto SALE de la partida y vive en el servidor; al comprar, el servidor lo da una sola vez y el juego descuenta el oro. El oro de las ventas queda «por cobrar» (`mkG`). Lo que llega de fuera se VALIDA antes de entrar a la partida (`mkOk`/`mkPc`: pieza con nivel y stats dentro de sus rangos). */
var mkL=[],mkMine=[],mkG=0,mkW=0,mkNx="",mkTab="buy",mkCat="eq",mkK="",mkQ="",mkMsg="",mkErr="",mkBusy=false,mkLd=false;
function mkVis(){var p=$("p-mkt");return !!p&&!p.hidden}
function mkFmt(n){return (+n).toLocaleString("es-ES")}
function mkInfo(k,key,pl){
 if(k==="eq"){var e=EQ[key];return e?{n:e[0],i:e[2],r:e[3]}:null}
 if(k==="mat"){var m=MAT[key];return m?{n:m[0],i:m[1],r:-1}:null}
 if(k==="item"){var t=ITEMS[key];return t?{n:t.n,i:t.i||"🧪",r:-1}:null}
 if(k==="gem"){var g=pl&&MG[pl.m];return g?{n:g.n,i:g.ic,r:-1}:null}
 return null}
function mkPc(pl){if(!pl||typeof pl!=="object"||!EQ[pl.t]||!Array.isArray(pl.s))return null;var r=EQ[pl.t][3],l=Math.round(+pl.l),s=[],i,x,k,v;
 if(!(l>=RLV[r][0]&&l<=RLV[r][1])||pl.s.length>NST[r]-1)return null;
 for(i=0;i<pl.s.length;i++){x=pl.s[i];k=x&&x[0];v=x&&+x[1];if(typeof k!=="string"||ORD.indexOf(k)<0||!(PCT[k]||FLAT[k])||!isFinite(v)||v<=0)return null;s.push([k,Math.min(Math.round(v),statRange(k,r,l)[1])])}
 return{t:pl.t,l:l,s:s}}
function mkOk(k,key,q,pl){q=+q;if(!(q>=1&&q<=9999))return false;if(k==="eq")return q===1&&!!mkPc(pl);if(k==="mat")return !!MAT[key];if(k==="item")return !!ITEMS[key];if(k==="gem")return q===1&&!!(pl&&MG[pl.m]);return false}
function mkGive(k,key,q,pl){q=+q;if(!mkOk(k,key,q,pl))return false;
 if(k==="eq"){var c=mkPc(pl);c.u=++S.nu;c.n=1;S.bag.push(c)}
 else if(k==="mat")S.mats[key]=(S.mats[key]||0)+q;
 else if(k==="item")S.items[key]=(S.items[key]||0)+q;
 else S.gems.push({u:++S.gnu,m:pl.m});
 dirty=true;invKey="";skKey="";mgKey="";return true}
function mkSellable(){var a=[];
 if(mkCat==="eq")S.bag.forEach(function(p){a.push({k:"eq",key:p.t,q:1,p:p})});
 else if(mkCat==="mat")MATK.forEach(function(m){if((S.mats[m]||0)>0)a.push({k:"mat",key:m,q:S.mats[m]})});
 else if(mkCat==="it")Object.keys(ITEMS).forEach(function(m){if((S.items[m]||0)>0)a.push({k:"item",key:m,q:S.items[m]})});
 else S.gems.forEach(function(g){if(gemOwner(g.u)===null)a.push({k:"gem",key:g.m,q:1,g:g})});
 return a}
function mkPay(l){return l.kind==="eq"||l.kind==="gem"?l.payload:null}
function mkDet(k,key,pl){var d="";
 if(k==="eq"){var c=mkPc(pl);d=c?'<div class="dim">'+esc(RN[EQ[key][3]])+'</div>'+pcHtml(c):'<div class="dim">Pieza no válida.</div>'}
 else if(k==="mat")d='<div class="dim">'+esc(MAT[key][4]||"")+'</div>';
 else if(k==="item")d='<div class="dim">'+esc(ITEMS[key].d||"")+'</div>';
 else if(k==="gem")d='<div class="dim">'+esc(MG[pl.m].d||"")+'</div>';
 return d}
function mkShort(k,pl){if(k==="eq"){var c=mkPc(pl);return c?"Nv "+c.l+" · "+eqStat(c):""}return ""}
function mkRender(){var b=$("mkb");if(!b)return;var h="",me=CU&&CU.id;
 if(!SB)h='<p class="dim">El mercado necesita la nube, y no está disponible ahora (sin conexión o bloqueada por el navegador).</p>';
 else if(!CU)h='<p class="dim">Para comprar y vender entra con tu cuenta (Discord o Google) en la pestaña Partida.</p><div class="sumrow"><button class="btn" data-mk="go">Ir a Partida</button></div>';
 else if(frP===undefined)h='<p class="dim">Cargando…</p>';
 else if(!frP)h='<p>Para usar el mercado necesitas un apodo.</p><div class="sumrow"><button class="btn" data-mk="fri">Elegir apodo</button></div>';
 else{
  if(mkW>0)h+='<div class="frr dim"><span>⏳ Retenido: <b>'+mkFmt(mkW)+'</b> oro'+(mkNx?' (el próximo se libera a las '+chHora(mkNx)+')':'')+'. Las ventas tardan unas horas en poder cobrarse (medida antitrampas).</span></div>';
  if(mkG>0)h+='<div class="frr"><span>💰 Por cobrar: <b>'+mkFmt(mkG)+'</b> oro</span><button class="btn" data-mk="collect">Cobrar</button></div>';
  var nm=mkMine.filter(function(x){return x.status==="active"}).length;
  h+='<div class="bgtabs">'+[["buy","🛒","Comprar"],["sell","💰","Vender"],["mine","📋","Mis anuncios"+(nm?" "+nm:"")]].map(function(t){return '<button class="bgt'+(t[0]===mkTab?" on":"")+'" data-mk="t:'+t[0]+'"><span>'+t[1]+'</span> '+t[2]+'</button>'}).join("")+'</div>';
  if(mkTab==="buy"){
   h+='<div class="bgchips">'+[["","Todo"],["eq","⚔️ Equipo"],["mat","🧱 Materiales"],["item","🧪 Objetos"],["gem","💠 Gemas"]].map(function(t){return '<button class="bgc'+(t[0]===mkK?" on":"")+'" data-mk="k:'+t[0]+'">'+t[1]+'</button>'}).join("")+'</div><div class="sumrow"><input class="mki" id="mkq" maxlength="30" placeholder="Buscar por nombre" autocomplete="off" value="'+esc(mkQ)+'"></div>';
   var q=mkQ.toLowerCase(),rows=mkL.filter(function(l){if(l.seller===me||(mkK&&l.kind!==mkK))return false;var i=mkInfo(l.kind,l.key,l.payload);if(l.kind==="eq"&&!mkPc(l.payload))return false;return !q||(i&&i.n.toLowerCase().indexOf(q)>-1)});
   h+=rows.length?rows.map(function(l){var i=mkInfo(l.kind,l.key,l.payload)||{n:"Objeto de una versión nueva",i:"❔",r:-1};
    return '<button class="mkr" style="--c:'+(i.r>-1?'var(--r'+i.r+')':'#5a6af0')+'" data-mk="b:'+l.id+'"><span class="ci">'+i.i+'</span><span class="mkn"><b>'+esc(i.n)+'</b>'+(l.qty>1?' ×'+l.qty:'')+(l.dest?' 🎁 Para ti':'')+'<small>'+esc(mkShort(l.kind,l.payload))+(mkShort(l.kind,l.payload)?" · ":"")+esc(l.seller_nick)+chTag(l.seller)+'</small></span><span class="mkp">'+(l.price?mkFmt(l.price)+" oro":"Gratis")+'</span></button>'}).join(""):'<p class="dim">'+(mkLd?"Cargando…":"No hay nada a la venta con ese filtro.")+'</p>'}
  else if(mkTab==="sell"){
   {
    var cats=[["eq","⚔️","Equipo",S.bag.length],["mat","🧱","Materiales",MATK.filter(function(m){return(S.mats[m]||0)>0}).length],["it","🧪","Objetos",Object.keys(ITEMS).filter(function(m){return S.items[m]>0}).length],["gem","💠","Gemas",S.gems.filter(function(g){return gemOwner(g.u)===null}).length]];
    h+='<p class="dim">Tu Mochila: toca algo para ponerlo a la venta. Las piezas y gemas que llevas puestas no salen aquí. Comisión del 10 %.</p><div class="bgtabs">'+cats.map(function(t){return '<button class="bgt'+(t[0]===mkCat?" on":"")+'" data-mk="c:'+t[0]+'"><span>'+t[1]+'</span> '+t[2]+' <b>'+t[3]+'</b></button>'}).join("")+'</div>';
    var sl=mkSellable();
    h+=sl.length?'<div class="bag">'+sl.map(function(e,ix){var i=mkInfo(e.k,e.key,e.g&&{m:e.key});return '<button class="cell" style="--c:'+(i.r>-1?'var(--r'+i.r+')':'#5a6af0')+'" data-mk="s:'+ix+'">'+(e.k==="eq"?lvTag(e.p.l):"")+'<span class="ci">'+i.i+'</span><span class="cn">'+esc(i.n)+'</span>'+(e.q>1?'<span class="cs">×'+e.q+'</span>':"")+'</button>'}).join("")+'</div>':'<p class="dim">No tienes nada de esto para vender.</p>'}}
  else{
   var rs=mkMine.filter(function(x){return x.status!=="cancelled"}).slice(0,40);
   h+=rs.length?rs.map(function(l){var i=mkInfo(l.kind,l.key,l.payload)||{n:"Objeto",i:"❔",r:-1},act=l.status==="active";
    return '<button class="mkr'+(act?"":" off")+'" style="--c:'+(i.r>-1?'var(--r'+i.r+')':'#5a6af0')+'" data-mk="m:'+l.id+'"><span class="ci">'+i.i+'</span><span class="mkn"><b>'+esc(i.n)+'</b>'+(l.qty>1?' ×'+l.qty:'')+'<small>'+(act?"En venta"+(l.dest?" · solo para un amigo":""):"Vendido a "+esc(l.buyer_nick||"alguien")+" · cobras "+mkFmt(Math.floor(l.price*0.9)))+'</small></span><span class="mkp">'+(l.price?mkFmt(l.price)+" oro":"Regalo")+'</span></button>'}).join(""):'<p class="dim">No tienes anuncios. Ve a «Vender» y toca algo de tu Mochila.</p>'}
  if(mkErr)h+='<div class="dim">'+esc(mkErr)+'</div>';
  if(mkMsg)h+='<div class="dim" id="mkm">'+esc(mkMsg)+'</div>'}
 var fa=document.activeElement,keep=fa&&fa.id==="mkq"&&b.contains(fa)?{v:fa.value,p:fa.selectionStart}:null;
 b.innerHTML=h;if(keep){var el=$("mkq");if(el){el.focus();try{el.setSelectionRange(keep.p,keep.p)}catch(e){}}}}
function mkLoad(){if(!SB||!CU||mkLd)return;mkLd=true;var me=CU.id;
 SB.from("market_listings").select("*").eq("status","active").order("id",{ascending:false}).limit(200).then(function(a){
  if(a.error)throw a.error;mkL=a.data||[];
  return SB.from("market_listings").select("*").eq("seller",me).order("id",{ascending:false}).limit(60)}).then(function(b){
  if(b.error)throw b.error;mkMine=b.data||[];return SB.rpc("market_wallet_info")}).then(function(w){
  mkWSet(w);mkLd=false;mkErr="";mkRender();render()},function(e){mkLd=false;mkErr="No se pudo cargar el mercado: "+String(e&&e.message||e);mkRender()})}
function mkWSet(w){var d=w&&w.data;d=Array.isArray(d)?d[0]:d;mkG=d?+d.ready||0:0;mkW=d?+d.waiting||0:0;mkNx=d&&d.next_at?d.next_at:""}
function mkWallet(){if(!SB||!CU)return;SB.rpc("market_wallet_info").then(function(w){if(w.error)return;var g=mkG,x=mkW;mkWSet(w);if(g!==mkG||x!==mkW){if(mkVis())mkRender();render()}},function(){})}
function mkBack(e,q){if(e.k==="eq")S.bag.push(e.p);else if(e.k==="gem")S.gems.push(e.g);else if(e.k==="mat")S.mats[e.key]=(S.mats[e.key]||0)+q;else S.items[e.key]=(S.items[e.key]||0)+q;dirty=true;invKey="";skKey="";mgKey=""}
function mkSell(e,q,price,dest){if(mkBusy)return;var pl=null,ix,nm=mkInfo(e.k,e.key,{m:e.key}).n;
 if(e.k==="eq"){ix=S.bag.indexOf(e.p);if(ix<0)return;S.bag.splice(ix,1);pl={t:e.p.t,l:e.p.l,s:e.p.s}}
 else if(e.k==="mat"){if((S.mats[e.key]||0)<q)return;S.mats[e.key]-=q}
 else if(e.k==="item"){if((S.items[e.key]||0)<q)return;S.items[e.key]-=q}
 else{ix=S.gems.indexOf(e.g);if(ix<0||gemOwner(e.g.u)!==null)return;S.gems.splice(ix,1);pl={m:e.key}}
 mkBusy=true;dirty=true;invKey="";skKey="";mgKey="";save();render();
 var fail=function(t){mkBusy=false;mkBack(e,q);save();mkMsg=t;mkRender();render()};
 SB.rpc("market_list",{p_kind:e.k,p_key:e.key,p_qty:q,p_payload:pl,p_price:price,p_dest:dest||null}).then(function(r){
  if(r.error){fail("No se pudo poner a la venta: "+r.error.message);return}
  if(r.data&&r.data.error){fail("No se pudo poner a la venta: "+r.data.error);return}
  mkBusy=false;mkMsg="✓ A la venta. Lo ves en «Mis anuncios».";log("🏪 Pones a la venta: "+nm+(q>1?" ×"+q:"")+" por "+mkFmt(price)+" oro.");mkLoad()},function(){fail("Sin conexión con la nube: no se ha puesto a la venta.")})}
function mkBuy(l){if(mkBusy)return;if((S.gil|0)<l.price){mkMsg="No tienes suficiente oro.";mkRender();return}
 if(!mkOk(l.kind,l.key,l.qty,l.payload)){mkMsg="Este objeto es de una versión más nueva del juego: recarga la página.";mkRender();return}
 mkBusy=true;var nm=mkInfo(l.kind,l.key,l.payload).n;
 SB.rpc("market_buy",{p_id:l.id}).then(function(r){mkBusy=false;
  if(r.error){mkMsg="No se pudo comprar: "+r.error.message;mkLoad();return}
  var d=Array.isArray(r.data)?r.data[0]:r.data;if(!d){mkLoad();return}
  if(!mkGive(d.kind,d.key,d.qty,d.payload)){mkMsg="La compra se hizo pero el objeto no es válido: avisa al desarrollador (anuncio "+l.id+").";mkLoad();return}
  S.gil=Math.max(0,S.gil-(+d.price));save();render();mkMsg="✓ Comprado: "+nm+(l.qty>1?" ×"+l.qty:"")+(+d.price?" por "+mkFmt(d.price)+" oro.":" (regalo).");log("🏪 Compras "+nm+(l.qty>1?" ×"+l.qty:"")+(+d.price?" por "+mkFmt(d.price)+" oro.":" (regalo)."));mkLoad()},function(){mkBusy=false;mkMsg="Sin conexión con la nube: no se ha comprado.";mkRender()})}
function mkReport(l){if(!SB||!CU)return;SB.rpc("market_report",{p_id:l.id,p_reason:""}).then(function(r){mkMsg=r.error?"No se pudo reportar: "+r.error.message:"🚩 Anuncio reportado. Gracias: lo revisará el desarrollador.";mkRender()},function(){mkMsg="Sin conexión con la nube.";mkRender()})}
function mkCancel(l){if(mkBusy)return;mkBusy=true;
 SB.rpc("market_cancel",{p_id:l.id}).then(function(r){mkBusy=false;
  if(r.error){mkMsg="No se pudo retirar: "+r.error.message;mkLoad();return}
  var d=Array.isArray(r.data)?r.data[0]:r.data;if(d&&mkGive(d.kind,d.key,d.qty,d.payload)){save();render();mkMsg="✓ Anuncio retirado: lo tienes otra vez en la Mochila."}else mkMsg="El anuncio se retiró pero el objeto no es válido: avisa al desarrollador (anuncio "+l.id+").";mkLoad()},function(){mkBusy=false;mkMsg="Sin conexión con la nube.";mkRender()})}
function mkCollect(){if(mkBusy)return;mkBusy=true;
 SB.rpc("market_collect").then(function(r){mkBusy=false;
  if(r.error){mkMsg="No se pudo cobrar: "+r.error.message;mkRender();return}
  var g=+r.data||0;if(g>0){S.gil+=g;save();render();mkMsg="✓ Cobras "+mkFmt(g)+" oro.";log("🏪 Cobras "+mkFmt(g)+" oro de tus ventas.")}mkG=0;mkRender();render()},function(){mkBusy=false;mkMsg="Sin conexión con la nube.";mkRender()})}
function mkCard(id,sell){var l,e,o=document.createElement("div"),h,inf;o.className="ovl";
 if(sell){e=mkSellable()[id];if(!e)return;inf=mkInfo(e.k,e.key,{m:e.key});
  var fr=frL.filter(function(x){return x.ok}),mx=e.q,pl=e.k==="eq"?{t:e.p.t,l:e.p.l,s:e.p.s}:{m:e.key};
  h='<div class="win"><h2>'+inf.i+' '+esc(inf.n)+'</h2>'+mkDet(e.k,e.key,pl)+(mx>1?'<p>Cantidad (tienes '+mx+')<input class="mki" id="mkn" type="number" min="1" max="'+mx+'" value="'+mx+'"></p>':"")+'<p>Precio TOTAL en oro<input class="mki" id="mkp" type="number" min="0" step="1" placeholder="Cuánto pides"></p>'+(fr.length?'<p>¿Quién puede comprarlo?<select class="mki" id="mkd"><option value="">Todos los jugadores</option>'+fr.map(function(x){return '<option value="'+x.id+'">Solo '+esc(x.nick)+' (un amigo)</option>'}).join("")+'</select></p>':"")+'<div class="dim" id="mkpv"></div><div class="sumrow" style="justify-content:center"><button class="btn" data-k="ok">Poner a la venta</button><button class="btn" data-k="x">Cancelar</button></div></div>';
  o.innerHTML=h;
  var pv=function(){var p=Math.floor(+o.querySelector("#mkp").value||0),d=o.querySelector("#mkd"),t=!p?(d&&d.value?"Con precio 0 es un regalo: no recibes oro.":"Escribe un precio."):"Recibirás "+mkFmt(Math.floor(p*0.9))+" oro (comisión del 10 %: "+mkFmt(p-Math.floor(p*0.9))+").";o.querySelector("#mkpv").textContent=t};
  o.addEventListener("input",pv);o.addEventListener("change",pv);pv();
  o.addEventListener("click",function(ev){var b=ev.target.closest("button");if(!b){if(ev.target===o)o.remove();return}
   if(b.dataset.k==="x"){o.remove();return}
   var q=o.querySelector("#mkn")?Math.floor(+o.querySelector("#mkn").value):1,p=Math.floor(+o.querySelector("#mkp").value),d=o.querySelector("#mkd"),dv=d&&d.value?d.value:"",er=o.querySelector("#mkpv");
   if(!(q>=1&&q<=mx)){er.textContent="La cantidad tiene que estar entre 1 y "+mx+".";return}
   if(!(p>=0&&p<=999999999999)||(p===0&&!dv)){er.textContent=p===0?"Escribe un precio (con precio 0 solo puedes regalar a un amigo).":"Ese precio no vale.";return}
   o.remove();mkSell(e,q,p,dv)});
  document.body.appendChild(o);return}
 l=mkL.filter(function(x){return String(x.id)===id})[0]||mkMine.filter(function(x){return String(x.id)===id})[0];if(!l)return;
 inf=mkInfo(l.kind,l.key,l.payload)||{n:"Objeto de una versión nueva",i:"❔",r:-1};
 var mine=l.seller===CU.id,ok=mkOk(l.kind,l.key,l.qty,l.payload),can=!mine&&l.status==="active"&&ok&&(S.gil|0)>=l.price;
 h='<div class="win"><h2>'+inf.i+' '+esc(inf.n)+(l.qty>1?' ×'+l.qty:'')+'</h2>'+(ok?mkDet(l.kind,l.key,l.payload):'<p class="dim">Este objeto es de una versión más nueva: recarga la página.</p>')+'<p>'+(mine?"Tu anuncio":"Vendedor: <b>"+esc(l.seller_nick)+"</b>"+chTag(l.seller))+'<br>Precio: <b>'+(l.price?mkFmt(l.price)+" oro":"gratis (regalo)")+'</b>'+(mine&&l.status==="active"&&l.price?'<br><span class="dim">Si se vende, cobrarás '+mkFmt(Math.floor(l.price*0.9))+' oro.</span>':"")+'</p><div class="sumrow" style="justify-content:center">'+
  (mine?(l.status==="active"?'<button class="btn" data-k="cancel" style="border-color:#ff6a6a">Retirar anuncio</button>':""):'<button class="btn" data-k="rep" title="Reportar">🚩</button><button class="btn" data-k="buy"'+(can?"":" disabled")+'>'+(l.price?"Comprar por "+mkFmt(l.price):"Recoger")+'</button>')+'<button class="btn" data-k="x">Cerrar</button></div>'+(!mine&&ok&&(S.gil|0)<l.price?'<p class="dim">Te faltan '+mkFmt(l.price-(S.gil|0))+' oro.</p>':"")+'</div>';
 o.innerHTML=h;
 o.addEventListener("click",function(ev){var b=ev.target.closest("button");if(!b){if(ev.target===o)o.remove();return}var k=b.dataset.k;if(b.disabled)return;o.remove();if(k==="buy")mkBuy(l);else if(k==="cancel")mkCancel(l);else if(k==="rep")mkReport(l)});
 document.body.appendChild(o)}
function mkClick(e){var b=e.target.closest("[data-mk]");if(!b)return;var k=b.dataset.mk;
 if(k==="go")goPanel("save");else if(k==="fri")goPanel("fri");
 else if(!CU)return;
 else if(k==="collect")mkCollect();
 else if(k.indexOf("t:")===0){mkTab=k.slice(2);mkMsg="";mkRender()}
 else if(k.indexOf("k:")===0){mkK=k.slice(2);mkRender()}
 else if(k.indexOf("c:")===0){mkCat=k.slice(2);mkRender()}
 else if(k.indexOf("s:")===0)mkCard(+k.slice(2),true);
 else if(k.indexOf("b:")===0||k.indexOf("m:")===0)mkCard(k.slice(2),false)}
/* RANKING (2026-12-04, pendiente nº 27; SQL en docs/supabase_ranking.sql). Pestaña «Ranking» del grupo Social: dos listas, 🏔️ Etapa más alta (`profiles.best`) y 💪 Poder (`profiles.power` = `teamPow()`), top 50 más tu posición, con filtro «Solo mis amigos» y un interruptor para ocultarte (`profiles.oculto`). Las listas las da el servidor (`ranking_top`, `ranking_mi`), que ya quita bloqueados, ocultos y cuentas nuevas de menos de 24 h, y recorta las subidas demasiado rápidas. Tocar a alguien: si es amigo, su tarjeta de amigo; si no, una tarjeta con 👀 Personajes y equipo, 🐾 Mascotas y ➕ Añadir amigo (el perfil de quien sale en el ranking lo puede ver cualquiera). */
var rkK="best",rkAm=false,rkL=[],rkMe=null,rkErr="",rkLd=false,rkMsg="";
function rkVis(){var p=$("p-rank");return !!p&&!p.hidden}
function rkLoad(){if(!SB||!CU){rkUI();return}if(rkLd)return;rkLd=true;var k=rkK;rkErr="";rkUI();
 SB.rpc("ranking_top",{p_kind:k,p_amigos:rkAm}).then(function(a){if(a.error)throw a.error;if(k!==rkK){rkLd=false;return rkLoad()}rkL=a.data||[];return SB.rpc("ranking_mi",{p_kind:k})}).then(function(b){
  if(!b)return;if(b.error)throw b.error;var d=Array.isArray(b.data)?b.data[0]:b.data;rkMe=d||null;rkLd=false;rkUI()},function(e){rkLd=false;rkErr=String(e&&e.message||e);rkUI()})}
function rkUI(){var b=$("rkb");if(!b)return;var h,me=CU&&CU.id;
 if(!SB)h='<p class="dim">El ranking necesita la nube, y no está disponible ahora (sin conexión o bloqueada por el navegador).</p>';
 else if(!CU)h='<p class="dim">Para salir en el ranking entra con tu cuenta (Discord o Google) en la pestaña Partida.</p><div class="sumrow"><button class="btn" data-rk="go">Ir a Partida</button></div>';
 else if(frP===null)h='<p class="dim">Primero elige tu apodo en la pestaña Amigos: es el nombre con el que sales en el ranking.</p><div class="sumrow"><button class="btn" data-rk="fri">Ir a Amigos</button></div>';
 else{h='<div class="bgtabs"><button class="bgt'+(rkK==="best"?" on":"")+'" data-rk="k:best">🏔️ Etapa más alta</button><button class="bgt'+(rkK==="pow"?" on":"")+'" data-rk="k:pow">💪 Poder</button></div><div class="sumrow"><button class="btn'+(rkAm?" on":"")+'" data-rk="am">'+(rkAm?"✓ ":"")+'Solo mis amigos</button><button class="btn" data-rk="re">🔄 Actualizar</button></div>';
  if(rkErr)h+='<p>No se pudo cargar el ranking.</p><p class="dim">'+esc(rkErr)+'</p>';
  else if(rkLd&&!rkL.length)h+='<p class="dim">Cargando…</p>';
  else{var fid={};frL.forEach(function(x){if(x.ok)fid[x.id]=1});
   if(rkMe)h+='<div class="frr" style="border-color:var(--gold)"><span>'+(rkMe.oculto?'🙈 Estás oculto: nadie te ve en la lista.':(rkMe.pos?'Tu puesto: <b>#'+rkMe.pos+'</b> de '+rkMe.total:'Todavía no sales en la lista (las cuentas nuevas aparecen a las 24 h).'))+'</span><span><b>'+fmt(+rkMe.valor)+'</b></span></div>';
   h+=rkL.length?rkL.map(function(r){var mine=r.user_id===me,m=r.pos<=3?["🥇","🥈","🥉"][r.pos-1]:"#"+r.pos;return '<div class="frr tap'+(mine?" rkme":"")+'" data-rk="p:'+r.user_id+'"><span>'+m+' '+esc(r.nick)+chTag(r.user_id)+(fid[r.user_id]?' 🤝':'')+'</span><b>'+fmt(+r.valor)+'</b></div>'}).join(""):'<p class="dim">'+(rkAm?"Ninguno de tus amigos sale todavía.":"Todavía no hay nadie en el ranking.")+'</p>';
   h+='<div class="sumrow" style="justify-content:center"><button class="btn" data-rk="hide">'+(rkMe&&rkMe.oculto?"👁️ Volver a aparecer en el ranking":"🙈 Ocultarme del ranking")+'</button></div>'}}
 if(rkMsg&&CU)h+='<div class="dim">'+esc(rkMsg)+'</div>';
 b.innerHTML=h}
function rkCard(id){var r=rkL.filter(function(x){return x.user_id===id})[0];if(!r)return;
 if(frL.some(function(x){return x.id===id&&x.ok})){frCard(id);return}
 var o=document.createElement("div");o.className="ovl";
 o.innerHTML='<div class="win"><h2>'+esc(r.nick)+chTag(id)+'</h2><p>'+(rkK==="pow"?"💪 Poder <b>":"🏔️ Etapa más alta <b>")+fmt(+r.valor)+'</b> · Puesto #'+r.pos+'</p><div class="frm"><button class="btn" data-k="c">👀 Personajes y equipo</button><button class="btn" data-k="p">🐾 Mascotas</button>'+(id===CU.id?'':'<button class="btn" data-k="add">➕ Añadir amigo</button>')+'</div><div class="sumrow" style="justify-content:center"><button class="btn" data-k="x">Cerrar</button></div></div>';
 o.addEventListener("click",function(e){var b=e.target.closest("button");if(!b){if(e.target===o)o.remove();return}var k=b.dataset.k;o.remove();
  if(k==="c")frView(id,"c",r.nick);else if(k==="p")frView(id,"p",r.nick);
  else if(k==="add"){frReq(id,r.nick);rkMsg="✓ Solicitud enviada a "+r.nick+" (mira la pestaña Amigos).";rkUI()}});
 document.body.appendChild(o)}
function rkHide(){var v=!(rkMe&&rkMe.oculto);SB.from("profiles").update({oculto:v}).eq("user_id",CU.id).then(function(r){rkMsg=r.error?"No se pudo cambiar: "+r.error.message:(v?"🙈 Ya no sales en el ranking (tus amigos siguen viendo tu perfil).":"👁️ Vuelves a salir en el ranking.");rkLoad()},function(){rkMsg="Sin conexión con la nube.";rkUI()})}
function rkClick(e){var b=e.target.closest("[data-rk]");if(!b)return;var k=b.dataset.rk;
 if(k==="go")goPanel("save");else if(k==="fri")goPanel("fri");
 else if(!CU)return;
 else if(k.indexOf("k:")===0){rkK=k.slice(2);rkL=[];rkMsg="";rkLoad()}
 else if(k==="am"){rkAm=!rkAm;rkMsg="";rkL=[];rkLoad()}
 else if(k==="re"){rkMsg="";rkLoad()}
 else if(k==="hide")rkHide();
 else if(k.indexOf("p:")===0)rkCard(k.slice(2))}
/* PERFIL DE AMIGOS Y SUSURROS (2026-12-04, pedido del usuario: «chafardear a tu amigo al 100 %»; SQL en docs/supabase_social.sql). Tocar un amigo abre su tarjeta: 💬 Susurrar (mensajes privados solo entre amigos, en directo, con globito de no leídos), 👀 Personajes y equipo y 🐾 Mascotas. El perfil es una FOTO (`frSnap`) que el juego de cada uno calcula y sube a `profile_public` (la leen solo sus amigos): nivel y estadísticas de cada personaje, cada pieza equipada con su nivel y estadísticas, y las mascotas desbloqueadas con estrellas, nivel y si van equipadas. Son textos ya calculados, así que se ve igual aunque las versiones del juego sean distintas. */
var frPP={},frUn={},frCv=null,frWCh=null,frSn="";
function frUnT(){var n=0,k;for(k in frUn)n+=frUn[k];return n}
function frSnap(){var cs=[],ps=[];
 EQC.forEach(function(id){if(!S.own[id])return;var sx=stBreak(id),m=EQM(id),eq=[];
  SLOTS.forEach(function(sl){var p=m[sl[0]];if(p&&EQ[p.t])eq.push({s:sl[0],k:p.t,n:EQ[p.t][0],r:EQ[p.t][3],l:p.l,t:eqStat(p)})});
  cs.push({id:id,n:CH[id][0],lv:S.own[id].lv||1,a:Math.round(sx.a.tot),h:Math.round(sx.h.tot),d:Math.round(sx.d.tot),v:Math.round(sx.v.tot),c:Math.round(sx.c.tot),p:Math.round(sx.p.tot),sa:Math.round(sx.sa.tot),b:eqTxt(eqBonus(id)),eq:eq})});
 PKEYS.forEach(function(k){var o=S.pets[k];if(!o||!PETS[k])return;var s=petStars(k,o.n);if(s<1)return;var one=petOne(k);ps.push({k:k,s:s,lv:o.lv||1,e:S.petEq===k?1:0,p:petTxt(k,s,1),a:one.a,h:one.h})});
 return{v:1,stage:S.stage|0,best:S.best|0,hero:CH[26][0],cs:cs,ps:ps}}
function frUnLoad(){if(!SB||!CU)return;SB.from("whispers").select("from_id").eq("to_id",CU.id).eq("read",false).limit(300).then(function(r){if(r.error)return;frUn={};(r.data||[]).forEach(function(x){frUn[x.from_id]=(frUn[x.from_id]||0)+1});frUI();render()},function(){})}
function frWSub(){if(frWCh||!SB||!CU)return;var me=CU.id;
 frWCh=SB.channel("whispers-"+me.slice(0,8)).on("postgres_changes",{event:"INSERT",schema:"public",table:"whispers",filter:"to_id=eq."+me},function(p){var m=p.new;if(!m)return;
  if(frCv&&frCv.id===m.from_id){frCv.m.push(m);frCvDraw();SB.rpc("whisper_read",{p_from:m.from_id}).then(function(){},function(){})}
  else{frUn[m.from_id]=(frUn[m.from_id]||0)+1;var x=frL.filter(function(y){return y.id===m.from_id})[0];log("💬 Susurro de "+(x?x.nick:m.from_nick)+": "+m.msg);frUI();render()}}).subscribe()}
function frCvDraw(){if(!frCv)return;var l=$("wsl");if(!l)return;var me=CU.id,near=l.scrollHeight-l.scrollTop-l.clientHeight<60;
 l.innerHTML=frCv.m.length?frCv.m.map(function(m){var mi=m.from_id===me;return '<div class="chr'+(mi?" me":"")+'"><b>'+(mi?"Tú":esc(frCv.nick))+'</b> <span class="dim">'+chHora(m.created_at)+'</span><div>'+esc(m.msg)+'</div></div>'}).join(""):'<p class="dim">Todavía no os habéis susurrado. ¡Escribe el primero!</p>';
 var e=$("wse");if(e)e.textContent=frCv.err||"";if(near||frCv.first){l.scrollTop=l.scrollHeight;frCv.first=false}}
function frSendW(){var i=$("wsi"),v=i?(i.value||"").replace(/\s+/g," ").trim().slice(0,200):"";if(!v||!frCv||!frP||frCv.busy)return;frCv.busy=true;var c=frCv;
 SB.from("whispers").insert({from_nick:frP.nick,to_id:c.id,msg:v}).select("id,from_id,to_id,msg,created_at").then(function(r){c.busy=false;
  if(r.error){c.err=/Espera/.test(r.error.message)?"Espera un momento antes de enviar otro susurro.":/no permitido/.test(r.error.message)?"Ese mensaje contiene palabras no permitidas.":"No se pudo enviar: "+r.error.message;frCvDraw();return}
  c.err="";if(i)i.value="";var m=r.data&&r.data[0];if(m&&!c.m.some(function(x){return x.id===m.id}))c.m.push(m);c.first=true;frCvDraw()},function(){c.busy=false;c.err="Sin conexión con la nube.";frCvDraw()})}
function frWhisper(id){var x=frL.filter(function(y){return y.id===id})[0];if(!x||!CU)return;var me=CU.id,o=document.createElement("div");o.className="ovl";
 frCv={id:id,nick:x.nick,m:[],err:"",busy:false,first:true};
 o.innerHTML='<div class="win long"><h2>💬 '+esc(x.nick)+chTag(id)+'</h2><div class="chl" id="wsl" style="height:34vh"></div><div class="dim" id="wse"></div><div class="sumrow"><input class="mki" id="wsi" maxlength="200" placeholder="Susurro para '+esc(x.nick)+'" autocomplete="off"><button class="btn" data-w="send">Enviar</button></div><div class="sumrow" style="justify-content:center"><button class="btn" data-w="back">◀ Volver</button><button class="btn" data-w="x">Cerrar</button></div></div>';
 o.addEventListener("click",function(e){var b=e.target.closest("[data-w]");if(!b){if(e.target===o){o.remove();frCv=null}return}var k=b.dataset.w;if(k==="send"){frSendW();return}o.remove();frCv=null;if(k==="back")frCard(id)});
 o.addEventListener("keydown",function(e){if(e.key==="Enter"&&e.target.id==="wsi")frSendW()});
 document.body.appendChild(o);frCvDraw();
 SB.from("whispers").select("id,from_id,to_id,msg,created_at").or("and(from_id.eq."+me+",to_id.eq."+id+"),and(from_id.eq."+id+",to_id.eq."+me+")").order("id",{ascending:false}).limit(50).then(function(r){
  if(!frCv||frCv.id!==id)return;if(r.error){frCv.err="No se pudo leer: "+r.error.message;frCvDraw();return}
  var nw=frCv.m.filter(function(m){return !(r.data||[]).some(function(z){return z.id===m.id})});frCv.m=(r.data||[]).reverse().concat(nw);frCv.first=true;frCvDraw()},function(){});
 frUn[id]=0;SB.rpc("whisper_read",{p_from:id}).then(function(){frUI();render()},function(){})}
function frKey(p){if(p.k&&EQ[p.k])return p.k;return Object.keys(EQ).filter(function(k){return EQ[k][0]===p.n})[0]||null}
/* Muñeco del amigo: igual que el de la Mochila (`.doll`, `.slot`, `.sl-<hueco>`), pero con los datos de su foto; el icono sale de la tabla `EQ` de ESTE juego (nunca se pinta HTML que venga de otro jugador). */
function frDoll(c,sel){var h='<div class="doll"><img class="dfig'+(c.id===24?" vai":c.id===25?" ly":" fh")+'" alt="" src="'+(c.id===24?VIDLE[0]:c.id===25?LY.f[0]:HE.idle[0])+'"><div class="eqg">';
 SLOTS.forEach(function(sl){var p=c.eq.filter(function(q){return q.s===sl[0]})[0],k=p&&frKey(p),e=k&&EQ[k];
  h+='<button class="slot sl-'+sl[0]+(e?" full":"")+(sel===sl[0]?" on":"")+'" data-v="s:'+sl[0]+'"'+(p?' style="--c:var(--r'+(p.r|0)+')"':"")+'>'+(p?lvTag(p.l|0):"")+'<span class="ci">'+(e?e[2]:p?"❔":sl[2])+'</span><span class="cn">'+(p?esc(p.n):sl[1])+'</span></button>'});
 return h+'</div></div><div class="frr dim" id="frdt">'+frDet(c,sel)+'</div>'}
function frDet(c,sel){var p=sel&&c.eq.filter(function(q){return q.s===sel})[0],sl=SLOTS.filter(function(x){return x[0]===sel})[0];
 return p?'<span><b style="color:var(--r'+(p.r|0)+')">'+esc(p.n)+'</b> <span class="dim">Nv '+(p.l|0)+'</span><br>'+esc(p.t)+'</span>':(sl?'<span>'+sl[2]+' '+sl[1]+': vacío</span>':'<span>Toca una pieza para ver sus datos.</span>')}
function frView(id,kind,nick){var x=frL.filter(function(y){return y.id===id})[0]||(nick?{nick:nick}:null);if(!x||!CU)return;var o=document.createElement("div"),d=null,ci=0,sl="";o.className="ovl nospd";
 o.innerHTML='<div class="win long"><h2>'+esc(x.nick)+chTag(id)+'</h2><p class="dim">Cargando…</p></div>';
 function draw(){var h='<h2>'+esc(x.nick)+chTag(id)+'</h2>';
  if(!d){h+='<p class="dim">Todavía no hay datos de este jugador: tiene que abrir el juego con la versión nueva y haber entrado con su cuenta (y, si no es tu amigo, no estar oculto del ranking).</p>'}
  else{h+='<p class="dim">Etapa '+(d.stage|0)+' (máx. '+(d.best|0)+')</p><div class="bgtabs"><button class="bgt'+(kind==="c"?" on":"")+'" data-v="tc">👤 Personajes</button><button class="bgt'+(kind==="p"?" on":"")+'" data-v="tp">🐾 Mascotas</button></div>';
   if(kind==="c"){var cs=d.cs||[];if(ci>=cs.length)ci=0;
    if(!cs.length)h+='<p class="dim">No tiene personajes todavía.</p>';
    else{var c=cs[ci];h+='<div class="bgchips">'+cs.map(function(q,i){return '<button class="bgc'+(i===ci?" on":"")+'" data-v="c:'+i+'">'+esc(q.n.split(" ")[0])+'</button>'}).join("")+'</div>'+
     '<h3>'+esc(c.n)+' · Nv '+(c.lv|0)+'</h3><div class="frr dim"><span>⚔️ Ataque <b>'+fmt(c.a)+'</b> · ❤️ Vida <b>'+fmt(c.h)+'</b> · 🛡️ Defensa <b>'+fmt(c.d)+'</b><br>💨 Velocidad <b>'+fmt(c.v)+'</b> · 🎯 Crítico <b>'+c.p+'%</b> · 💥 Daño crít. <b>'+c.c+'%</b>'+(c.sa?' · 💗 Sanación <b>'+c.sa+'%</b>':"")+'</span></div>'+
     '<p class="dim">Bonificación del equipo: '+esc(c.b||"ninguna")+'</p>'+frDoll(c,sl)}}
   else{var ps=(d.ps||[]).filter(function(q){return PETS[q.k]}).sort(function(a,b){return (b.e|0)-(a.e|0)||b.s-a.s});
    h+=ps.length?'<p class="dim">Desbloqueadas: '+ps.length+'</p>'+ps.map(function(q){var P=PETS[q.k],i,st="";for(i=0;i<P.s.length;i++)st+=i<q.s?"★":"☆";
     return '<div class="frr'+(q.e?" tap":"")+'" style="'+(q.e?"border-color:var(--gold)":"")+'"><span style="display:flex;align-items:center;gap:8px">'+(EN[q.k]?'<img src="'+EN[q.k].i[0]+'" alt="" style="width:44px;height:44px;object-fit:contain">':"")+'<span><b>'+esc(P.n)+'</b> '+st+' <span class="dim">Nv '+(q.lv|0)+'</span>'+(q.e?' ⭐ <b>Equipada</b>':"")+'<br><small class="dim">'+esc(q.p||"")+((q.a||q.h)?" · Sub: "+(q.a?"+"+q.a+" ataque":"")+(q.a&&q.h?" y ":"")+(q.h?"+"+q.h+" vida":""):"")+'</small></span></span></div>'}).join(""):'<p class="dim">No tiene mascotas desbloqueadas.</p>'}}
  h+='<div class="sumrow" style="justify-content:center"><button class="btn" data-v="back">◀ Volver</button><button class="btn" data-v="x">Cerrar</button></div>';
  o.firstChild.innerHTML=h}
 o.addEventListener("click",function(e){var b=e.target.closest("[data-v]");if(!b){if(e.target===o)o.remove();return}var k=b.dataset.v;
  if(k==="x")o.remove();else if(k==="back"){o.remove();if(frL.some(function(y){return y.id===id}))frCard(id);else rkCard(id)}else if(k==="tc"){kind="c";draw()}else if(k==="tp"){kind="p";draw()}else if(k.indexOf("c:")===0){ci=+k.slice(2);sl="";draw()}
  else if(k.indexOf("s:")===0){sl=k.slice(2);var cc=((d&&d.cs)||[])[ci];o.querySelectorAll(".slot").forEach(function(x){x.classList.toggle("on",x.dataset.v==="s:"+sl)});var dt=o.querySelector("#frdt");if(cc&&dt)dt.innerHTML=frDet(cc,sl)}});
 document.body.appendChild(o);
 SB.from("profile_public").select("data").eq("user_id",id).maybeSingle().then(function(r){d=r.data&&r.data.data&&typeof r.data.data==="object"?r.data.data:null;draw()},function(){draw()})}
/* Funciones que usa el menú de la pantalla de inicio (script de index.html): ver docs/interfaz.md. */
window.CCtitulo={entrar:function(p){if(!SB)return false;save();SB.auth.signInWithOAuth({provider:p,options:{redirectTo:location.origin+location.pathname}});return true},sesion:function(){return CU?clName():""},codigo:svCode,leer:function(c){var o=svParse(c);return o?{stage:o.stage}:null},cargar:function(c){var o=svParse(c);if(!o)return false;S=o;save();try{sessionStorage.setItem("ccSkip","1")}catch(e){}location.reload();return true},nueva:resetAll};
function init(){
 load();S.gift=1;giftStart();clH=clHash(clStr());clT=S.t;buildShop();initNpc();initTut();aboutInit();buildFarm();initInv();$("tprev").onclick=function(){rtOff();var n=S.stage-1;
  if(S.stage>cp()&&cp()>=1){n=S.stage>cp()+1?cp()+1:cp();var pc=n===cp();askConfirm(pc?"¿Volver al punto de control?":"¿Volver al inicio del tramo?","¡Cuidado! Volverás a la etapa "+n+(pc?" (el último punto de control)":" (la primera después del punto de control, así no tienes que avanzar)")+" y perderás el avance de este tramo. ¿Seguro?","Sí, volver",function(){log(pc?"Vuelves al punto de control: etapa "+n+".":"Vuelves al inicio del tramo: etapa "+n+".");travel(n)});return}
  travel(n)};$("tnext").onclick=function(){rtOff();travel(S.stage+1)};$("stage").addEventListener("click",function(e){if(e.target.closest(".pw"))powShow()});$("tspd").onclick=function(){if(!fastOk()){log(INC?"En una incursión, la velocidad x2 se abre cuando la superas entera por primera vez.":"La velocidad x2 solo está en etapas libres (anteriores al último punto de control).");return}S.fast=!S.fast;render()};$("tloop").onclick=function(){if(RSEL)return;if(!canLoop()&&cp()>=1){loopAsk();return}if(!canLoop()){log("No puedes repetir esta etapa hasta superar el punto de control de la etapa "+nxc()+".");return}if(S.loop){if(S.lpR)rtOff();else S.loop=false;render();return}loopAsk()};$("rsok").onclick=rsDone;$("rsno").onclick=function(){RSEL=null;log("Elección del bucle cancelada.");render()};
 var away=Math.min((Date.now()-S.t)/1000,8*3600);
 initHP();spawn();fightRestore();
 afk(away);
 $("gtabs").addEventListener("click",function(e){var b=e.target.closest("button[data-g]");if(!b)return;var g=GROUPS.filter(function(x){return x[0]===b.dataset.g})[0],vs=g[3].filter(function(p){var t=tabEl(p);return t&&!t.hidden}),p=lastIn[g[0]],un=vs.filter(function(x){return !tabEl(x).classList.contains("lk")});if(un.length)vs=un;if(vs.indexOf(p)<0)p=vs[0];var gc=gcur();if(gc&&vs.indexOf(gc[0])>-1)p=gc[0];if(p)goPanel(p)});$("subtabs").addEventListener("click",function(e){var b=e.target.closest("button[data-p]");if(b)goPanel(b.dataset.p)});
 $("p-stats").addEventListener("click",stClick);$("p-sk").addEventListener("change",auChange);$("p-sk").addEventListener("click",skClick,false);$("p-sk").addEventListener("click",function(e){if(trMoved&&e.target.closest("#trv")){e.stopPropagation();e.preventDefault();trMoved=false}},true);$("p-sk").addEventListener("input",function(e){if(e.target.id==="trzr"){var v=$("trv");if(v){var rc=v.getBoundingClientRect();trZoomAt(e.target.value/100,rc.left+rc.width/2,rc.top+rc.height/2)}}});$("p-sk").addEventListener("pointerdown",trDown);window.addEventListener("pointermove",trMove);window.addEventListener("pointerup",trUp);window.addEventListener("pointercancel",trUp);$("p-sk").addEventListener("wheel",trWheel,{passive:false});$("p-mg").addEventListener("click",mgClick);$("p-craft").addEventListener("click",function(e){var t=e.target.closest("button[data-ct]"),u=e.target.closest("button[data-cs]"),b=e.target.closest("button[data-c]"),o=e.target.closest("button[data-co]"),f=e.target.closest("button[data-ci]"),gf=e.target.closest("button[data-go]"),sf=e.target.closest("button[data-sf]");if(sf){if(!sf.disabled)sealFuse(false)}else if(gf){goPanel(gf.dataset.go)}else if(o){crOpen=crOpen===o.dataset.co?"":o.dataset.co;crKey="";render()}else if(f){crInfo=crInfo===f.dataset.ci?"":f.dataset.ci;crKey="";render()}else if(t){crCat=t.dataset.ct;crSub="";crKey="";render()}else if(u){crSub=u.dataset.cs;crKey="";render()}else if(b&&!b.disabled)craft(b.dataset.c)});ST(skCheck,900);
 $("tabs").addEventListener("click",function(e){var b=e.target.closest(".tab");if(!b)return;
  if(b.classList.contains("lk")){lockMsg(b.dataset.p);return}
  if(b.dataset.p==="npc")S.npcSeen=1;if(b.dataset.p==="pet")S.petNew=0;if(b.dataset.p==="mkt"){mkMsg="";frPush();mkRender();mkLoad()}if(b.dataset.p==="chat"){chErr="";chUI();chLoad()}if(b.dataset.p==="rank"){rkMsg="";rkUI();rkLoad()}if(b.dataset.p==="fri"){if(frP)frMsg="";else frTried=0;frUI();frLoad()}
  document.querySelectorAll("#tabs .tab").forEach(function(x){x.setAttribute("aria-selected",x===b)});
  document.querySelectorAll(".panel").forEach(function(p){p.hidden=p.id!=="p-"+b.dataset.p});gdone(b.dataset.p);fitArena();chwShow();if(b.dataset.p==="chat"){chUnread=0;chwBadge()}render()});window.addEventListener("resize",fitArena);

 $("p-inc").addEventListener("click",function(e){var b=e.target.closest("button[data-inc]");if(b&&!b.disabled)incStart(b.dataset.inc,+b.dataset.d)});$("tinca").onclick=function(){askConfirm("¿Abandonar la incursión?","Se acaba esta incursión y la entrada de hoy se pierde. Te quedas con lo ganado hasta ahora.","Abandonar",function(){if(INC)incEnd(false,true)})};
 $("arena").addEventListener("pointerdown",critTap);
 var tm=$("team");tm.addEventListener("pointerdown",partyDown);tm.addEventListener("pointermove",partyMove);tm.addEventListener("pointerup",partyUp);tm.addEventListener("pointercancel",partyUp);tm.addEventListener("contextmenu",function(e){e.preventDefault()});
 $("petl").addEventListener("click",function(e){var b=e.target.closest("[data-pe]");if(b)return petEquip(b.dataset.pe);b=e.target.closest("[data-pi]");if(b)petInfo(b.dataset.pi)});
 document.addEventListener("click",function(e){var b=e.target.closest(".ovl [data-pe]");if(b)petEquip(b.dataset.pe)}); /* botón Equipar/Quitar de la ventana de detalle (petInfo) */
 /* Pestaña Pruebas (2026-12-04): ya NO se abre con 7 toques en el título (el repo es público, cualquiera lo veía; antes: S.dev). Solo sale en localhost o si tu cuenta de la nube está en la tabla `staff` (devOk). */
 $("sc").onclick=function(){if(S.cry>=3){S.cry-=3;S.tutSum=1;doPull(1)}};
 $("team").addEventListener("click",partyClick);$("cmd").addEventListener("click",cmdClick);
 /* Pulsar FUERA del menú de habilidades/objetos lo cierra (2026-12-04, pedido del usuario; antes solo con la ✕). En fase de captura para mirar el toque antes de que el menú se repinte. Tocar una carta del equipo no cierra: la gestiona partyClick. */
 document.addEventListener("click",function(e){if(cmdFor===null)return;var t=e.target;if(t.closest&&(t.closest("#cmd")||t.closest("#team")))return;closeCmd()},true);
 /* Tarjetas flotantes de la Mochila (equipar/quitar pieza, `#eqd.pop`) y del árbol de Habilidades (desbloquear nodo, `.skc`): también se cierran pulsando fuera (2026-12-04, pedido del usuario). Se dejan fuera los toques sobre la propia tarjeta, las piezas/huecos (cambian la selección) y, en el árbol, los botones y los nodos; tras arrastrar el árbol (`trMoved`) no cuenta. */
 document.addEventListener("click",function(e){var t=e.target;if(!t.closest)return;
  if(invSel&&(invSel.k==="bag"||invSel.k==="slot")&&!t.closest("#eqd,#eqg,#bgq")){invSel=null;renderInv();return}
  if(skNode!=="c"&&!trMoved&&!t.closest(".skc,#p-sk button,[data-n],[data-au]")){skNode="c";skKey="";render()}},true);
 $("auto").onclick=function(){if(!autoOk()){autoLockPop();return}S.auto=!S.auto;render()};
 $("svx").onclick=svExport;$("svi").onclick=svImport;clInit();
 $("ti").onclick=function(){Object.keys(ITEMS).forEach(function(k){S.items[k]=(S.items[k]||0)+5});log("+5 de cada objeto (prueba).");render()};
 $("ty").onclick=function(){team().forEach(function(id){if(alive(id))YB[id]=1});log("Barras amarillas llenas (prueba).");render()};
 $("tp").onclick=function(){team().forEach(function(id){if(alive(id))PSN[id]=true});log("Equipo envenenado (prueba).");render()};
 $("farmi").onclick=farmShow;
 $("tpe").onclick=function(){PKEYS.forEach(function(k){var o=S.pets[k]||(S.pets[k]={n:0,lv:1,xp:0});if(o.n<PETS[k].s[0])o.n=PETS[k].s[0]});if(!petEqd())S.petEq=PKEYS[0];S.petNew=1;initHP();log("🐾 Todas las mascotas desbloqueadas (prueba).");render()};
 $("tf").onclick=function(){JOBK.forEach(function(j){S.farm[j].store=FCAP});log("Almacenes de farmeo llenos (prueba).");render()};
 function tlvTxt(){return EQC.filter(function(id){return S.own[id]}).map(function(id){return shn(id)+" Nv "+(S.own[id].lv||1)}).join(" · ")}
 /* PRUEBAS · EQUIPO (2026-12-02): antes «+1 de cada pieza» llenaba la Mochila con TODO el juego; ahora sets completos por rareza (nivel mín o máx de la rareza, `RLV`) o una pieza suelta elegida. */
 var TRN=["⬜ Blanco","🟩 Verde","🟦 Azul","🟪 Morado","🟧 Legendario"];
 function tsetKeys(r){var ks=[];["casco","peto","piernas","botas","guantes","anillo","anillo","colgante","pendientes","arma","arma"].forEach(function(ty,i){var st=i===10,best=null;Object.keys(EQ).forEach(function(k){if(EQ[k][3]!==r||EQ[k][1]!==ty||!!WSTAFF[k]!==st)return;if(!best||EQ[k][4]>EQ[best][4])best=k});if(best)ks.push(best)});return ks}
 function tsetGive(r,mx){var ks=tsetKeys(r),l=RLV[r][mx?1:0];ks.forEach(function(k){S.bag.push(rollPiece(k,l))});log("🛡️ Set "+TRN[r].slice(3).toLowerCase()+" al nivel "+l+" ("+ks.length+" piezas) en la Mochila (prueba).");invKey="";S.tutEq=S.tutEq||0;save();render()}
 $("tsets").innerHTML=[1,2,3,4].map(function(r){return'<div class="sumrow"><button class="btn" data-ts="'+r+'" data-mx="0">'+TRN[r]+' · set completo Nv '+RLV[r][0]+'</button><button class="btn" data-ts="'+r+'" data-mx="1">'+TRN[r]+' · set completo Nv '+RLV[r][1]+'</button></div>'}).join("");
 $("tsets").addEventListener("click",function(e){var b=e.target.closest("button[data-ts]");if(b)tsetGive(+b.dataset.ts,b.dataset.mx==="1")});
 $("tpp").innerHTML=[0,1,2,3,4].map(function(r){return'<optgroup label="'+TRN[r]+'">'+Object.keys(EQ).filter(function(k){return EQ[k][3]===r}).map(function(k){return'<option value="'+k+'">'+EQ[k][2]+" "+EQ[k][0]+' (Nv '+EQ[k][4]+')</option>'}).join("")+'</optgroup>'}).join("");
 $("tpg").onclick=function(){var k=$("tpp").value,r=EQ[k][3],mx=$("tpl").value==="1",l=RLV[r][mx?1:0];S.bag.push(rollPiece(k,l));log("🛡️ "+EQ[k][0]+" Nv "+l+" en la Mochila (prueba).");invKey="";save();render()};
 $("tpc").onclick=function(){S.bag=[];Object.keys(S.eq).forEach(function(s){delete S.eq[s]});Object.keys(S.eqc||{}).forEach(function(c){S.eqc[c]={}});log("🗑️ Mochila y equipo vaciados (prueba).");invKey="";initHP();save();render()};
 [["tlu",1],["tld",-1]].forEach(function(b){$(b[0]).onclick=function(){Object.keys(S.own).forEach(function(id){var o=S.own[id];o.lv=Math.max(1,Math.min(LVMAX,(o.lv||1)+b[1]));o.xp=0});dirty=true;initHP();save();skKey="";mgKey="";log((b[1]>0?"+1":"−1")+" nivel a cada personaje (prueba): "+tlvTxt()+".");render()}});
 
 [].forEach.call(document.querySelectorAll(".gk"),function(b){b.onclick=function(){var k=b.dataset.gk;S.tutGem=S.tutGem===1?2:S.tutGem;if(k==="gem"){S.gs={};if(!S.gems.length)S.gems.push({u:++S.gnu,m:"reflejos"});S.tutGem=1;S.unl.mg=1;gemSeen=gemScr=false;skKey=invKey=mgKey="";log("Tutorial de la primera gema: se quitan las gemas equipadas (prueba).")}S.gq=[k];dirty=true;render()}});
 $("tua").onclick=function(){Object.keys(LKT).forEach(function(p){S.unl[LKT[p][0]]=1});S.tutBag=2;dirty=true;invKey="";log("Todos los menús desbloqueados (prueba).");render()};
 $("tul").onclick=function(){goPanel("battle");S.unl={};S.tutBag=0;bagAsked=false;dirty=true;invKey="";log("Menús bloqueados (prueba).");render()};
 /* Pruebas: materiales por grupos (MAT[k][3] = rareza), esquirlas y gemas. «Dame de todo» (tall) los junta con objetos, oro y cristales. */
 function tGive(f,n){MATK.forEach(function(k){if(f(k))S.mats[k]=(S.mats[k]||0)+n});dirty=true;invKey="";crKey="";skKey="";mgKey=""}
 var TG={tmf:["+50 de madera y mineral",function(){tGive(function(k){return k==="wood"||k==="ore"},50)}],
  tm:["+50 de cada material de enemigos",function(){tGive(function(k){return k!=="wood"&&k!=="ore"&&k!=="esquirla"&&MAT[k][3]<3},50)}],
  tmr:["+5 de cada material raro",function(){tGive(function(k){return MAT[k][3]>=3},5)}],
  tsh:["+50 esquirlas arcanas",function(){tGive(function(k){return k==="esquirla"},50)}],
  tge:["+1 gema de cada magia",function(){Object.keys(MG).forEach(function(m){S.gems.push({u:++S.gnu,m:m})});dirty=true;invKey="";skKey="";mgKey=""}]};
 Object.keys(TG).forEach(function(b){$(b).onclick=function(){TG[b][1]();save();log(TG[b][0]+" (prueba).");render()}});
 $("tall").onclick=function(){Object.keys(TG).forEach(function(b){TG[b][1]()});Object.keys(ITEMS).forEach(function(k){S.items[k]=(S.items[k]||0)+5});S.gil+=10000;S.cry+=10;save();log("🎁 Materiales, esquirlas, gemas, objetos, oro y cristales (prueba).");render()};
 $("tk").onclick=function(){var ids=team();if(ids.length){AH[ids[0]]=0;delete CQ[ids[0]];log(CH[ids[0]][0]+" ha caído (prueba).");render()}};
 if(!VAL_ON)$("tv").hidden=true;
 $("tv").onclick=function(){S.stage+=((5-S.stage%15)+15)%15;spawn();tHP=tstats().hp;log("Te acercas a Valerius.");render()};$("lv").onclick=function(){
 if(S.own[24]){delete S.own[24];S.team=S.team.filter(function(i){return i!==24});log("Valerius bloqueado (prueba).")}
 else{S.own[24]={n:1};addComp(24);banner(24)}
 dirty=true;arenaKey="";fitTeam();render()};
$("ln").onclick=function(){
  if(S.own[26]){delete S.own[26];S.team=S.team.filter(function(i){return i!==26});log(CH[26][0]+" bloqueado (prueba).")}
  else{S.own[26]={n:1};fixTeam();banner(26)}
  dirty=true;arenaKey="";fitTeam();render()};
  $("ly").onclick=function(){
  if(S.own[25]){delete S.own[25];S.team=S.team.filter(function(i){return i!==25});buffUntil=0;log("Lyra bloqueada (prueba).")}
  else{S.own[25]={n:1};addComp(25);giveStaff();banner(25)}
  dirty=true;arenaKey="";fitTeam();render()};
  function goStage(n){S.stage=Math.max(1,n);spawn();tHP=tstats().hp;log("Saltas a la etapa "+S.stage+" (prueba).");render()}
  $("gset").onclick=function(){var v=$("gon").value.trim(),n=Math.floor(+v);if(v===""||!isFinite(n)||n<0)return;S.gil=Math.min(n,Number.MAX_SAFE_INTEGER);log("Oro fijado a "+fmt(S.gil)+" (prueba).");save();render()};$("gon").onkeydown=function(e){if(e.key==="Enter")$("gset").onclick()};$("tg").onclick=function(){S.gil+=10000;log("+10.000 oro (prueba).");render()};$("tinr").onclick=function(){S.inc.n=0;S.inc.mx=0;S.inc.d=incDay();log("Entradas de incursión renovadas (prueba).");incKey="";render()};$("tpm").onclick=function(){S.mats.piedra_mejora=(S.mats.piedra_mejora||0)+10;log("+10 piedras de mejora (prueba).");render()};$("tc").onclick=function(){S.cry+=10;log("+10 cristales (prueba).");render()};
  (function(){var h="";for(var i=1;i<=FLMAX;i++)h+="<option value=\""+i+"\">Nivel de oficio "+i+"</option>";$("tfl").innerHTML=h})();
  $("tfg").onclick=function(){var j=$("tfj").value,n=+$("tfl").value;var f=fLv(26,j);f.lv=n;f.xp=0;dirty=true;save();log(JOBS[j].n+": nivel de oficio "+n+" para "+CH[26][0]+" (prueba).");render()};
  var TPRI={26:["a","c","pc","v","h","d"],24:["a","h","d","pc","c","v"],25:["a","h","d","v","pc","c"]}; /* prioridad de estadísticas del botón «Rellenar el árbol» (2026-12-02) */
  function tAuto(){Object.keys(S.own).forEach(function(k){var id=+k;if(!TRG[id])return;S.tr[id]=[];S.tq[id]=[];var N=TRG[id].N,ks=Object.keys(N).filter(function(n){return N[n].kind==="k"}),ch=1,p,c;while(ch){ch=0;var best=null,bc=1e9;ks.forEach(function(n){if(trHas(id,n))return;p=trPath(id,n);if(!p)return;c=0;p.forEach(function(m){c+=N[m].cost});if(c<=trPts(id)&&c<bc){bc=c;best=n}});if(best){trBuy(id,[best]);ch=1}}
   var pr=TPRI[id]||["a","h","d","pc","c","v"];ch=1;while(ch&&trPts(id)>0){ch=0;for(var q=0;q<pr.length&&!ch;q++){var bp=null;Object.keys(N).forEach(function(n){if(N[n].kind!=="s"||N[n].st!==pr[q]||trHas(id,n))return;var pp=trPath(id,n);if(pp&&pp.length<=trPts(id)&&(!bp||pp.length<bp.length))bp=pp});if(bp){bp.forEach(function(n){S.tr[id].push(n)});ch=1}}}});dirty=true;skKey="";mgKey="";initHP();save();log("Árbol de habilidades de todos rellenado según el nivel (prueba).");render()}
  $("tska").onclick=tAuto;
  function tstat(){if($("p-test").hidden)return;$("tst").innerHTML="📍 Etapa <b>"+S.stage+"</b> (mejor "+S.best+") · 💰 "+S.gil+" · 💎 "+S.cry+" · 🎒 "+S.bag.length+" piezas<br>"+tlvTxt()}
  setInterval(tstat,400);tstat();
  $("sm10").onclick=function(){goStage(S.stage-10)};$("sp10").onclick=function(){goStage(S.stage+10)};$("sgo").onclick=function(){var n=parseInt($("sn").value,10);if(n>0)goStage(n)};$("sn").onkeydown=function(e){if(e.key==="Enter")$("sgo").onclick()};$("sbest").onclick=function(){goStage(S.best||1)};
  [["tlmax",LVMAX],["tl1",1]].forEach(function(b){$(b[0]).onclick=function(){Object.keys(S.own).forEach(function(id){S.own[id].lv=b[1];S.own[id].xp=0});dirty=true;initHP();skKey="";mgKey="";save();log("Nivel de todos: "+b[1]+" (prueba).");tstat();render()}});
  $("sm").onclick=function(){goStage(S.stage-1)};$("sp").onclick=function(){goStage(S.stage+1)};$("s1st").onclick=function(){goStage(1)};$("s31").onclick=function(){goStage(31)};
  $("reset").onclick=function(){askConfirm("¿Borrar la partida?","Perderás todos tus personajes, objetos, mejoras, cristales y el progreso de etapas. Empezarás desde cero y no se puede deshacer."+(CU?" Como has entrado en la nube, en un minuto también se sustituirá la copia de la nube.":""),"Sí, borrar todo",resetAll)};
 if($("hren"))$("hren").onclick=function(){askName(false)};
 emoStart();
 render();healTick();if(!S.hero)askName(true);else ST0(cardTut,1500);
 var last=Date.now();
 setInterval(function(){var n=Date.now(),gap=(n-last)/1000,dt=Math.min(gap,5);last=n;try{if(gap>30||AFKT){ /* AUSENCIA: con la pestaña oculta el navegador solo despierta el juego cada rato; se SUMA todo y se cobra UNA vez al volver (2026-12-01: antes salía una ventana por cada despertar y se apilaban hasta dejar la pantalla negra) */
  AFKT+=gap>30?gap-5:gap;if(!document.hidden){var aw=AFKT;AFKT=0;afk(aw)}}else{tick(dt);farmTick()}fightSave()}catch(e){console.error(e)}render()},100);setInterval(function(){try{farmAnim()}catch(e){console.error(e)}},40);setInterval(save,15000);window.addEventListener("beforeunload",function(){save();fightSave(1)});window.addEventListener("pagehide",function(){save();fightSave(1)});
}
init();
})();
