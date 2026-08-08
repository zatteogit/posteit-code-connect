import { chromium } from 'playwright-core';
const b = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium-1194/chrome-linux/chrome' });
const ctx = await b.newContext({ viewport:{width:1200,height:1000}, deviceScaleFactor:1 });
const page = await ctx.newPage();
const R = 'n=>{const r=n.getBoundingClientRect();const c=getComputedStyle(n);return {cls:(n.className||"").toString().slice(0,60),tag:n.tagName,x:+r.x.toFixed(1),y:+r.y.toFixed(1),w:+r.width.toFixed(1),h:+r.height.toFixed(1),fs:c.fontSize,lh:c.lineHeight,fw:c.fontWeight,col:c.color,bg:c.backgroundColor,mt:c.marginTop,mb:c.marginBottom,pt:c.paddingTop,pb:c.paddingBottom}}';
const out = {};
for (const [name, sels] of [
 ['glossario', ['#content-main .form-searchbar','#content-main .form-control','#content-main .default-nav-tabs-container','#content-main ul.nav-tabs','#content-main ul.nav-tabs li.active a','#tab-f > .row','#tab-f .panel-cards','#tab-f .panel-wrap','#tab-f .cards-text-heading','#tab-f .cards-content p','#tab-f .show-more','#content-main .row.row-space']],
 ['documentale', ['.main-pills-basic','.form-searchbar','.default-nav-tabs-container','ul.nav-tabs','ul.nav-tabs li.active a','#tab-x03 h2','#accordion-doc','#accordion-doc > .panel','#accordion-doc .panel-heading','#accordion-doc .accordion-toggle','#collapse01 .panel-body','#collapse01 .box-editable-area p','#collapse01 ul.list-file','#collapse01 li.list-file-pdf','#collapse01 .box-rack','#collapse01 .show-more']],
 ['approfondimento', ['#content-main .main-pills','#content-main .main-pills-wrap','.box-editable-area','.box-editable-area > h2','.box-editable-area > p','.box-editable-area > h3','figure.figure-table','figure.figure-table figcaption','figure .table-wrap','figure table','figure thead th','figure tbody td','main > .content:last-of-type .main-pills']]
]) {
  await page.goto(`http://localhost:8077/__render_${name}.html`, {waitUntil:'networkidle'});
  await page.waitForTimeout(800);
  out[name] = {};
  for (const s of sels) {
    out[name][s] = await page.$$eval(s, (ns, fn) => ns.slice(0,4).map(eval(fn)), R).catch(e=>'ERR');
  }
}
await b.close();
console.log(JSON.stringify(out,null,1));
