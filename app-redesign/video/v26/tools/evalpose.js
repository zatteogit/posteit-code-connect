// Stampa campi della posa a tempi scelti. uso: node evalpose.js <scene.html> "<espressione JS su P>" t1,t2,...
const path=require('path'); const { launch } = require(path.resolve(__dirname,'../render/_browser'));
(async()=>{const b=await launch();const pg=await b.newPage({viewport:{width:1600,height:1000}});
 await pg.goto('file://'+path.resolve(process.argv[2]));await pg.waitForTimeout(600);
 const r=await pg.evaluate(([ex,ts])=>ts.split(',').map(Number).map(t=>{const P=poseAt(t);return t+': '+JSON.stringify(eval(ex));}).join('\n'),[process.argv[3],process.argv[4]]);
 console.log(r); await b.close();})();
