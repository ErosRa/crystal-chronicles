/* Genera docs/supabase_claves_mercado.sql: la lista de piezas, materiales, objetos y gemas que EXISTEN en el juego, para que el servidor
   (tabla market_keys, ver docs/supabase_antitrampas.sql) deje venderlas en el mercado. Ejecutar con: node tools/claves_mercado.js
   Carga src/sprites.js y src/game.js en un `vm` con un `document` falso hasta la función mkInfo y vuelca EQ, RLV, NST, MAT, ITEMS y MG.
   Si falla con «no se encuentra mkInfo», es que se renombró esa función: poner otra ancla (cualquier función que esté tras las tablas). */
var fs=require('fs'),vm=require('vm'),path=require('path'),root=path.join(__dirname,'..');
var src=fs.readFileSync(path.join(root,'src/game.js'),'utf8'),i=src.indexOf('function mkInfo(');
if(i<0)throw new Error('no se encuentra mkInfo');
src=src.slice(0,i)+'globalThis.__T={EQ:EQ,RLV:RLV,NST:NST,MAT:MAT,ITEMS:ITEMS,MG:MG};throw new Error("STOP");'+src.slice(i);
function P(){return new Proxy(function(){},{get:function(t,k){if(k===Symbol.toPrimitive)return function(){return 0};if(k==='length')return 0;if(k==='then')return undefined;return P()},apply:function(){return P()},construct:function(){return P()},set:function(){return true}})}
var ctx={console:console,document:P(),window:P(),navigator:P(),location:{hostname:'x',search:'',hash:''},localStorage:{getItem:function(){return null},setItem:function(){},removeItem:function(){}},setTimeout:function(){return 0},setInterval:function(){return 0},requestAnimationFrame:function(){return 0},Image:function(){return P()},Audio:function(){return P()},matchMedia:function(){return P()}};
ctx.globalThis=ctx;vm.createContext(ctx);
try{vm.runInContext(fs.readFileSync(path.join(root,'src/sprites.js'),'utf8'),ctx);vm.runInContext(src,ctx)}catch(e){if(e.message!=='STOP')throw e}
var T=ctx.__T;if(!T)throw new Error('no se pudieron leer las tablas');
var rows=[],q=function(s){return "'"+String(s).replace(/'/g,"''")+"'"};
Object.keys(T.EQ).forEach(function(k){var r=T.EQ[k][3],l=T.RLV[r];rows.push("('eq',"+q(k)+","+r+","+l[0]+","+l[1]+","+(T.NST[r]-1)+")")});
Object.keys(T.MAT).forEach(function(k){rows.push("('mat',"+q(k)+",null,null,null,null)")});
Object.keys(T.ITEMS).forEach(function(k){rows.push("('item',"+q(k)+",null,null,null,null)")});
Object.keys(T.MG).forEach(function(k){rows.push("('gem',"+q(k)+",null,null,null,null)")});
var out="-- CLAVES DEL MERCADO (generado por tools/claves_mercado.js; NO editar a mano). Pegar ENTERO en Supabase > SQL Editor > Run cada vez que se añadan piezas, materiales, objetos o magias nuevas al juego.\n-- Necesita supabase_antitrampas.sql. Se puede ejecutar más de una vez.\ninsert into public.market_keys (kind, key, rar, lmin, lmax, nst) values\n  "+rows.join(",\n  ")+"\non conflict (kind, key) do update set rar = excluded.rar, lmin = excluded.lmin, lmax = excluded.lmax, nst = excluded.nst;\n";
fs.writeFileSync(path.join(root,'docs/supabase_claves_mercado.sql'),out);console.log(rows.length+' claves escritas en docs/supabase_claves_mercado.sql');
