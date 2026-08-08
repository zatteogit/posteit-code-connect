import { chromium } from 'playwright-core';
const EXE='/opt/pw-browsers/chromium-1194/chrome-linux/chrome';
const P={'serv-online-pagamenti':'__r27.html','appuntamenti-home':'__r00.html','milano-cortina':'__r37.html','hub-indice':'__r15.html','posteid':'__r17.html'};
const b=await chromium.launch({executablePath:EXE,args:['--no-sandbox']});
const ctx=await b.newContext({viewport:{width:1334,height:1200}});
for(const [n,f] of Object.entries(P)){
  const pg=await ctx.newPage();
  await pg.goto('http://localhost:8077/'+f,{waitUntil:'load'});
  await pg.waitForTimeout(700);
  await pg.evaluate(()=>{window.scrollTo(0,0);});
  await pg.screenshot({path:`/home/user/posteit-code-connect/scratchpad/kit9-${n}-1334.png`, fullPage:true});
  await pg.close();
}
await b.close(); console.log('ok');
