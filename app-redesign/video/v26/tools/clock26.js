// Taratura della posa «orologio 17:55» del flip: misura in proiezione la direzione delle due meta' (lancette).
// uso: node clock26.js rx ry fold rz [t]   -> angoli in gradi in senso orario da ore 12
const path=require('path'); const { launch } = require(path.resolve(__dirname,'../render/_browser'));
(async()=>{const [rx,ry,fold,rz,t]=process.argv.slice(2).map(Number); const b=await launch();const pg=await b.newPage({viewport:{width:1600,height:1000}});
 await pg.goto('file://'+path.resolve(__dirname,'../render/scene26.html'));await pg.waitForTimeout(600);
 const r=await pg.evaluate(([rx,ry,fold,rz,t])=>{ Object.assign(CLOCK,{rx,ry,fold,rz}); render(t||84);
  const F=FLIP, d=F.d, L=F.L; const mk=(par,x,y)=>{const m=document.createElement('div');m.style.cssText='position:absolute;left:'+x+'px;top:'+y+'px;width:1px;height:1px';par.appendChild(m);return m;};
  // marcatori: cerniera e bordo lontano al centro di ciascuna meta' (sulla faccia schermo)
  const topFace=F.top.querySelector('.face'), botFace=[...F.root.querySelectorAll('.face')].find(e=>!F.top.contains(e));
  const h1=mk(botFace,d.bw/2,0), b1=mk(botFace,d.bw/2,L), h2=mk(topFace,d.bw/2,L), t2=mk(topFace,d.bw/2,0);
  const c=e=>{const q=e.getBoundingClientRect();return [q.left,q.top];};
  const ang=(a,b)=>{const dx=b[0]-a[0],dy=b[1]-a[1]; return (Math.atan2(dx,-dy)*180/Math.PI+360)%360;};
  const H=c(h1), out={hinge:H.map(v=>+v.toFixed(1)), hour_bottom:+ang(c(h1),c(b1)).toFixed(1), minute_top:+ang(c(h2),c(t2)).toFixed(1), lenB:+Math.hypot(c(b1)[0]-H[0],c(b1)[1]-H[1]).toFixed(0), lenT:+Math.hypot(c(t2)[0]-c(h2)[0],c(t2)[1]-c(h2)[1]).toFixed(0)};
  [h1,b1,h2,t2].forEach(m=>m.remove()); return out;},[rx,ry,fold,rz,t]);
 console.log(JSON.stringify(r)); await b.close();})();
