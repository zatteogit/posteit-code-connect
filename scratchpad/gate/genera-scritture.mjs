// Genera uno script `use_figma` per page a partire dal piano di scrittura.
// Non è un tool di progetto: è il ponte fra il piano (JSON) e le N chiamate.
import fs from 'node:fs';
import path from 'node:path';

const base = '/home/user/posteit-code-connect/scratchpad/gate';
const piano = JSON.parse(fs.readFileSync(path.join(base, 'piano-scrittura.json'), 'utf8'));
const out = path.join(base, 'scritture');
fs.mkdirSync(out, { recursive: true });

const CORPO = [
  "const page = await figma.getNodeByIdAsync(PAGE_ID);",
  "await figma.setCurrentPageAsync(page);",
  "",
  "const esito = [];",
  "for (const v of VOCI) {",
  "  const id = v[0], fam = v[1], sel = v[2], pag = v[3], nota = v[4];",
  "  const n = await figma.getNodeByIdAsync(id);",
  "  if (!n) { esito.push([id, fam, 'NON TROVATO']); continue; }",
  "  if (n.type !== 'COMPONENT_SET' && n.type !== 'COMPONENT') { esito.push([id, fam, 'tipo ' + n.type]); continue; }",
  "  const d = n.description || '';",
  "  // guardia: non si sovrascrive un'ancora esistente, si salta e lo si dice",
  "  if (/@ancora\\s/.test(d)) { esito.push([id, fam, 'ha gia un @ancora']); continue; }",
  "  n.description = d + (d ? '\\n\\n' : '') +",
  "    '@ancora sel=\"' + sel + '\" pagina=\"' + pag + '\"\\n' +",
  "    '(selettore estratto dal template Code Connect della famiglia; il 06/08 verificato contro il kit ' +",
  "    'RENDERIZZATO con tools/gate/ancore.mjs --proponi (rende in produzione) e --discrimina ' +",
  "    '(prende una cosa sola): ' + nota + '.)';",
  "  esito.push([id, fam, 'scritta']);",
  "}",
  "return { page: page.name, n: esito.length, esito };",
].join('\n');

for (const k of Object.keys(piano)) {
  const voci = piano[k];
  if (!voci.length) continue;
  const [nome, pageId] = k.split('|');
  const js = "const PAGE_ID = '" + pageId + "';\n"
    + "const VOCI = " + JSON.stringify(voci) + ";\n\n"
    + CORPO + "\n";
  const f = path.join(out, nome.replace(/ /g, '-') + '.js');
  fs.writeFileSync(f, js);
  console.log(nome.padEnd(14), String(voci.length).padStart(3), f);
}
