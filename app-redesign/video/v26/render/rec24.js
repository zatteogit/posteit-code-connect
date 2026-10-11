// Render di una passata, fotogramma per fotogramma (PNG 2560x1600 a dsf 1.6).
// uso: node rec24.js <cartella_out> <worker> <nworkers> [fps] [dsf] [maxframes]
//   env SCENE (default scene24.html), PASS (bg | dev | top; vuoto = tutto insieme),
//       START / END (opzionali: solo i fotogrammi START <= i < END, per prove parziali)
// <cartella_out> e' relativa alla radice del pacchetto (es. frames/fr24b).
// I fotogrammi gia' presenti vengono saltati: si puo' interrompere e riprendere.
const path=require('path'), fs=require('fs');
const { launch } = require('./_browser');
const ROOT=path.resolve(__dirname,'..');
const out=path.resolve(ROOT,process.argv[2]), wk=+process.argv[3], nw=+process.argv[4], fps=+(process.argv[5]||60), dsf=+(process.argv[6]||1.6), maxf=+(process.argv[7]||1e9);
const START=process.env.START?+process.env.START:0, END=process.env.END?+process.env.END:Infinity;
(async()=>{
 fs.mkdirSync(out,{recursive:true});
 const b=await launch(); const pg=await b.newPage({viewport:{width:1600,height:1000},deviceScaleFactor:dsf});
 await pg.goto('file://'+__dirname+'/'+(process.env.SCENE||'scene24.html')+(process.env.PASS?'?pass='+process.env.PASS:'')); await pg.waitForTimeout(1200);
 const dur=await pg.evaluate(()=>window.TEND); const N=Math.min(maxf,Math.round(fps*dur),END);
 for(let i=wk;i<N;i+=nw){ if(i<START) continue; const f=out+'/f'+String(i).padStart(5,'0')+'.png'; if(fs.existsSync(f)) continue;
  await pg.evaluate(t=>render(t), i/fps); await pg.evaluate(async()=>{await Promise.all([...document.images].map(im=>im.decode().catch(()=>{})));});
  await pg.screenshot({path:f+'.tmp.png',omitBackground:!!process.env.PASS}); fs.renameSync(f+'.tmp.png',f); }
 await b.close();
})();
