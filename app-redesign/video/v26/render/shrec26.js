// Registra a 60 fps il rettangolo grezzo dei dispositivi 3D (per le ombre a terra) nel tempo v25.
// uso: node shrec26.js <worker> <nworkers> <t0> <t1>  ->  shrec26_<worker>.json   (poi tools/shsmooth26.py)
const { launch } = require('./_browser');
(async()=>{const b=await launch();const pg=await b.newPage({viewport:{width:1600,height:1000}});
 await pg.goto('file://'+__dirname+'/scene26.html');await pg.waitForTimeout(800);
 const wk=+process.argv[2], nw=+process.argv[3], fps=60; const a=Math.round(+process.argv[4]*fps), z=Math.round(+process.argv[5]*fps); const out={};
 for(let i=a+wk;i<=z;i+=nw){ out[i]=await pg.evaluate(t=>{window.SHREC={}; render(t); const r=window.SHREC; window.SHREC=null; return r;}, i/fps); }
 require('fs').writeFileSync(__dirname+'/shrec26_'+wk+'.json',JSON.stringify(out)); await b.close();})();
