import json, os
HERE=os.path.dirname(os.path.abspath(__file__))
B=json.load(open(os.path.join(HERE,'..','render','bake24.json'))); S=1.6; CW,CH=2560,1600; FPS=60; DUR=74.5
def keys(f,eps=1e-3):
    out=[]; prev=None
    for i,r in enumerate(B):
        v=f(r)
        if prev is None or abs(v-prev)>eps or i==len(B)-1:
            if out and out[-1][0]!=B[i-1]['t'] and prev is not None: out.append((B[i-1]['t'],prev))
            out.append((r['t'],v)); prev=v
    # dedup
    d={}; [d.__setitem__(round(t,4),v) for t,v in out]; return sorted(d.items())
def keys3(f):
    out=[]; prev=None
    for i,r in enumerate(B):
        v=f(r)
        if prev is None or v!=prev or i==len(B)-1:
            if i>0 and prev is not None and (not out or out[-1][0]!=B[i-1]['t']): out.append((B[i-1]['t'],prev))
            out.append((r['t'],v)); prev=v
    d={}; [d.__setitem__(round(t,4),v) for t,v in out]; return sorted(d.items())
def setk(prop,kv,fmt=lambda v:'%.4f'%v):
    ts=','.join('%.4f'%t for t,_ in kv); vs=','.join(fmt(v) for _,v in kv)
    return '%s.setValuesAtTimes([%s],[%s]);\n'%(prop,ts,vs)
j=[]
j.append('''// Multidevice · 45 milioni di esperienze · v24 — progetto After Effects ricostruito
// Uso: File > Scripts > Run Script File… con questa cartella accanto (assets/, passate/, audio/).
(function(){
app.beginUndoGroup("Multidevice v24");
var here=File($.fileName).parent;
function imp(p){var f=new File(here.fsName+"/"+p); if(!f.exists){alert("Manca: "+p); return null;} return app.project.importFile(new ImportOptions(f));}
var W=%d,H=%d,FPS=%d,DUR=%.2f;
var comp=app.project.items.addComp("Multidevice_v24",W,H,1,DUR,FPS);
var C=function(h){return [parseInt(h.substr(1,2),16)/255,parseInt(h.substr(3,2),16)/255,parseInt(h.substr(5,2),16)/255];};
// 1. fondo
var bg=comp.layers.addSolid(C("#F0EFEC"),"Fondo",W,H,1,DUR);
'''%(CW,CH,FPS,DUR))
# glow: ellisse sfumata 1100x820 centrata (800,520) css
gcx,gcy=(250+550)*S,(110+410)*S
j.append('''// 2. alone colorato del tema (colore e opacità animati)
var gl=comp.layers.addSolid([1,1,1],"Alone tema",W,H,1,DUR);
var fill=gl.Effects.addProperty("ADBE Fill");
var m=gl.Masks.addProperty("ADBE Mask Atom"); var sh=new Shape(); var rx=%.1f, ry=%.1f, cx=%.1f, cy=%.1f, k=0.5523;
sh.vertices=[[cx,cy-ry],[cx+rx,cy],[cx,cy+ry],[cx-rx,cy]];
sh.inTangents=[[-rx*k,0],[0,-ry*k],[rx*k,0],[0,ry*k]]; sh.outTangents=[[rx*k,0],[0,ry*k],[-rx*k,0],[0,-ry*k]]; sh.closed=true;
m.property("ADBE Mask Shape").setValue(sh); m.property("ADBE Mask Feather").setValue([%.1f,%.1f]); m.property("ADBE Mask Offset").setValue(%.1f);
'''%(482*S,360*S,gcx,gcy,300*S,230*S,-90*S))
j.append(setk('fill.property("ADBE Fill-0002")',keys3(lambda r:tuple(r['gc'])),fmt=lambda v:'[%.4f,%.4f,%.4f,1]'%tuple(x/255 for x in v)))
j.append(setk('gl.property("ADBE Transform Group").property("ADBE Opacity")',keys(lambda r:r['glow']*22*1.25,0.05),fmt=lambda v:'%.3f'%v))
j.append('''// 2b. fondo giallo di apertura e chiusura (sotto lo smartphone)
var yb=comp.layers.addSolid(C("#EEDC00"),"Fondo giallo",W,H,1,DUR);
''')
j.append('''var ym=yb.Masks.addProperty("ADBE Mask Atom"); var ysh=new Shape(); var r0=1, k0=0.5523, ycx=%.1f, ycy=%.1f;
ysh.vertices=[[ycx,ycy-r0],[ycx+r0,ycy],[ycx,ycy+r0],[ycx-r0,ycy]]; ysh.inTangents=[[-r0*k0,0],[0,-r0*k0],[r0*k0,0],[0,r0*k0]]; ysh.outTangents=[[r0*k0,0],[0,r0*k0],[-r0*k0,0],[0,-r0*k0]]; ysh.closed=true;
ym.property("ADBE Mask Shape").setValue(ysh); ym.name="Cerchio di apertura del giallo";
'''%(800*S,500*S))
j.append(setk('ym.property("ADBE Mask Offset")',keys(lambda r:r['endBgW']*960*S,1.0),fmt=lambda v:'%.1f'%v))
j.append(setk('yb.property("ADBE Transform Group").property("ADBE Opacity")',keys(lambda r:r['endBg']*100,0.05),fmt=lambda v:'%.3f'%v))
j.append('''// 3. dispositivi: passata colore + matte di luminanza
var dc=imp("passate/dispositivi_colore.mp4"), dm=imp("passate/dispositivi_matte.mp4");
var lm=comp.layers.add(dm); lm.name="Dispositivi · matte"; var lc=comp.layers.add(dc); lc.name="Dispositivi";
lm.moveBefore(lc); try{ lc.trackMatteType=TrackMatteType.LUMA; }catch(e){}
try{ lc.setTrackMatte(lm,TrackMatteType.LUMA); }catch(e){}
// 4. velo d'apertura (stesso colore del fondo)
var intro=comp.layers.addSolid(C("#F0EFEC"),"Velo apertura",W,H,1,DUR);
''')
j.append(setk('intro.property("ADBE Transform Group").property("ADBE Opacity")',keys(lambda r:r['intro']*100,0.05),fmt=lambda v:'%.3f'%v))
# tag
j.append('''// 5. titolo nativo (modificabile): Inter ExtraBold
var tl=comp.layers.addText("45 milioni di esperienze"); tl.name="Titolo · 45 milioni di esperienze";
var td=tl.property("ADBE Text Properties").property("ADBE Text Document"); var doc=td.value;
doc.resetCharStyle(); doc.font="Inter-ExtraBold"; doc.fontSize=%.1f; doc.fillColor=C("#003575"); doc.applyFill=true; doc.tracking=-20; doc.justification=ParagraphJustification.CENTER_JUSTIFY; td.setValue(doc);
tl.property("ADBE Transform Group").property("ADBE Anchor Point").setValue([0,%.1f]);
'''%(76*S,-27*S))
j.append(setk('tl.property("ADBE Transform Group").property("ADBE Opacity")',keys(lambda r:r['tag']*100,0.05),fmt=lambda v:'%.3f'%v))
j.append(setk('tl.property("ADBE Transform Group").property("ADBE Position")',keys3(lambda r:(round(800*S,1),round((r['tagY']+46+14*(1-r['tag']))*S,1))),fmt=lambda v:'[%.1f,%.1f]'%v))
j.append(setk('tl.property("ADBE Transform Group").property("ADBE Scale")',keys(lambda r:r['tagS']*100,0.02),fmt=lambda v:'[%.3f,%.3f]'%(v,v)))
j.append('''// 6. «Un’app unica» (testo nativo)\n''')
j.append('''var t1=comp.layers.addText("Un\u2019app unica"); t1.name="Testo · Un’app unica";
var td1=t1.property("ADBE Text Properties").property("ADBE Text Document"); var d1=td1.value;
d1.resetCharStyle(); d1.font="Inter-ExtraBold"; d1.fontSize=%.1f; d1.fillColor=C("#003575"); d1.applyFill=true; d1.tracking=-20; d1.justification=ParagraphJustification.CENTER_JUSTIFY; td1.setValue(d1);
t1.property("ADBE Transform Group").property("ADBE Anchor Point").setValue([0,%.1f]);
'''%(76*S,-27*S))
j.append(setk('t1.property("ADBE Transform Group").property("ADBE Opacity")',keys(lambda r:r['t1']*100,0.05),fmt=lambda v:'%.3f'%v))
j.append(setk('t1.property("ADBE Transform Group").property("ADBE Position")',keys(lambda r:round((r['t1Y']+46)*S,1),0.2),fmt=lambda v:'[%.1f,%.1f]'%(800*S,v)))
j.append('''// 7. audio: musica ed effetti su due tracce
var au=imp("audio/musica_v24.wav"); if(au){var al=comp.layers.add(au); al.name="Musica";}
var fx=imp("audio/effetti_v24.wav"); if(fx){var fl=comp.layers.add(fx); fl.name="Effetti (swoosh, tocchi)"; try{fl.property("ADBE Audio Group").property("ADBE Audio Levels").setValue([-4,-4]);}catch(e){}}
// ordine: logo e titolo sopra, poi velo, dispositivi, alone, fondo
comp.openInViewer();
app.endUndoGroup();
})();
''')
open(os.path.join(HERE,'Multidevice_v24.jsx'),'w').write(''.join(j))
print(len(''.join(j)))
