// Ingrandimento della P a dsf 4 in apertura/chiusura. uso: node pzoom.js t1,t2  -> check/pz_<t>.png
const path=require('path'); const { launch } = require(path.resolve(__dirname,'../render/_browser'));
(async()=>{const b=await launch();const pg=await b.newPage({viewport:{width:1600,height:1000},deviceScaleFactor:4});
 await pg.goto('file://'+path.resolve(__dirname,'../render/scene26.html'));await pg.waitForTimeout(800);
 for(const t of process.argv[2].split(',').map(Number)){ await pg.evaluate(t=>render(t),t); await pg.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r))));
  await pg.screenshot({path:path.resolve(__dirname,'../check/pz_'+t+'.png'),clip:{x:690,y:330,width:260,height:260}}); }
 await b.close();})();
