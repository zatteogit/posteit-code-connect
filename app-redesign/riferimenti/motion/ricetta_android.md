# Ricetta Android — v2 (spec `brief_v2.md`) · pilota S10 · Minimal chiaro

> ⚠ STATO (rilettura del 07/10): la section S10 `2884:42018` e la S11 `2885:48246` risultano VUOTE e i nodi
> (originali `2884:42019…`, demo `2885:51736`, `2886:56777`) non esistono più in nessuna page. Le tracce v2
> qui sotto erano state applicate alla demo navigazione (88 tracce, T = 18,0 s) prima della sparizione e non
> sono state verificate con export. La v1 resta in `s10w/ricetta_android_v1.md` e in `out/S10_*.mp4` (v1).

## v2 · struttura: TRACCE SOLO SUI CONTENITORI
Il contenuto (clone della schermata) non porta tracce, così si sostituisce quando cambiano i dati.
```
S10/schermo (402×874 r38 clip, fill bianco)
├ S10/pre        pagina  ├ S10/pre/fondo (campo giallo che respira: frame #EEDC00 clip + luce/ombra)  └ S10/pre/content
├ S10/home       pagina  ├ S10/home/scroll  ← TY dello scroll
│                        │   ├ S10/home/fondo (402×614, che respira)  └ S10/home/content
│                        ├ S10/home/topbar  ← OPACITY      └ S10/home/barra di scorrimento 3×56 ← OPACITY+TY
├ S10/ope, S10/bac       pagine (content dentro)
├ S10/car        pagina  ├ S10/car/fondo (402×550)  └ S10/car/content
├ S10/ripple/…   (sotto il velo)
├ S10/velo (container transform)  rect nero ← OPACITY 0→0.15
├ S10/pat        CONTENITORE: clip, fill bianco ← WIDTH/HEIGHT/TX/TY/RADIUS/OPACITY/SCALE
│   └ S10/pat/pagina 402×874 clip ← SCALE_XY + TX/TY di compensazione  ├ S10/pat/fondo (402×392)  └ S10/pat/content
├ S10/indietro (predictive back) · S10/navbar · S10/status · S10/gesti · S10/tocco/* (pallini 36, #000 15%, senza anello)
```
Preparazione di un clone di contenuto (da rifare a ogni sostituzione): rimuovere status bar iOS, home indicator,
tab bar iOS e «testata compatta»; azzerare `manualKeyframeTracks` su tutti i discendenti (i cloni ereditano le
tracce del team); `fills = []` sul frame clonato; il campo giallo del clone `visible = false` (rect) o
`fills = []` (frame in auto-layout): il giallo lo dipinge lo strato `fondo` del contenitore.
**Unica eccezione**: il raggio del bottone «Accedi» (frame `CTA · Accedi` 16,296 370×52 r999 nella prelogin a
banda tipografica) è una traccia sul contenuto: il cambio di forma vuole il nodo stesso.
Ordine dei piani: la prelogin sta SOTTO la Home → la Home entra sopra in dissolvenza e alla fine sparisce
rivelando la prelogin (una sola superficie trasparente per volta).

## v2 · curve (due famiglie, sempre le stesse)
- spaziali (posizione, misura, scala, raggio): `CUSTOM_SPRING bounce 0.2`, 0,50 s per le pagine, 0,35 s per i controlli;
- effetti (opacità, colore): `EASE_OUT` 0,20 s; fade through 0,09 s in uscita e 0,21 s in entrata;
- scroll: trascinamento `LINEAR` 0,15 s + `CUSTOM_CUBIC_BEZIER {0.15,0.85,0.3,1}` 0,8–1,0 s, ≤ 500 px a flick (il ritorno in cima è un fling unico);
- sfondo: `EASE_IN_AND_OUT`, deriva ≤ 10 px, scala ≤ 1,04, ciclo 9 s (T 18) / 10 s (T 10).

## v2 · Demo navigazione (T = 18,0 s) — tracce applicate
```json
{
 "tap": "OPACITY [[t0,0],[t0+.08,1,EO],[t0+.23 | fine drag,1,L],[+.15,0,EO]]",
 "ripple": "frame OPACITY [[t0,0],[t0+.01,1,H],[t0+.2,1,L],[t0+.35,0,EO]]; onda SCALE_XY [[t0+.01,.06],[t0+.31,1,EO]]; velo 10% (#000 @0.10, bianco @0.16 sul bottone blu)",
 "1.40 Accedi": "tap (201,322) + ripple + CTA CORNER_RADIUS [[1.40,26],[1.55,12,S.2],[1.90,26,S.2]]",
 "S10/home OPACITY": [[1.60,0],[1.90,1,"EO"],[7.62,1,"L"],[7.71,0,"EO"],[9.11,0,"L"],[9.32,1,"EO"],[10.32,1,"L"],[10.41,0,"EO"],[12.04,0,"L"],[12.25,1,"EO"],[13.12,1,"L"],[13.21,0,"EO"],[15.04,0,"L"],[15.25,1,"EO"],[17.50,1,"L"],[17.80,0,"EO"]],
 "S10/home SCALE_XY": [[1.60,1.02],[2.10,1,"S.2"],[9.11,0.92,"H"],[9.61,1,"S.2"]],
 "S10/home TRANSLATION_X": [[10.32,0],[10.82,-30,"S.2"],[11.95,-30,"L"],[12.45,0,"S.2"],[13.12,0,"L"],[13.62,-30,"S.2"],[14.95,-30,"L"],[15.45,0,"S.2"]],
 "S10/navbar OPACITY": [[1.60,0],[1.90,1,"EO"],[17.50,1,"L"],[17.80,0,"EO"]],
 "S10/home/scroll TRANSLATION_Y": [[3.00,0],[3.15,-40,"L"],[4.05,-300,"FLING"],[16.00,-300,"L"],[16.15,-260,"L"],[17.05,0,"FLING"]],
 "barra di scorrimento": "OPACITY on 3.00–4.35 e 16.00–17.35; TY = 0,54 × scroll (corsa 602 px su 1115)",
 "S10/home/topbar OPACITY": [[3.05,0],[3.25,1,"EO"],[16.80,1,"L"],[17.00,0,"EO"]],
 "4.40 card Patrimonio (16,258,368×148 a scroll −300)": "tap (150,332) + ripple r16",
 "S10/pat OPACITY": [[4.50,0],[4.62,1,"EO"],[7.03,1,"L"],[7.15,0,"EO"]],
 "S10/pat WIDTH": [[4.50,368],[5.00,402,"S.2"],[6.65,402,"L"],[7.15,368,"S.2"]],
 "S10/pat HEIGHT": [[4.50,148],[5.00,874,"S.2"],[6.65,874,"L"],[7.15,148,"S.2"]],
 "S10/pat TRANSLATION_X": [[4.50,16],[5.00,0,"S.2"],[6.20,0,"L"],[6.65,16,"EO"],[7.15,16,"S.2"]],
 "S10/pat TRANSLATION_Y": [[4.50,258],[5.00,0,"S.2"],[6.65,0,"L"],[7.15,258,"S.2"]],
 "S10/pat SCALE_XY": [[6.20,1],[6.65,0.9,"EO"],[7.15,1,"S.2"]],
 "S10/pat CORNER_RADIUS": [[4.50,16],[5.00,0,"S.2"],[6.20,0,"L"],[6.65,32,"EO"],[7.15,16,"S.2"]],
 "S10/pat/pagina (s0 = 368/402)": "SCALE_XY s0→1, TX −201(1−s0)=−17,0→0, TY −437(1−s0)=−36,96→0 sugli stessi tempi/curve del contenitore (e inverso al ritorno)",
 "S10/velo OPACITY": [[4.50,0],[4.70,0.15,"EO"],[6.65,0.15,"L"],[7.15,0,"EO"]],
 "6.20 predictive back (solo qui)": "tap dal bordo (8,440) drag X 110 entro 6.65; chip OPACITY 6.25–6.45 on / 6.65–6.85 off, SCALE 0.85→1 S.2, TX −12→6",
 "7.60 tab Operazioni (fade through)": "ripple nell'indicatore; ind Operazioni OPACITY on 7.62 + SCALE_X 0.02→1 S.2 (0,35 s); ind MyPoste OPACITY 1→0 EO 0,2; icone piena/contorno EO 0,2; etichette #44474E↔#003575; S10/home out 7.62–7.71; S10/ope in 7.71–7.92 + SCALE 0.92→1 S.2",
 "9.00 tab Home": "inverso: ope out 9.02–9.11, home in 9.11–9.32 + scala 0.92→1; ind MyPoste SCALE_X 0.02→1 (9.02–9.37)",
 "10.20 campanella → Bacheca (shared axis X)": "home TX 0→−30 S.2 10.32–10.82, out 10.32–10.41; bac TX 30→0, in 10.41–10.62",
 "11.80 indietro": "pallino dal bordo che trascina 60 px; shared axis X inverso 11.95–12.45",
 "13.00 tessera Carte (295,541) → Carte": "come Bacheca, 13.12–13.62",
 "14.80 indietro": "inverso 14.95–15.45",
 "16.00 flick in cima": "sopra (scroll −300→0, topbar si spegne 16.80–17.00)",
 "17.50 dissolvenza alla prelogin": "S10/home e navbar OPACITY 1→0 in 0,30 s; la prelogin è sotto",
 "sfondo (4 fondi)": "luce TX −10↔10 e SCALE 1↔1.04 periodo 9; ombra TX ±8 sfasata di 2,25 s e OPACITY 0.6↔0.4"
}
```

## v2 · Demo Home · scroll (T = 10,0 s) — da applicare (non eseguita: nodi spariti)
0–0,8 fermo · 0,80 flick (−40 lineare in 0,15, poi FLING a −440 entro 1,85) · pausa · 3,10 flick (→ −900 entro 4,15) ·
pausa · 5,30 flick fino in fondo (→ −1115 entro 6,15) con stretch SCALE_Y 1,02 ancorato al fondo
(ΔTY = (H − H/2)·(1 − s) = −19,9 con H 1989) 6,15–6,30 EO e rilascio 6,30–6,70 spring 0 · pausa ·
8,00 flick in cima (→ 0 entro 9,20) · 9,20–10,0 fermo. Topbar on 0,85–1,05, off 8,95–9,15; barra di
scorrimento visibile solo durante i flick. Niente minimizzazione della barra (solo iOS).

---
# (v1, superata) 
# Ricetta Android (Material 3 Expressive) — pilota S10 · Minimal chiaro

Modello per S11 (Minimal sfumata). File `S0ylugrYCEhHT8Y7YB0bu0`, page `2883:30`, section S10 `2884:42018`.
Frame demo (figli diretti della section, possiedono la timeline):
- `S10 · Demo navigazione` **2885:51736** — 540×1000, x 4549 y 188, **19,9 s** loop
- `S10 · Demo Home · scroll` **2886:56777** — 540×1000, x 5169 y 188, **10,0 s** loop
- mp4: `MOTION/out/S10_nav.mp4`, `MOTION/out/S10_home.mp4` (720 w, medium, 30 fps)

Il modo più rapido per S11: **clonare i due frame demo**, sostituire il contenuto delle pagine
(`S11/<pagina>/content`) con i cloni delle schermate S11, ripulire le tracce ereditate (trappola 1),
rinominare `S10/` → `S11/`, e riapplicare le tracce con lo script qui sotto (cambiano solo gli id).

## 1. Strati (nomi identici in tutte le versioni Android)
```
<demo 540×1000, fill #F2F2F4, clip>
└ S10/telefono (frame 428×896 @58,52, no fill)
  ├ S10/telefono/corpo        rect 424×896 r52 #0E0F11, stroke 2 INSIDE #2E3035 (cornice)
  ├ S10/telefono/tasto accensione  rect 4×64 @423,214 r2 #1E2024
  ├ S10/telefono/tasto volume      rect 4×112 @423,316 r2 #1E2024
  ├ S10/schermo  frame 402×874 @11,11 r38 clip, fill #FFFFFF  (fade-through passano dal bianco)
  │ ├ S10/fondale gesto indietro   rect #C9CBD0, visibile solo durante i predictive back
  │ ├ S10/home        frame 402×874 clip (pagina)  ← SCALE/TX/OPACITY della pagina
  │ │ ├ S10/home/content   clone della Home (status iOS e tab bar iOS rimosse) ← scroll TY
  │ │ │  └ «campo giallo · luce che respira» frame clip sopra al campo giallo, con
  │ │ │     «luce #FAE700» (ellisse 340×240, blur 70) e «ombra #E4CF0C» (380×200, blur 80)
  │ │ └ S10/home/topbar    402×98 #F3F3F5 + capsula gialla (dalla «testata compatta») ← OPACITY
  │ ├ S10/ope  (+ /content, /topbar 402×142: titolo a sinistra + ricerca)
  │ ├ S10/bac  (+ /content)        S10/car (+ /content)
  │ ├ S10/pat  container transform: clip, fill bianco, figli MIN/MIN
  │ │   ├ S10/pat/content       clone Patrimonio
  │ │   └ S10/pat/scheda (la card che si trasforma)  clone della card + immagine della Home
  │ ├ S10/pre  (+ /content)   ← PRELOGIN: strato separato, sostituibile (vedi §5)
  │ ├ S10/ripple/<elemento>   frame clip alla scatola dell'elemento (raggio dell'elemento) + ellisse «onda»
  │ ├ S10/indietro (predictive back)  frame 40×40 r20 #2B2D31@0.9 + «arrow_back» bianca 22
  │ ├ S10/navbar   402×104 @y770 #F3F3F5 (80 + 24 di area gesti)
  │ │   colonne 80,4; indicatore 64×32 r16 #EEDC00 @y12; icona 24 @y16; etichetta Inter SemiBold 12/16 @y48
  │ │   icone = font «Material Symbols Rounded» (home, view_cozy, account_balance_wallet, location_on, menu)
  │ │   #003575; attiva = stesso glifo con variationSettings {FILL:1} (due TEXT in dissolvenza)
  │ │   etichette: attiva #003575, inattive #44474E
  │ ├ S10/status   402×40, «9:41» Roboto Medium 14/20 @24,10; a destra wifi · rete (Material Symbols FILL 1, 17px) · «87%» Roboto Medium 13 · batteria
  │ ├ S10/gesti    pillola 108×4 r2 #1A1C1E@0.9 @147,862
  │ └ S10/tocco/<gesto>  ellisse 40 #1A1C1E@0.18 + stroke 1.5 INSIDE bianco@0.7 (sempre in cima)
  └ S10/telefono/fotocamera  ellisse 12 @206,25 #050506, stroke 1.5 OUTSIDE #24262B (sopra lo schermo)
```
Pulizia dei cloni: rimuovere `status bar` (iOS), `Home Indicator`, tab bar iOS (gruppo 360×66 in fondo),
`testata compatta` (riusata come topbar); in Patrimonio/Carte la status bar è dentro un auto-layout:
**opacità 0, non visible=false** (altrimenti il layout sale di 62). Nel Prelogin l'header di libreria
è un'istanza: **detach** nel clone (header, poi il bottone «Accedi» annidato) per animare il raggio.

## 2. Easing usati (formato `{type…}` dell'API)
| sigla | easing | uso |
|---|---|---|
| EMPH | CUSTOM_CUBIC_BEZIER 0.2,0,0,1 | shared axis X, uscita container |
| DEC | CUSTOM_CUBIC_BEZIER 0.05,0.7,0.1,1 | ingressi (emphasized decelerate) |
| ACC | CUSTOM_CUBIC_BEZIER 0.3,0,0.8,0.15 | uscite (navbar giù) |
| FLING | CUSTOM_CUBIC_BEZIER 0.15,0.85,0.3,1 | decelerazione dello scroll |
| FLING2 | CUSTOM_CUBIC_BEZIER 0.15,0.85,0.45,1 | fling che arriva al bordo con velocità (prima dello stretch) |
| S.4 / S.3 | CUSTOM_SPRING bounce 0.4 / 0.3 | indicatore navbar, chip indietro, shape morph |
| S.15 | CUSTOM_SPRING bounce 0.15 | container transform |
| S0 | CUSTOM_SPRING bounce 0 | rilascio dello stretch |
| H | HOLD | salti invisibili (reset di stato a opacità 0) |
| L, EO, EI, EIO | LINEAR, EASE_OUT, EASE_IN, EASE_IN_AND_OUT | |

## 3. Helper (incollare in testa a ogni script use_figma)
```js
const EZ=e=>({L:{type:'LINEAR'},EO:{type:'EASE_OUT'},EI:{type:'EASE_IN'},EIO:{type:'EASE_IN_AND_OUT'},H:{type:'HOLD'},
 EMPH:{type:'CUSTOM_CUBIC_BEZIER',easingFunctionCubicBezier:{x1:0.2,y1:0,x2:0,y2:1}},
 DEC:{type:'CUSTOM_CUBIC_BEZIER',easingFunctionCubicBezier:{x1:0.05,y1:0.7,x2:0.1,y2:1}},
 ACC:{type:'CUSTOM_CUBIC_BEZIER',easingFunctionCubicBezier:{x1:0.3,y1:0,x2:0.8,y2:0.15}},
 FLING:{type:'CUSTOM_CUBIC_BEZIER',easingFunctionCubicBezier:{x1:0.15,y1:0.85,x2:0.3,y2:1}},
 FLING2:{type:'CUSTOM_CUBIC_BEZIER',easingFunctionCubicBezier:{x1:0.15,y1:0.85,x2:0.45,y2:1}}})[e]
 || (Array.isArray(e)&&e[0]==='S'?{type:'CUSTOM_SPRING',easingFunctionSpring:{bounce:e[1]}}:{type:'EASE_OUT'});
// kfs = [[t, valore, easing-verso-questo-kf], ...]; SCALE_XY usa VECTOR {x,y}
const K=(n,f,kfs)=>n.applyManualKeyframeTrack({type:'PROPERTY',name:f},{keyframes:kfs.map(([t,v,e],i)=>{
 const k={timelinePosition:t,value:f==='SCALE_XY'?{type:'VECTOR',value:{x:v,y:v}}:{type:'FLOAT',value:v}}; if(i) k.easing=EZ(e); return k;})});
// colore del testo: n.manualKeyframeTracks={...n.manualKeyframeTracks,fills:{0:{keyframes:[{timelinePosition,value:{type:'COLOR',value:{r,g,b,a:1}},easing}]}}}
const TOUCH=(n,t0,tr,drag)=>{K(n,'OPACITY',[[t0-0.06,0],[t0+0.02,1,'EO'],[tr,1,'L'],[tr+0.25,0,'EO']]);
 K(n,'SCALE_XY',[[t0-0.06,0.8],[t0+0.02,1,'EO'],[tr,1,'L'],[tr+0.25,0.85,'EO']]);
 if(drag){K(n,'TRANSLATION_X',drag.map(([t,x,y,e])=>[t,x,e||'L'])); K(n,'TRANSLATION_Y',drag.map(([t,x,y,e])=>[t,y,e||'L']));}};
const RIP=(frame,onda,t0,tEnd)=>{K(frame,'OPACITY',[[t0-0.01,0],[t0,1,'H'],[tEnd-0.2,1,'L'],[tEnd,0,'EO']]); K(onda,'SCALE_XY',[[t0,0.06],[t0+0.35,1,'EO']]);};
```
Ripple: ellisse di raggio = distanza massima dal punto di tocco ai 4 angoli, centrata sul tocco, dentro il
frame clip dell'elemento. Colore: #1A1C1E @0.10–0.14 su superfici chiare, bianco @0.28 sul bottone blu.

## 4. Tracce — Demo navigazione (T = 19,9 s)
```json
{
 "tocco Accedi (250,322)": "TOUCH 0.90→1.18",  "ripple accedi (24,298,354,48 r24)": "RIP 0.92→1.42",
 "Accedi CORNER_RADIUS": [[0.90,24],[1.02,12,"EO"],[1.20,12,"L"],[1.45,24,["S",0.4]]],
 "S10/pre OPACITY": [[1.45,1],[1.62,0,"EI"],[19.12,0,"L"],[19.45,1,"EO"]],
 "S10/pre SCALE_XY": [[1.45,1],[1.75,1.08,"EI"],[19.12,1.04,"H"],[19.45,1,"DEC"]],
 "S10/navbar TRANSLATION_Y": [[1.60,104],[2.05,0,"DEC"],[18.95,0,"L"],[19.35,104,"ACC"]],
 "S10/home OPACITY": [[1.60,0],[1.95,1,"DEC"],[4.55,1,"L"],[4.68,0,"EI"],[7.56,0,"L"],[7.85,1,"EO"],[8.55,1,"L"],[8.71,0,"EI"],[9.85,1,"H"],[14.60,1,"L"],[14.76,0,"EI"],[15.90,1,"H"],[19.0,1,"L"],[19.15,0,"EI"]],
 "S10/home SCALE_XY": [[1.60,0.92],[1.95,1,"DEC"],[7.56,0.94,"H"],[7.85,1,"DEC"],[9.85,0.95,"H"],[10.30,0.95,"L"],[10.70,1,"DEC"],[15.90,0.95,"H"],[16.35,0.95,"L"],[16.75,1,"DEC"]],
 "S10/home TRANSLATION_X": [[8.55,0],[9.00,-60,"EMPH"],[9.85,0,"H"],[14.60,0,"L"],[15.05,-60,"EMPH"],[15.90,0,"H"]],
 "stagger ingresso Home (4 gruppi: saluto+icone / Apple Bill / Operazioni / Patrimonio)": "start 1.66+0.06·i: OPACITY [[s,0],[s+0.3,1,EO]], TRANSLATION_Y [[s,16],[s+0.4,0,DEC]]",
 "S10/home/content TRANSLATION_Y": [[2.60,0],[2.76,-50,"L"],[3.70,-380,"FLING"],[17.30,-380,"L"],[17.45,-335,"L"],[18.20,0,"FLING2"],[18.34,24.9,"EO"],[18.62,0,["S",0]]],
 "S10/home/content SCALE_Y (stretch in cima)": [[18.20,1],[18.34,1.025,"EO"],[18.62,1,["S",0]]],
 "S10/home/topbar OPACITY": [[2.62,0],[2.85,1,"EO"],[17.95,1,"L"],[18.15,0,"EO"]],
 "tab Operazioni": {
  "tocco (120.6,798)": "TOUCH 4.50→4.62", "ripple nel riquadro dell'indicatore 64×32": "RIP 4.52→4.95",
  "indicatore/Operazioni OPACITY": [[4.54,0],[4.56,1,"L"],[7.45,1,"L"],[7.60,0,"EI"]],
  "indicatore/Operazioni SCALE_X": [[4.55,0.02],[5.00,1,["S",0.4]],[7.45,1,"L"],[7.60,0.02,"EI"]],
  "indicatore/MyPoste OPACITY": [[4.60,1],[4.72,0,"EI"],[7.45,0,"L"],[7.47,1,"L"]],
  "indicatore/MyPoste SCALE_X": [[4.55,1],[4.72,0.02,"EI"],[7.45,0.02,"L"],[7.90,1,["S",0.4]]],
  "icona piena Operazioni OPACITY": [[4.60,0],[4.80,1,"EO"],[7.50,1,"L"],[7.70,0,"EO"]],
  "icona contorno Operazioni": "inverso", "icona piena MyPoste": [[4.60,1],[4.75,0,"EO"],[7.50,0,"L"],[7.70,1,"EO"]],
  "etichette fills": "#44474E ↔ #003575 su 4.60–4.80 e 7.50–7.70",
  "S10/ope OPACITY": [[4.66,0],[4.95,1,"DEC"],[7.45,1,"L"],[7.58,0,"EI"]], "S10/ope SCALE_XY": [[4.66,0.94],[4.95,1,"DEC"]],
  "S10/ope/content TRANSLATION_Y": [[5.70,0],[5.85,-45,"L"],[6.75,-300,"FLING"],[8.0,0,"H"]],
  "S10/ope/topbar OPACITY": [[5.72,0],[5.95,1,"EO"],[8.0,0,"H"]],
  "tocco MyPoste (40.2,798)": "TOUCH 7.40→7.52 + RIP 7.42→7.85"},
 "Bacheca (shared axis X + predictive back)": {
  "tocco campanella nella topbar (278,68) + ripple circolare 40": "TOUCH 8.40→8.50, RIP 8.41→8.75",
  "S10/bac OPACITY": [[8.71,0],[9.00,1,"EO"],[10.45,1,"L"],[10.62,0,"EI"]],
  "S10/bac TRANSLATION_X": [[8.55,60],[9.00,0,"EMPH"],[9.85,0,"L"],[10.30,16,"EO"],[10.62,240,"EI"]],
  "S10/bac SCALE_XY": [[9.85,1],[10.30,0.9,"EO"],[10.62,0.86,"EI"]],
  "S10/bac CORNER_RADIUS": [[9.85,0],[10.30,32,"EO"]],
  "tocco dal bordo (6,440)": "TOUCH 9.85→10.30, drag X [[9.85,0],[10.30,110,EO],[10.55,124,EO]]",
  "S10/fondale gesto indietro OPACITY": [[9.84,0],[9.85,1,"H"],[10.75,1,"L"],[10.76,0,"H"],[15.89,0,"L"],[15.90,1,"H"],[16.80,1,"L"],[16.81,0,"H"]]},
 "S10/indietro (b = 9.85, 12.85, 15.90)": "OPACITY [b+.05,0][b+.25,1,EO][b+.45,1,L][b+.57,0,EO]; SCALE_XY [b+.05,.6,H][b+.30,1,S.3][b+.45,1][b+.57,.8,EO]; TRANSLATION_X [b+.05,-16,H][b+.45,6,EO]",
 "Patrimonio (container transform dalla card 16,178,368×148)": {
  "tocco (150,252) + ripple card r16": "TOUCH 11.30→11.42, RIP 11.31→11.60",
  "S10/pat OPACITY": [[11.44,0],[11.45,1,"H"],[13.75,1,"L"],[13.80,0,"H"]],
  "S10/pat WIDTH": [[11.45,368],[11.95,402,["S",0.15]],[13.25,402,"L"],[13.75,368,"EMPH"]],
  "S10/pat HEIGHT": [[11.45,148],[11.95,874,["S",0.15]],[13.25,874,"L"],[13.75,148,"EMPH"]],
  "S10/pat TRANSLATION_X": [[11.45,16],[11.95,0,["S",0.15]],[12.85,0,"L"],[13.25,16,"EO"],[13.75,16,"EMPH"]],
  "S10/pat TRANSLATION_Y": [[11.45,178],[11.95,0,["S",0.15]],[13.25,0,"L"],[13.75,178,"EMPH"]],
  "S10/pat SCALE_XY (predictive back)": [[12.85,1],[13.25,0.9,"EO"],[13.75,1,"EMPH"]],
  "S10/pat CORNER_RADIUS": [[11.45,16],[11.95,0,["S",0.15]],[12.85,0,"L"],[13.25,32,"EO"],[13.75,16,"EMPH"]],
  "S10/pat/scheda OPACITY": [[11.45,1],[11.60,0,"EO"],[13.30,0,"L"],[13.55,1,"EO"]],
  "S10/pat/content OPACITY": [[11.58,0],[11.85,1,"EO"],[13.25,1,"L"],[13.40,0,"EI"]],
  "tocco bordo": "TOUCH 12.85→13.25 drag X 110/124"},
 "Carte (shared axis X + predictive back)": {
  "tocco tessera Carte (295,461) + ripple r16": "TOUCH 14.40→14.52, RIP 14.41→14.75",
  "S10/car OPACITY": [[14.76,0],[15.05,1,"EO"],[16.50,1,"L"],[16.67,0,"EI"]],
  "S10/car TRANSLATION_X": [[14.60,60],[15.05,0,"EMPH"],[15.90,0,"L"],[16.35,16,"EO"],[16.67,240,"EI"]],
  "S10/car SCALE_XY": [[15.90,1],[16.35,0.9,"EO"],[16.67,0.86,"EI"]], "S10/car CORNER_RADIUS": [[15.90,0],[16.35,32,"EO"]],
  "tocco bordo": "TOUCH 15.90→16.35 drag X 110/124"},
 "ritorno in cima": "tocco (220,380) TOUCH 17.30→17.45 drag Y [[17.30,0],[17.45,45],[17.70,80,EO]]",
 "sfondo vivo (4 campi gialli: pre, home, pat, car)": {
  "luce #FAE700 WIDTH": [[0,340],[4.975,410,"EIO"],[9.95,340,"EIO"],[14.925,410,"EIO"],[19.9,340,"EIO"]],
  "luce HEIGHT": [[0,240],[6.633,280,"EIO"],[13.267,230,"EIO"],[19.9,240,"EIO"]],
  "luce OPACITY": "0.95↔0.70, periodo 6.633",
  "ombra #E4CF0C WIDTH": "380↔320, periodo 9.95", "ombra OPACITY": "0.75↔0.40, periodo 9.95"}
}
```
Momenti: 0–0,9 prelogin · 0,9 tocco Accedi (ripple + shape morph 24→12→24) · 1,45–1,95 fade-through con
scala (shared axis Z) + navbar che sale + stagger · 2,6–3,7 flick Home (topbar si colora) · 4,5–5,0 tab
Operazioni (pillola che si espande dal centro, molla 0,4) · 5,7–6,75 scroll Operazioni · 7,4–7,9 tab Home ·
8,4–9,0 campanella → Bacheca (shared axis X) · 9,85–10,7 predictive back · 11,3–11,95 container transform
Patrimonio · 12,85–13,8 predictive back che rientra nella card · 14,4–15,05 Carte (shared axis X) ·
15,9–16,75 predictive back · 17,3–18,62 flick in cima con stretch · 19,0–19,45 fade-through al prelogin.

## 5. Tracce — Demo Home · scroll (T = 10,0 s)
```json
{
 "S10/home/content TRANSLATION_Y": [[0.60,0],[0.76,-50,"L"],[1.80,-430,"FLING"],[2.70,-430,"L"],[2.86,-480,"L"],[3.90,-880,"FLING"],[4.80,-880,"L"],[4.94,-935,"L"],[5.55,-1115,"FLING2"],[5.75,-1154.8,"EO"],[6.25,-1115,["S",0]],[7.30,-1115,"L"],[7.45,-1060,"L"],[8.55,0,"FLING2"],[8.70,29.8,"EO"],[9.05,0,["S",0]]],
 "S10/home/content SCALE_Y": [[5.55,1],[5.75,1.04,"EO"],[6.25,1,["S",0]],[8.55,1,"L"],[8.70,1.03,"EO"],[9.05,1,["S",0]]],
 "S10/home/topbar OPACITY": [[0.62,0],[0.85,1,"EO"],[8.30,1,"L"],[8.50,0,"EO"]],
 "tocchi": "flick1 (300,640) TOUCH 0.60→0.76 dragY 0/-50/-95 · flick2 (290,660) 2.70→2.86 · flick3 (300,650) 4.80→4.94 dragY -55/-100 · su (220,330) 7.30→7.45 dragY +55/+100",
 "sfondo": "come sopra con periodi 5.0 (WIDTH luce, ombra) e 3.333 (HEIGHT/OPACITY luce)"
}
```
**Stretch overscroll ancorato al bordo** (SCALE_Y ruota attorno al centro del nodo): con contenuto alto `H`
(qui 1989, centro c = 994,55) la compensazione è `ΔTY = (p0 − c)·(1 − s)`, con `p0` = punto del contenuto
che deve restare fermo: in fondo p0 = H → s 1,04 dà ΔTY = −39,8; in cima p0 = 0 → s 1,03 dà ΔTY = +29,8.
SCALE_Y e TY nello stesso intervallo e con lo stesso easing, così la relazione vale a ogni istante.
Scroll massimo = −(H − 874).

## 6. Trappole incontrate
1. **I cloni ereditano le tracce del team** (le schermate S10 discendono dalle animazioni «ANIMA»): nella
   Home `Group 75/76/77/52` avevano `TRANSLATION_Y 0→−387 a 2 s`, `Rectangle 2691` un'OPACITY, i
   `Rectangle 2724` (pillola icone) un fill animato, la card Patrimonio un TY. Risultato: «Il mondo Poste»
   sale sopra Operazioni mentre il resto scorre. **Prima di scrivere: `manualKeyframeTracks = {}` su tutti i
   discendenti del clone** (anche sui cloni dei pezzi riusati, es. la scheda del container transform).
2. **Rifinire con la sorgente, non con la teoria**: avevo attribuito il difetto 1 a un conflitto fra tracce
   annidate sullo stesso asse; era falso. Tracce TX/TY/SCALE annidate (pagina → content → figli) si
   compongono correttamente.
3. **Elementi nascosti di proposito**: `Group 124` (avatar «A» della Home) ha opacità 0 nell'originale; una
   traccia OPACITY 0→1 lo accende. Non includere nello stagger nodi con `opacity 0`.
4. **Fade-through**: con lo schermo grigio le dissolvenze passavano dal grigio; schermo **bianco** e un rect
   grigio separato (`fondale gesto indietro`) acceso solo nei predictive back.
5. **Uscita del predictive back**: opacità e traslazione insieme = due pagine semitrasparenti sovrapposte.
   Tenere opacità 1 fino a metà e far scivolare a destra (TX 16 → 240, EI) poi sparire.
6. **Container transform**: WIDTH/HEIGHT crescono dall'angolo in alto a sinistra, quindi la posizione si dà
   con TX/TY (partenza = posizione della card sullo schermo, con lo scroll già applicato); figli MIN/MIN.
   Con molla 0,15 l'overshoot sborda di pochi px ma lo schermo ritaglia.
7. Indicatore che si espande dal centro: `SCALE_X 0.02→1` (WIDTH crescerebbe da sinistra).
8. Status bar dentro auto-layout (Patrimonio, Carte): opacità 0, non visible=false.
9. `findOne` non trova i testi dentro un'istanza annidata: per «Accedi» si stacca prima l'header, poi
   l'istanza `button` 354×48.
10. `setTimelineDuration` accetta anche di **accorciare** (clone della demo da 19,9 → 10 s).
11. Icone Material: «Material Symbols Rounded» accetta `variationSettings: {FILL:1, wght:400, GRAD:0}`
    via `fontName`: icona piena e contorno sono lo stesso glifo.
12. `rm` con glob relativi è bloccato nel sandbox: estrarre i fotogrammi in cartelle nuove (`frames.py`).

## 7. Prelogin in ridisegno (nota del coordinatore)
Il prelogin vive solo in `S10/pre` (2885:52824) → `S10/pre/content` (clone di 2884:42019). Per sostituirlo:
clonare il nuovo frame dentro `S10/pre` a (0,0), rimuovere status bar/home indicator iOS, azzerare le sue
tracce, eliminare il vecchio `S10/pre/content`. Le tracce di pagina (`S10/pre` OPACITY/SCALE_XY) restano.
Da rifare solo: ripple `S10/ripple/accedi` (24,298,354,48 → nuova scatola del bottone), tocco
`S10/tocco/accedi` (centro del bottone), CORNER_RADIUS del bottone, «luce che respira» nel campo giallo.
