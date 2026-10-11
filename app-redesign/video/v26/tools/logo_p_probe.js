const path=require('path'); const { launch } = require(path.resolve(__dirname,'../render/_browser'));
(async()=>{const b=await launch();const pg=await b.newPage({viewport:{width:2600,height:600}});
 await pg.goto('file://'+path.resolve(__dirname,'../check/logo_p.html'));
 await pg.waitForTimeout(500); await pg.screenshot({path:path.resolve(__dirname,'../check/logo_p_big.png')}); await b.close();})();
