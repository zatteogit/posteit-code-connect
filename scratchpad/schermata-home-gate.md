# `home` — cancello visivo (26/08)

`home` era **chiusa sui numeri** (Σ 0,06) e in `RIAPERTE_VISIVO`: questo giro esegue il
confronto affiancato alle quattro bande. Diff a blocchi 8×8
**16,54 / 12,17 / 8,52 / 7,12 % → 16,16 / 12,14 / 8,49 / 6,82 %**, e il **checksum delle 200
altezze è rimasto 555.652,88 alla cifra** per tutto il giro: nessuna delle correzioni sotto
muove un pixel, ed è il motivo per cui erano sopravvissute a ogni cancello numerico.

## Passo 0 — nessun commento

Nessun pin aperto è ancorato dentro i quattro frame di `home`, e nessuno sta sul Container
della sezione Homepage. Verificato risalendo la catena dei 38 nodi pinnati.

## Guardie di forma

Il kit passa **50 pagine su 50** (`misura_forma.mjs`): nessuna pagina varia il numero di
blocchi `main > .content` o di immagini fra le bande. È questo che rende ogni varianza in
Figma un difetto per costruzione.

## 1. Le illustrazioni del carosello servizi (16 nodi)

Il kit riusa **quattro** asset ciclicamente sulle otto voci — `ico-generic-sim`,
`-risparmio`, `-document`, `-ppay` — e in Figma erano tutte **equivalenti di libreria
dichiarate** nel nome (`ico-generic-risparmio → Rendimenti (equivalente di libreria)`).

La regola del 16/08 era stata seguita; la **cascata degli asset del 19/08 la supera**, e per
due dei quattro l'asset vero era **già nella page `Asset`**: `ico-generic-risparmio` (80×80,
creato da §11 il 21/08 per `brand`) e `ico-generic-document` (64×64). Su `home` nessuno li
aveva montati.

Scambiati **16 nodi** (2 a xs, 4 a sm, 5 a md, 5 a lg), tutti a 80×80 come dà il kit
(`background-size: 80px` di `.keybtn-large`).

> **La cascata era già stata percorsa per un'altra pagina, e nessuno l'aveva riportata qui.**
> §11 ha creato l'asset per i `.keybtn` di `brand`; `home` usa gli stessi quattro file del
> kit nello stesso carosello, e continuava a montare l'equivalente. *Un asset aggiunto alla
> page `Asset` chiude il buco solo per i consumatori che qualcuno va a ricablare.*

⚠ **Restano `ico-generic-sim` e `ico-generic-ppay`**, che nella page `Asset` non ci sono: per
loro vale ancora l'equivalente, e la resa combacia bene. Terzo gradino della cascata, da fare.

## 2. La pista del carosello non aveva il padding del kit (3 bande)

`.slick-list` del carosello servizi ha **`padding: 0 8`** da sm in su e **0 a xs** (misurato a
414/768/1024/1334). In Figma era 0 ovunque, quindi tutte le voci partivano 8px più a sinistra:
prima voce a **12 / 30 / 85** contro i **20 / 38 / 93** del kit. Il campionamento delle colonne
d'inchiostro sulle otto icone dava uno scarto **costante di −7/−8**, che è la firma di uno
spostamento e non di un contenuto diverso.

Dopo: 20 / 38 / 93, il kit al pixel. Le **larghezze** delle voci erano già giuste
(119 · 122 · 119 · 144).

## 3. Le card trendy scure: un pin `Theme = light` che scavalcava il contenitore

Nel kit `home` ha tre card trendy e **due sono `mode-dark`** (`cards-trendy-01` e `-03`;
`-02` è `mode-stretch` e basta). Su fondo scuro `.btn-default` prende la regola
`.mode-dark .btn-default` (`core.css:10069-10086`) e il testo è **bianco**; in Figma la CTA
rendeva **`#1A1C1E`**.

Due difetti sovrapposti:
1. le card `mode-dark` non avevano il pin **`Theme = dark`**;
2. il bottone dentro (`button/text/on-concept`) aveva un pin **`Theme = light` proprio**, che
   scavalcava il tema del contenitore anche dopo la correzione (1).

Corretti tutti e due: pin `dark` sulle due card scure, pin `light` **tolto** dai bottoni
dentro. Ora le CTA sono `[255,255,255]` sulle quattro bande. La card non scura è stata
saltata dalla guardia e resta nera, com'è nel kit.

> **La prima card rendeva già bianco, ma per un'altra strada**: il suo TEXT era legato a
> `color/text/inverted` (bianco fisso) invece che a `Theme/text`. Due card gemelle con due
> soluzioni diverse per lo stesso problema — l'incoerenza fra fratelli, che qui ha nominato il
> difetto senza bisogno del kit.

> ⚠ **E una sonda mia sbagliava il nome del modo.** Leggevo `coll.modes.find(m => m.id === v)`
> dove la chiave è **`modeId`**: il risultato era `undefined`, e per due giri ho creduto che il
> pin puntasse a una collection non locale — il difetto dei 17 componenti in backlog dal
> 01/08. Era un banale pin `light` sulla collection viva. *Un campo letto col nome sbagliato
> non dà errore: dà `undefined`, che si legge come «non trovato» e manda a cercare una causa
> più esotica di quella vera.*

## ⚠ Aperto, con la misura: la terza riga del paragrafo è ritagliata

Le quattro `cards-picture-stretch-02` a xs mostrano **due righe** dove il kit ne dà **tre**
(`<p class="line-clamp line-clamp-2 line-clamp-xs-3">`). Misurato in Figma: il TEXT è alto
**72** e porta `maxHeight: 72` — cioè **il clamp è modellato giusto** — ma il suo contenitore
`p` è alto **50** con `clipsContent: true` e `layoutSizingVertical: FILL`, quindi la terza riga
viene tagliata (`absoluteRenderBounds` 44).

Il contenitore prende 50 perché è `FILL` in un `wrap` che hugga: va portato a `HUG`, o il wrap
deve dargli 72. **Non l'ho fatto** perché la card cresce di 22 e `home` è a Σ 0,06: serve prima
la misura kit-side della card, che questa sonda non ha ottenuto —
`document.querySelector('.panel-cards-picture')` prende la **prima** card della pagina, che a
md e lg è dentro un carosello non renderizzato (h=0). *Terza volta in questa sessione che un
selettore generico misura l'oggetto sbagliato: va scopato al blocco.*

## Perché `home` resta ⬜

Il cancello è stato **eseguito** e ha prodotto tre correzioni verificate, ma lascia un difetto
**aperto e nominato** (la terza riga ritagliata, 4 card × 4 bande). Marcarla chiusa direbbe una
cosa falsa: si chiude quando quel residuo è misurato e risolto.

Il diff resta alto a xs (**16,16 %**) per la ragione già scritta il 19/08: `home` ha **18
riempimenti immagine**, quasi tutti segnaposto dichiarati, e ognuno accende la propria area
intera. *La percentuale dice dove guardare, non quanto sei lontano.*
