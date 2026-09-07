const CAMPI = ['paddingTop','paddingRight','paddingBottom','paddingLeft','itemSpacing','counterAxisSpacing'];
figma.skipInvisibleInstanceChildren = false;
const vars = await figma.variables.getLocalVariablesAsync();
const cols = await figma.variables.getLocalVariableCollectionsAsync();
const perColl = {}; for (const c of cols) perColl[c.id] = c;
const byId = {}; for (const v of vars) byId[v.id] = v;
const RESP = cols.find(c => c.name === 'Responsive');
const MODI = RESP.modes.map(m => m.modeId);
function ris(v, modo, prof) {
  if (prof > 12) return null;
  const coll = perColl[v.variableCollectionId];
  const key = coll.modes.some(m => m.modeId === modo) ? modo : coll.defaultModeId;
  const val = v.valuesByMode[key];
  if (val && val.type === 'VARIABLE_ALIAS') { const t = byId[val.id]; return t ? ris(t, modo, prof + 1) : null; }
  return typeof val === 'number' ? val : null;
}
const DICH = {};
for (const v of vars) { if (v.resolvedType !== 'FLOAT') continue; const q = MODI.map(m => ris(v, m, 0)); if (q.some(x => x === null)) continue; (DICH[q.join(',')] = DICH[q.join(',')] || []).push(v.name); }
const p = figma.root.children.find(x => x.name === 'Pagine di esempio');
await figma.setCurrentPageAsync(p);
const EM = String.fromCharCode(8212);
const RE = new RegExp('^(.*) ' + EM + ' (xs|sm|md|lg)$');
const frames = [];
(function w(n, d) { if (d > 6) return; const m = RE.exec(n.name || ''); if (m) { frames.push({ slug: m[1], banda: m[2], n }); return; } for (const c of (n.children || [])) w(c, d + 1); })(p, 0);
const slugs = [...new Set(frames.map(f => f.slug))].sort();
const miei = new Set(slugs.filter((_, i) => i % PARTI === PARTE));
const SEP = String.fromCharCode(1), BANDE = ['xs','sm','md','lg'];
const racc = {};
for (const f of frames) {
  if (!miei.has(f.slug)) continue;
  (function w(n, path, di, anten) {
    const bv = n.boundVariables || {};
    if (!di) for (const c of CAMPI) { if (bv[c]) continue; const v = n[c]; if (typeof v !== 'number') continue; const k = f.slug + SEP + path + SEP + c; (racc[k] = racc[k] || {})[f.banda] = { v, id: n.id, nome: n.name, an: anten }; }
    const figli = n.children || [];
    for (let i = 0; i < figli.length; i++) { const c = figli[i]; const np = path + '/' + i + ':' + c.name; const na = (anten + ' > ' + n.name).slice(-90); if (di) { if (c.type === 'SLOT') w(c, np, false, na); else w(c, np, true, na); continue; } w(c, np, c.type === 'INSTANCE', na); }
  })(f.n, '', false, '');
}
const cand = []; let quattro = 0, variabili = 0, pin = 0;
for (const [k, per] of Object.entries(racc)) {
  if (BANDE.some(b => !per[b])) continue; quattro++;
  const q = BANDE.map(b => per[b].v);
  if (q.every(x => x === q[0])) continue; variabili++;
  const kq = q.join(',');
  const tok = DICH[kq] || [];
  const ut = tok.filter(t => t.startsWith('utility/spacing/'));
  if (!ut.length) continue;
  const nodi = BANDE.map(b => figma.getNodeById(per[b].id));
  if (nodi.some(x => !x)) continue;
  const v0 = vars.find(v => v.name === ut[0]);
  let rr; try { rr = nodi.map(n => v0.resolveForConsumer(n).value); } catch (e) { rr = null; }
  const coerente = rr && rr.every((x, i) => Math.abs(x - q[i]) < 0.01);
  if (!coerente) pin++;
  const [slug, , campo] = k.split(SEP);
  cand.push([slug, ut[0].replace('utility/spacing/',''), campo, kq, coerente ? 'ok' : 'PIN', per.xs.nome, per.xs.an, tok.filter(t => !t.startsWith('utility/spacing/')).join(' + '), BANDE.map(b => per[b].id).join(',')].join('\t'));
}
return { parte: PARTE + '/' + PARTI, quattro, variabili, cand: cand.length, pin, righe: cand.join('\n') };
