// Lato Figma del controllo `check_template_props.mjs`: per ogni nodo citato dai
// template Code Connect, restituisce le property DICHIARATE dal componente.
// Da incollare in `use_figma` (dopo aver caricato la skill `figma-use`).
//
// Il risultato va salvato in `scratchpad/component-props.json` e passato a
// `node tools/check_template_props.mjs scratchpad/component-props.json`.
//
// La tabella è chiavata per **fileKey**: un node-id che non risolve può essere
// semplicemente di un altro file — le 93 icone stanno su `wh4cIS4loTocyflgpCl1ce`,
// e un censimento che non lo tiene presente inventa 93 template morti.
const FILE_KEY = 'h5vaYJomRGgEPKXR1LsfYu'

// Elenco dei node-id da interrogare: si ricava dai template con
//   grep -ho 'node-id=[0-9-]*' code-connect/**/*.figma.ts | sort -u
// e si incolla qui.
const IDS = []

const props = {}
const mancanti = []
for (const id of IDS) {
  let n = null
  try {
    n = await figma.getNodeByIdAsync(id)
  } catch (e) {
    mancanti.push({ id, why: 'throw: ' + e.message })
    continue
  }
  if (!n) {
    mancanti.push({ id, why: 'non risolve in questo file' })
    continue
  }
  // `componentPropertyDefinitions` si legge dal SET o da un componente non
  // variante: su una variante l'API lancia.
  const src = n.type === 'COMPONENT' && n.parent && n.parent.type === 'COMPONENT_SET' ? n.parent : n
  let defs = null
  try {
    defs = src.componentPropertyDefinitions
  } catch (e) {
    mancanti.push({ id, why: 'no definitions: ' + e.message })
    continue
  }
  props[id] = Object.keys(defs || {})
}
return { props: { [FILE_KEY]: props }, mancanti }
