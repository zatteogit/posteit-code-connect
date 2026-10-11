// Campiona a 30 fps i parametri "piatti" della scena (alone, testi, fondo giallo...) in bake25.json,
// che serve solo a after_effects/gen_jsx24.py per generare i keyframe del progetto AE.
const { launch } = require('./_browser');
(async()=>{const b=await launch();const pg=await b.newPage({viewport:{width:1600,height:1000}});
 await pg.goto('file://'+__dirname+'/scene25.html'); await pg.waitForTimeout(800);
 const res=await pg.evaluate(()=>{const out=[];const fps=30;const N=Math.round(TEND*fps);const r4=v=>+(v||0).toFixed(4);
  for(let i=0;i<=N;i++){const t=i/fps;const P=poseAt(t);const A=THEMES[P.k],B=THEMES[P.k2==null?P.k:P.k2];const gc=hexmix(A.g,B.g,P.gp||0);
   out.push({t,glow:r4(P.glow),gc,tag:r4(P.tag),tagY:P.tagY==null?44:P.tagY,tagS:+(P.tagS||1).toFixed(4),intro:r4(P.intro),ic0:r4(P.ic0),ic0S:+(P.ic0S||1).toFixed(4),t1:r4(P.t1),t1Y:+(P.t1Y||455).toFixed(2),endBg:r4(P.endBg),endBgW:+(P.endBgW==null?1:P.endBgW).toFixed(4)});}
  return out;});
 require('fs').writeFileSync(__dirname+'/bake25.json',JSON.stringify(res)); console.log(res.length);
 await b.close();})();
