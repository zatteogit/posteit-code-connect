// Elenca i tempi (v25) degli eventi di schermo: inizio di ogni tocco e di ogni transizione di pagina, per l'audio.
// uso: node eventi25.js  -> stampa JSON {taps:[[t,chi],...], pages:[[t,chi],...]}
const path=require('path'); const { launch } = require(path.resolve(__dirname,'../render/_browser'));
(async()=>{const b=await launch();const pg=await b.newPage({viewport:{width:1600,height:1000}});
 await pg.goto('file://'+path.resolve(__dirname,'../render/scene26.html'));await pg.waitForTimeout(800);
 const r=await pg.evaluate(()=>{const taps=[],pages=[];const last={};
  for(let i=0;i<Math.round(TEND*60);i++){const w=i/60;const P=poseAt(w);const fl=[];
   for(const k in (P.B||{})) fl.push(['B.'+k,P.B[k].F]); if(P.F) fl.push(['flip',P.F.F]); for(const k in (P.FL||{})) fl.push(['FL.'+k,P.FL[k].F]);
   for(const [k,F] of fl){ if(!F) continue; const a=F.tap?F.tap.a:0, p=F.p||0; const L=last[k]||{a:0,p:0};
    if(a>0&&L.a===0) taps.push([+w.toFixed(3),k]); if(p>0&&L.p===0) pages.push([+w.toFixed(3),k]); last[k]={a,p}; }
   for(const k in last) if(!fl.find(x=>x[0]===k)) last[k]={a:0,p:0}; }
  return {taps,pages};});
 console.log(JSON.stringify(r)); await b.close();})();
