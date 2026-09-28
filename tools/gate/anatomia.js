// Generatore dei cartigli «block — DOCUMENTATION · <key> anatomy» (28/09).
// Si incolla in testa a una chiamata use_figma e si chiama build(spec) per ogni anatomia.
// spec = { key, before: <id del set o del blocco del componente>, desc, gap?, mode?,
//          specimens: [{set, vname} | {v}, props?, w?],
//          callouts: [{s?, t: <nome nodo>[@indice] | null (l'istanza), dir: down|up|right|left, n, fx?, fy?, dx?, dy?}],
//          parts: [[titolo, testo], ...] }
// Modello: il blocco di card-default anatomy (23696:8031); richiami: istanze di .doc-callout.
// ⚠ Le misure della legenda si leggono dalle main (allineate al kit) e si verificano allo screenshot.
const TPL='23696:8031', CALL={down:'23693:845',up:'23693:849',right:'23693:853',left:'23693:857'}
const load=async t=>{await figma.loadFontAsync(t.fontName)}
async function setProps(i,props){for(const [k,v] of Object.entries(props||{})){const key=Object.keys(i.componentProperties).find(x=>x.split('#')[0]===k);if(!key)throw new Error('prop '+k);i.setProperties({[key]:v})}}
function findIn(root,q){if(!q)return root;const parts=Array.isArray(q)?q:[q];let cur=root
  for(const p of parts){const [nm,idx]=String(p).split('@');let m=[];const w=n=>{if(n!==cur&&n.name===nm&&n.visible!==false)m.push(n);if(n.children)for(const c of n.children)if(c.visible!==false)w(c)};w(cur);cur=m[+(idx||0)];if(!cur)throw new Error('target '+parts.join('/'))}
  return cur}
async function build(spec){
  const tpl=await figma.getNodeByIdAsync(TPL);let host=await figma.getNodeByIdAsync(spec.before);while(host&&!/^block — /.test(host.name))host=host.parent;const sec=host.parent
  const old=sec.children.find(c=>c.name==='block — DOCUMENTATION · '+spec.key+' anatomy');if(old)old.remove()
  const blk=tpl.clone();sec.insertChild(sec.children.indexOf(host),blk);blk.name='block — DOCUMENTATION · '+spec.key+' anatomy'
  // 28/09 notte: nella colonna di famiglia il componente sta in una coppia `pair · …` con a sinistra la `note`;
  // l'anatomia prende il posto della nota (il commento che la nota portava è superato dalla legenda)
  if(sec.name.startsWith('pair · ')){const note=sec.children.find(c=>c.name==='note');if(note)note.remove();blk.layoutSizingHorizontal='HUG'}
  const title=blk.findOne(n=>n.type==='TEXT'&&n.name==='titolo');await load(title);title.characters=spec.key+' — anatomy'
  const desc=blk.findOne(n=>n.type==='TEXT'&&n.name==='desc');await load(desc);desc.characters=spec.desc
  const tray=blk.findOne(n=>n.name==='sample tray')
  if(spec.mode){for(const cid of Object.keys(tray.explicitVariableModes)){const c=await figma.variables.getVariableCollectionByIdAsync(cid);const m=c.modes.find(m=>m.name===spec.mode);if(m)tray.setExplicitVariableModeForCollection(c,m.modeId)}}
  const col=tray.children[0];const sp=col.children.find(c=>c.name==='specimen');for(const c of [...sp.children])c.remove()
  sp.itemSpacing=spec.gap??160;sp.counterAxisAlignItems='CENTER'
  const insts=[]
  for(const s of spec.specimens){const v=s.set?(await figma.getNodeByIdAsync(s.set)).children.find(c=>c.name===s.vname):await figma.getNodeByIdAsync(s.v);if(!v)throw new Error('variante '+s.vname);const i=v.createInstance();sp.appendChild(i)
    await setProps(i,s.variants);await setProps(i,s.props)
    if(s.w){i.layoutSizingHorizontal='FIXED';i.resize(s.w,i.height);if(i.layoutMode!=='NONE')i.layoutSizingVertical='HUG'}
    if(s.text)for(const [q,t] of s.text){const n=findIn(i,q);await load(n);n.characters=t}
    insts.push(i)}
  const need=insts.reduce((a,i)=>a+i.width,0)+sp.itemSpacing*(insts.length-1)+sp.paddingLeft+sp.paddingRight
  if(need>1142)throw new Error(spec.key+': specimen larghi '+Math.ceil(need)+' > 1142');col.resize(Math.max(1050,Math.ceil(need)),col.height)
  const sb=sp.absoluteBoundingBox
  for(const c of spec.callouts){const t=findIn(insts[c.s||0],c.t);const b=t.absoluteBoundingBox;const co=(await figma.getNodeByIdAsync(CALL[c.dir])).createInstance();sp.appendChild(co);co.layoutPositioning='ABSOLUTE'
    await setProps(co,{number:String(c.n)})
    const fx=c.fx??0.5,fy=c.fy??0.5,tx=b.x-sb.x,ty=b.y-sb.y
    if(c.dir==='right'){co.x=tx-41+(c.dx||0);co.y=ty+b.height*fy-10+(c.dy||0)}
    if(c.dir==='left'){co.x=tx+b.width+(c.dx||0);co.y=ty+b.height*fy-10+(c.dy||0)}
    if(c.dir==='down'){co.x=tx+b.width*fx-10+(c.dx||0);co.y=ty-41+(c.dy||0)}
    if(c.dir==='up'){co.x=tx+b.width*fx-10+(c.dx||0);co.y=ty+b.height+(c.dy||0)}}
  const parts=col.children.find(c=>c.name==='parts');const model=parts.children[0].clone();for(const c of [...parts.children])c.remove();parts.appendChild(model)
  for(const [i,[h,t]] of spec.parts.entries()){const p=i===0?model:model.clone();if(i)parts.appendChild(p);const [th,tt]=p.children;await load(th);await load(tt);th.characters=(i+1)+' · '+h;tt.characters=t}
  for(const p of parts.children){p.layoutSizingHorizontal='FIXED';p.layoutSizingHorizontal='FILL'}
  blk.children.find(c=>c.name==='body').layoutSizingVertical='HUG'
  return blk.id}
