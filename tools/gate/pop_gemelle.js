// Guardia sui legami del «pop»: uno stile o una variabile di componente che DOVREBBE
// seguire la Typography Variant a lg e invece sta su una gemella costante.
//
// PERCHE' ESISTE. L'11/09 sette legami erano finiti sulla gemella Semantic a un modo
// (h1 corpo/interlinea/spaziatura, body/large/*, accordion heading-checked, price
// offer-value, phone-number-link, modal title) e due alias lg di variabili di
// componente (abstract/subtitle/*, card/picture/*) su un primitivo costante. Nessuna
// misura di resa li vede finche' non si confronta col kit: il cancello delle altezze
// li ha mostrati come «−2 a md, −14…−78 a lg su 40 pagine», cioe' UNA VOLTA PER PAGINA,
// che e' la firma di uno stile e non di un componente. Questa guardia li trova prima.
//
// TRE PREDICATI.
//  1. STILI: un campo (fontSize / lineHeight / letterSpacing) legato a una variabile
//     `typography/*` della collection Semantic per cui esiste la gemella
//     `semantic/typography/*` in Responsive, e la gemella VARIA fra xs/sm/md/lg/lg-pop.
//     Se non varia, il legame alla Semantic e' equivalente e non e' un difetto.
//  2. VARIABILI: una variabile FLOAT di Responsive la cui descrizione nomina pop /
//     Typography Variant / display-pop e il cui valore lg NON e' un alias in
//     `semantic/typography-variant/*` ne' un primitivo diverso da quello di md
//     (cioe' lg == md: il pop dichiarato non c'e').
//  3. «DA SM»: una variabile di componente `*/font-size|line-height|letter-spacing`
//     la cui DESCRIZIONE dichiara un valore «da sm» e che a sm risolve DIVERSO da md.
//     Aggiunto l'11/09 sera (RESIDUI §72x): `component/panel/lead/line-height` a sm
//     puntava a `body/line-height/small` (20) dove la sua stessa descrizione dice 28,
//     e landing/premium rendevano -32 a sm. Il predicato 2 non lo vede: guarda solo lg
//     contro md, e a lg quel valore era giusto. La descrizione e' il contratto: se
//     dichiara «da sm», sm e md devono risolvere allo stesso numero.
//     Popolazione: 31 variabili tipografiche di componente, 5 con «da sm» in descrizione
//     (price/value, price/supvalue, panel/lead font-size e line-height, card/service/heading).
//
// ⚠ Il resolver segue gli alias; nella collection Typography Variant sceglie il modo
// `pop` quando gli si chiede lg-pop, altrimenti il modo che non si chiama `pop`. Un
// resolver che prende «il primo modo» e' cieco al pop per costruzione (pagato l'11/09).
//
// USO: incolla in `use_figma` (fileKey h5vaYJomRGgEPKXR1LsfYu). Verde = { stili: [], variabili: [] }.
// PRIMA CORSA (11/09 sera): ha trovato `component/section/body/font-size|line-height` con l'alias lg rimesso
// sui primitivi 16/24 un'ora e mezza dopo il censimento che li dava a posto — cioe' un tocco in corso nel file.

const styles = await figma.getLocalTextStylesAsync();
const cols = await figma.variables.getLocalVariableCollectionsAsync();
const colById = Object.fromEntries(cols.map(c => [c.id, c]));
const tv = cols.find(c => c.name === 'Typography Variant');
const popId = tv ? tv.modes.find(m => m.name === 'pop').modeId : null;
const resp = cols.find(c => c.name === 'Responsive');
const vars = await figma.variables.getLocalVariablesAsync('FLOAT');
const byName = Object.fromEntries(vars.map(v => [v.name, v]));

async function resolve(v, modeId, pop) {
  let x = v.valuesByMode[modeId]; let guard = 0;
  while (x && x.type === 'VARIABLE_ALIAS' && guard++ < 8) {
    const a = await figma.variables.getVariableByIdAsync(x.id);
    const ac = colById[a.variableCollectionId];
    let mid;
    if (tv && ac.id === tv.id) mid = pop ? popId : (ac.modes.find(m => m.name !== 'pop') || ac.modes[0]).modeId;
    else if (resp && ac.id === resp.id) mid = modeId;
    else mid = ac.modes.length === 1 ? ac.modes[0].modeId : (ac.modes.find(m => m.name === 'default') || ac.modes[0]).modeId;
    x = a.valuesByMode[mid];
  }
  return x;
}

const stili = [];
for (const s of styles) {
  for (const k of ['fontSize', 'lineHeight', 'letterSpacing']) {
    const b = s.boundVariables && s.boundVariables[k]; if (!b) continue;
    const v = await figma.variables.getVariableByIdAsync(b.id); const col = colById[v.variableCollectionId];
    if (col.name !== 'Semantic' || !/^typography\//.test(v.name)) continue;
    const twin = byName['semantic/' + v.name]; if (!twin) continue;
    const tc = colById[twin.variableCollectionId]; const vals = {};
    for (const m of tc.modes) { vals[m.name] = await resolve(twin, m.modeId, false); if (m.name === 'lg') vals['lg-pop'] = await resolve(twin, m.modeId, true); }
    if (new Set(Object.values(vals).map(x => JSON.stringify(x))).size > 1) stili.push({ stile: s.name, campo: k, legato: v.name, gemella: twin.name, vals });
  }
}

// ECCEZIONI DICHIARATE: variabili la cui descrizione nomina il pop per dire che NON c'e'.
// `component/panel/lead/*`: il «p» di .main-pills-lead e' 20/28 da sm e 16/24 a xs (core.css:9663,
// :13459), senza rampa a lg — la descrizione spiega perche' non puo' aliasare body/large.
const ECCEZIONI = new Set(['component/panel/lead/font-size', 'component/panel/lead/line-height']);

const variabili = [];
if (resp) {
  const lg = resp.modes.find(m => m.name === 'lg').modeId, md = resp.modes.find(m => m.name === 'md').modeId;
  for (const v of vars.filter(v => v.variableCollectionId === resp.id)) {
    if (ECCEZIONI.has(v.name)) continue;
    if (!/pop|Typography Variant|display-pop/i.test(v.description || '')) continue;
    const x = v.valuesByMode[lg];
    const lgAlias = (x && x.type === 'VARIABLE_ALIAS') ? ((await figma.variables.getVariableByIdAsync(x.id)) || {}).name : null;
    if (lgAlias && /typography-variant/.test(lgAlias)) continue;
    const vLg = await resolve(v, lg, true), vMd = await resolve(v, md, false);
    if (JSON.stringify(vLg) === JSON.stringify(vMd)) variabili.push({ variabile: v.name, lg: lgAlias || vLg, md: vMd, desc: (v.description || '').slice(0, 100) });
  }
}
// PREDICATO 3 — la descrizione dichiara «da sm», e sm non e' d'accordo con md.
const daSm = [];
if (resp) {
  const smId = resp.modes.find(m => m.name === 'sm').modeId;
  const mdId = resp.modes.find(m => m.name === 'md').modeId;
  for (const v of vars.filter(v => v.variableCollectionId === resp.id)) {
    if (!/\/(font-size|line-height|letter-spacing)$/.test(v.name)) continue;
    if (!/\bda\s+sm\b/i.test(v.description || '')) continue;
    const vSm = await resolve(v, smId, false), vMd = await resolve(v, mdId, false);
    if (JSON.stringify(vSm) !== JSON.stringify(vMd)) daSm.push({ variabile: v.name, sm: vSm, md: vMd, desc: (v.description || '').slice(0, 120) });
  }
}

return { stili, variabili, daSm, ok: stili.length === 0 && variabili.length === 0 && daSm.length === 0 };
