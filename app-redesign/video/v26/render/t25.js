// Anteprime: fotogrammi singoli a tempi scelti, in render/t25/t<secondi>.png, piu' errori di caricamento.
// uso: node t25.js 1.0,9.5,30,63.5
const { launch } = require('./_browser');
(async()=>{const b=await launch();const pg=await b.newPage({viewport:{width:1600,height:1000},deviceScaleFactor:1.6});
 const errs=[];pg.on('requestfailed',r=>errs.push('FAIL '+r.url().split('/render/')[1]));pg.on('pageerror',e=>errs.push(e.message));pg.on('console',m=>{if(m.type()==='error')errs.push(m.text())});
 await pg.goto('file://'+__dirname+'/scene25.html');await pg.waitForTimeout(800);
 const ts=process.argv[2].split(',').map(Number); const fs=require('fs'); fs.mkdirSync(__dirname+'/t25',{recursive:true});
 for(const t of ts){ try{ await pg.evaluate(t=>render(t),t);}catch(e){errs.push('render '+t+': '+e.message);} await pg.evaluate(async()=>{await Promise.all([...document.images].map(im=>im.decode().catch(()=>{})));}); await pg.screenshot({path:__dirname+'/t25/t'+t.toFixed(2)+'.png'}); }
 console.log(errs.slice(0,10).join('\n')||'no errors'); await b.close();})();
