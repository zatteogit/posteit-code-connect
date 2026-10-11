// Render di una passata, fotogramma per fotogramma (PNG 2560x1600 a dsf 1.6).
// uso: node rec25.js <cartella_out> <worker> <nworkers> [fps] [dsf] [maxframes]
//   env SCENE (default scene25.html), PASS (bg | dev | top; vuoto = tutto insieme),
//       START / END (opzionali: solo i fotogrammi START <= i < END), LIST (file con un indice per riga: solo quelli, sovrascrivendo)
// v25: dopo render(t) si aspettano due requestAnimationFrame prima dello screenshot. Senza, a dsf 1.6 Chromium
// fotografava a volte il fotogramma prima di aver rasterizzato lo strato dell'ombra a terra: l'ombra spariva per un
// fotogramma (le «ombre lampeggianti» della v24, ~5% dei fotogrammi nella posa a tenda).
const path=require('path'), fs=require('fs');
const { launch } = require('./_browser');
const ROOT=path.resolve(__dirname,'..');
const out=path.resolve(ROOT,process.argv[2]), wk=+process.argv[3], nw=+process.argv[4], fps=+(process.argv[5]||60), dsf=+(process.argv[6]||1.6), maxf=+(process.argv[7]||1e9);
const START=process.env.START?+process.env.START:0, END=process.env.END?+process.env.END:Infinity;
const LIST=process.env.LIST?fs.readFileSync(process.env.LIST,'utf8').split(/\s+/).filter(Boolean).map(Number):null;
(async()=>{
 fs.mkdirSync(out,{recursive:true});
 const b=await launch(); const pg=await b.newPage({viewport:{width:1600,height:1000},deviceScaleFactor:dsf});
 await pg.goto('file://'+__dirname+'/'+(process.env.SCENE||'scene25.html')+(process.env.PASS?'?pass='+process.env.PASS:'')); await pg.waitForTimeout(1500);
 const dur=await pg.evaluate(()=>window.TEND); const N=Math.min(maxf,Math.round(fps*dur),END);
 const idx=LIST?LIST.filter((v,k)=>k%nw===wk):[...Array(N).keys()].filter(i=>i%nw===wk&&i>=START);
 for(const i of idx){ const f=out+'/f'+String(i).padStart(5,'0')+'.png'; if(!LIST&&fs.existsSync(f)) continue;
  await pg.evaluate(t=>render(t), i/fps); await pg.evaluate(async()=>{await Promise.all([...document.images].map(im=>im.decode().catch(()=>{})));});
  await pg.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r))));
  await pg.screenshot({path:f+'.tmp.png',omitBackground:!!process.env.PASS}); fs.renameSync(f+'.tmp.png',f); }
 await b.close();
})();
