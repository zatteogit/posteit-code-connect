// Sonda delle ombre a terra: per ogni fotogramma (60 fps) registra posizione, larghezza e opacita' di ogni ombra.
// uso: node shprobe.js <scene.html> <out.json> <worker> <nworkers> [t0] [t1]
const path=require('path'); const { launch } = require(path.resolve(__dirname,'../render/_browser'));
(async()=>{const [scene,out,wk,nw,t0,t1]=process.argv.slice(2); const b=await launch();const pg=await b.newPage({viewport:{width:1600,height:1000}});
 await pg.goto('file://'+path.resolve(scene));await pg.waitForTimeout(800);
 const T=await pg.evaluate(()=>window.TEND); const a=Math.round((+t0||0)*60), z=Math.round((t1!=null?+t1:T)*60); const res={};
 for(let i=a+ +wk;i<z;i+= +nw){ res[i]=await pg.evaluate(t=>{render(t); const els=[document.getElementById('floor'),document.getElementById('floor2'),...document.querySelectorAll('#d3floor>div,#flatfl>div,#endfl>div')];
   return els.map(e=>{const o=+e.style.opacity||0; return o>0.001?[+(parseFloat(e.style.left)||0).toFixed(2),+(parseFloat(e.style.width)||0).toFixed(2),+(parseFloat(e.style.top)||0).toFixed(2),o]:null;});}, i/60); }
 require('fs').writeFileSync(out+'.'+wk,JSON.stringify(res)); await b.close();})();
