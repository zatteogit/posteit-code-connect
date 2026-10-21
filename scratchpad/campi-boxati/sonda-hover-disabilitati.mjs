import { createRequire } from 'module'; const require = createRequire(import.meta.url);
const { chromium } = require('playwright'); import { trovaChromium } from '/home/user/posteit-code-connect/tools/gate/chromium.mjs';
const b = await chromium.launch({ executablePath: trovaChromium() });
for (const scuro of [false, true]) {
const p = await b.newPage({ viewport: { width: 1024, height: 900 } });
await p.goto('http://localhost:8091/prova.html', { waitUntil: 'domcontentloaded' }); await p.waitForTimeout(1200);
if (scuro) await p.evaluate(() => document.body.classList.add('tema-scuro'));
const n = await p.evaluate(() => { const L = [...document.querySelectorAll('.form-ui-boxed :is(button, a, label, input, select, textarea, [role=combobox], .lever)')].filter(e => {
  const r = e.getBoundingClientRect(); if (!r.width) return false;
  return e.matches(':disabled, [aria-disabled=true]') || e.closest('.disabled, fieldset:disabled, .toggles-disabled, [aria-disabled=true]'); });
  L.forEach((e, i) => e.setAttribute('data-sonda-dis', i)); return L.length; });
const firma = async (i) => p.evaluate((i) => { const e = document.querySelector(`[data-sonda-dis="${i}"]`); const g = e.closest('.form-group, fieldset, .toggles, label') || e;
  const all = [g, ...g.querySelectorAll('*')]; return all.map(x => { const c = getComputedStyle(x); return [c.color, c.backgroundColor, c.borderColor, c.boxShadow, c.textDecorationLine, c.cursor, c.fill].join('|'); }).join('#'); }, i);
const bad = [];
for (let i = 0; i < n; i++) { await p.mouse.move(0, 0); const loc = p.locator(`[data-sonda-dis="${i}"]`); await loc.scrollIntoViewIfNeeded();
  const a = await firma(i); await loc.hover({ force: true }); await p.waitForTimeout(250); const c = await firma(i);
  if (a !== c) bad.push(await p.evaluate((i) => { const e = document.querySelector(`[data-sonda-dis="${i}"]`); return e.tagName + ' ' + (e.id || e.className) + ' · ' + (e.closest('.form-group, fieldset')?.querySelector('label, legend')?.textContent.trim().slice(0, 40) || ''); }, i)); }
console.log(scuro ? 'scuro' : 'chiaro', 'disabilitati provati', n, 'reagiscono all\'hover', bad.length, JSON.stringify(bad, null, 1));
await p.close(); }
await b.close();
