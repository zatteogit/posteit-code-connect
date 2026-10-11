// Registra, fotogramma per fotogramma a 60 fps, il rettangolo grezzo dei dispositivi 3D usato per le ombre a terra.
// uso: node shrec24.js <worker> <nworkers>   ->  shrec24_<worker>.json
// (in origine 4 worker: 0..3). Da questi file si ricavava, smussando nel tempo, shtab24.json (vedi LEGGIMI).
const { launch } = require('./_browser');
(async()=>{const b=await launch();const pg=await b.newPage({viewport:{width:1600,height:1000}});
 await pg.goto('file://'+__dirname+'/scene24.html');await pg.waitForTimeout(800);
 const wk=+process.argv[2], nw=+process.argv[3], fps=60; const N=Math.round(74.5*fps); const out={};
 for(let i=wk;i<=N;i+=nw){ out[i]=await pg.evaluate(t=>{window.SHREC={}; render(t); return window.SHREC;}, i/fps); }
 require('fs').writeFileSync(__dirname+'/shrec24_'+wk+'.json',JSON.stringify(out)); await b.close();})();
