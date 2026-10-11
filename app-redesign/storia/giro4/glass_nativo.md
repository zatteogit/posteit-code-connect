# Glass nativo Figma · ricetta Apple (iOS & iPadOS 27 Community, file Tdwp9L63d0b8RqUldfEfRh) — direttiva utente 30/09 sera
«Per come applicare il glass, fai riferimento al kit Apple iOS 27.» Sostituisce, per il VETRO, la ricetta manuale di `glass_plus.md` (BACKGROUND_BLUR + fill bianco/navy + filo in gradiente). Restano valide le regole di brand di `glass_plus.md` e `regole.md`.

## Struttura (misurata su «Tab Bar Buttons / BG» e sui pulsanti tondi della toolbar)
Ogni superficie di vetro = un contenitore «BG» con DUE figli sovrapposti della stessa misura e raggio:
1. **«Fill + Shadow»** (sotto) — FRAME, clip on, raggio della forma (1000 per pillole/cerchi)
   - fills (dal basso): SOLID #000000 25% NORMAL · SOLID #FFFFFF 25% NORMAL · SOLID #444444 60% **LINEAR_DODGE** · SOLID #F8F8F8 20% **LUMINOSITY**
   - effects: DROP_SHADOW #000 2% y8 r15 · DROP_SHADOW #E8E8E8 100% LINEAR_BURN spread 0,5 (bordo) · DROP_SHADOW #D0D0D0 LINEAR_BURN x−1,25 spread −0,75 · DROP_SHADOW #D0D0D0 LINEAR_BURN x+1,25 spread −0,75 (tutti showShadowBehindNode false)
2. **«Glass Effect»** (sopra) — FRAME senza fill, clip on, stesso raggio
   - effects: **GLASS** {radius 6, refraction 0,7, depth 30, lightAngle 0, lightIntensity 0,25, dispersion 0,2, splay 0,2} · INNER_SHADOW #E6E6E6 LINEAR_BURN y+40 r30 spread −40 · INNER_SHADOW #282828 LINEAR_DODGE y−40 r10 spread −40 · INNER_SHADOW #282828 LINEAR_DODGE y+40 r10 spread −40
Il contenuto (icone, testi) sta SOPRA il BG, fuori dai due livelli.
API: `node.effects=[{type:'GLASS',visible:true,radius:6,refraction:0.7,depth:30,lightAngle:0,lightIntensity:0.25,dispersion:0.2,splay:0.2}, …]` — verificato scrivibile nel nostro file (30/09).

## Adattamento alle nostre proposte (interpretazione, da dichiarare)
- Il kit è su fondo chiaro neutro: i quattro fill sono una tinta neutra. Sulle proposte **scure** (navy, aurora, Notte) il vetro nativo si legge già: si parte dalla stessa ricetta e, solo se il contrasto dei testi non regge, si aggiunge sotto un fill navy #0B1A3A 20–35% — mai i vecchi 42–55%.
- Sulle superfici **grandi** (card 370×200) si tiene la stessa ricetta; raggio della card (24–28) al posto di 1000.
- BACKGROUND_BLUR manuale, filo in gradiente e velo speculare della ricetta vecchia **si tolgono** dove si applica il nativo (doppio effetto = pesante, ed è ciò che l'utente ha chiesto di alleggerire).
- Verifica sempre AA sul render (il vetro nativo è più trasparente del nostro).

## Adattamento misurato sulla Nazionale (30/09 sera) — vale per tutti i fondi SATURI o SCURI
- I quattro fill neutri Apple su un fondo blu saturo danno testo bianco ~2,0:1; aggiungendo navy 35% sotto solo ~2,3:1. **Soluzione adottata**: dentro «Fill + Shadow» i 4 fill neutri si SOSTITUISCONO con UN fill della tinta del fondo, basso: navy #0B1A3A **20%** (su azzurro/navy), oppure la tinta del tema al 20–40% (es. #1560BD 40% sulla card azzurra). Le 4 drop shadow e il livello «Glass Effect» restano identici alla ricetta Apple. Risultato Nazionale: testo bianco 5,2–7,1:1.
- Sui fondi CHIARI (neutri caldi, cielo chiaro, bianco): si parte dai 4 fill Apple; se il testo scuro regge (≥4,5:1) si tengono, altrimenti si aggiunge un bianco 30–50% NORMAL in cima allo stack.
- Sul GIALLO pieno il vetro nativo fa crema: lì il pannello resta bianco quasi pieno (97%) come deciso sulla declinazione Giallo, con GLASS solo sul bordo (livello «Glass Effect» sopra), da verificare a occhio.
- Verifica sempre: screenshot scala 1, AA sui testi, giallo pallido <12%.

## Verifica sul kit (30/09 notte) — cosa il kit dice in più, e correzioni alla ricetta
Letto in `Tdwp9L63d0b8RqUldfEfRh`: page Materials (set `Liquid Glass - Regular - Small/Medium/Large`), page Tab Bars (`Tab Bar - iPhone Duo` 12887:20935, `_Tab Bar Button - iPhone Duo` 12887:21456), page Toolbars (`_Buttons - 48pt` 5720:47981, `Toolbar - Top - iPhone Duo` 12883:6008), Examples › iPhone Duo (`Examples/Tab Bars`, screen 12887:22059).
- La ricetta sopra è ESATTA per `Regular - Small · Mode=Light, Active=True, Prominent=False` (pillole e cerchi 48). Confermati alla cifra fill, drop shadow, GLASS e inner shadow.
- **Il kit ha un modo DARK, e sostituisce la «tinta unica 20%» sui fondi scuri**: `Regular - Small · Mode=Dark`: «Fill + Shadow» = un solo fill #999999 17% **LUMINOSITY**; DS #000 4% y8 r15 · DS #A6A6A6 LINEAR_BURN s0,5 · DS #A6A6A6 LINEAR_BURN x∓1,25 s−0,75. «Glass Effect» = GLASS (stessi parametri) · IS #E6E6E6 LINEAR_BURN y+40 r30 s−40 · IS #1A1A1A LINEAR_DODGE y−40 r10 s−40 · IS #1A1A1A LINEAR_DODGE y+40 r10 s−40. Icone #F5F5F5.
- Sui fondi **saturi** (Nazionale) il Dark del kit dà icone bianche a 4,6:1: si aggiunge SOTTO il fill del kit un navy #0B1A3A 20% NORMAL → 5,7–6,5:1. È l'unico punto in cui la «tinta 20%» sopravvive, come adattamento al Dark e non al posto suo.
- Varianti Medium/Large (pannelli, r34): Light = #FFFFFF 70% LIGHTEN + #BFBFBF 10% DARKEN, DS #000 25% y8 r48 + tre DS #DBDBDB; Glass Effect con fill #FFFFFF MULTIPLY e GLASS radius **16**. Dark = #1A1A1A 70%/90% LUMINOSITY + 100% LIGHTEN, DS #000 45% y8 r48, DS #A6A6A6. (Non usate sulle barre; da usare se si rifanno le card.)
- Prominent (pulsante tinto): «Fill + Shadow» senza fill, poi «White Backing» #FFFFFF 100% e «Tint» #0088FF LINEAR_BURN, poi «Glass Effect».
- **Geometria iPhone Duo** (Vertical Bar 84, x 382 sul chiuso, contenuto a x 12): Button Group verticale 48×164, padding 10/6, tre simboli 36 a passo 18; Tab Bar 48 di larghezza, tab 48×48, gap 2, padding 6 (5 tab = 260); Search 48×48 a 12 sotto. Niente stroke: il bordo è la DS #E8E8E8 spread 0,5. Il BG è ASSOLUTO sotto i contenuti.
- **Selection** (tab attiva) = RECTANGLE #EDEDED (Dark #121212) raggio 100, 44 di larghezza a 2 dal bordo del vetro, SOPRA il BG e sotto l'icona; icona attiva #0088FF con due layer (#FFFFFF 50% + tinta LINEAR_BURN). Da noi: la pillola resta nel colore del tema (#EEDC00/#003575 o accento), stessa posizione, dentro il vetro.
- Sul kit la barra Duo galleggia su contenuto a tutta larghezza (la Toolbar Top è larga 466/951): il vetro si legge solo se sotto c'è contenuto o fondale. Il kit stesso, su fondo bianco, rende la pillola grigio chiaro con il bordo luminoso.
- Sul **giallo pieno** (Tema Giallo) tenuto l'adattamento: «Fill + Shadow» = #FFFFFF 97% + le 4 DS del kit, «Glass Effect» intatto.
