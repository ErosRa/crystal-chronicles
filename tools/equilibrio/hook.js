// Gancho de Claude Code (se pasa solo tras editar archivos): si se ha tocado src/game.js, corre comprobar.js y, SOLO si el simulador
// quedó desfasado, avisa a Claude con la lista de diferencias (exit 2 = el aviso le llega). Si todo coincide no dice nada (no gasta tokens).
'use strict';
var cp=require('child_process'),buf='';
process.stdin.on('data',function(d){buf+=d}).on('end',function(){
 var f='';try{var j=JSON.parse(buf);f=(j.tool_input&&(j.tool_input.file_path||j.tool_input.path))||''}catch(e){}
 if(!/src[\\/]game\.js$/.test(f))process.exit(0);
 var r=cp.spawnSync('node',[__dirname+'/comprobar.js'],{encoding:'utf8',timeout:60000});
 if(r.status===0)process.exit(0);
 var out=(r.stdout||'')+(r.stderr||'');
 process.stderr.write('AVISO: tras tocar game.js el SIMULADOR ha quedado desfasado. Copia el cambio a tools/equilibrio (core.js, prog.js o tree.js) y vuelve a pasar `node tools/equilibrio/comprobar.js` hasta que diga OK. No lo dejes para después.\n'+out.slice(0,3000)+'\n');
 process.exit(2)});
