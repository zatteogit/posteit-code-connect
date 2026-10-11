const path=require('path'); const { launch } = require(path.resolve(__dirname,'../render/_browser'));
(async()=>{const b=await launch();const pg=await b.newPage({viewport:{width:1600,height:1000},deviceScaleFactor:4});
 await pg.goto('file://'+path.resolve(__dirname,'../render/scene26.html'));await pg.waitForTimeout(800);
 for(const wv of [25,29.61]){ await pg.evaluate(w=>{render(113.5); ENDP.mk.style.width=w+'px';},wv); await pg.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r))));
  await pg.screenshot({path:path.resolve(__dirname,'../check/pzw_'+wv+'.png'),clip:{x:690,y:330,width:260,height:260}}); }
 const info=await pg.evaluate(()=>{render(113.5);const r=ENDP.mk.getBoundingClientRect(), i=ENDP.mk.querySelector('img').getBoundingClientRect(); return {mk:[r.left,r.width], img:[i.left,i.width], mkw:ENDP.mk.style.width, ov:getComputedStyle(ENDP.mk).overflow};});
 console.log(JSON.stringify(info)); await b.close();})();
