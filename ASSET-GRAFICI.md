# Asset grafici poste.it — specifiche per componente

Estratto da **«POSTE.IT | LINEA GUIDA ASSET GRAFICI»**, COM/Digital Media, lug-26
(58 pagine, fornito dall'utente il 06/08). È l'unica fonte di queste misure: **non stanno nel
DOM né nel CSS**, perché descrivono ciò che il *grafico deve produrre*, non ciò che il browser
rende. Il kit le assume e non le dichiara.

Va letto insieme al resto del metodo con una avvertenza: qui la verità **non** è il DOM
renderizzato. È un documento, e i documenti invecchiano — se una misura del DOM contraddice
questa tabella, vince il DOM e questa riga va segnata come sospetta.

## Nomenclatura dei file

```
<nomeComponente>-<nomeAsset>-<descrizione>@<scala>.<estensione>
```

- `<nomeComponente>` — il componente UI (`conceptB`, `cardPicture`, `cardReactive`, …)
- `<nomeAsset>` — il tipo (`sfondo`, `soggetto`, `orizzontale`, `verticale`, `estesa`, …);
  **facoltativo** se l'asset è unico
- `<descrizione>` — il contenuto, a discrezione dell'editor (`postepayEstate`, `promoFebbPacchi`)
- `@<scala>` — `@2x`; se assente si assume `@1x`
- `.<estensione>` — `.webp`, `.svg`, `.jpg`

Esempi dal documento: `cardPicture-orizzontale-postepayEstate@2x.webp`,
`conceptB-soggettoXS-promo300Digital@2x.jpg`, `conceptB-background-ipsum.svg`,
`pillsShowcase-verticaleBasso-appBancoPosta.webp`.

## Area focus

> «Per garantire la visibilità del soggetto della creatività su tutti i device, per alcuni asset
> grafici il designer dovrà considerare una specifica **focus area** intorno alla porzione
> dell'immagine che deve essere **sempre visualizzata, in qualsiasi breakpoint**.»

È una **porzione dichiarata dell'asset**, con misura e origine, non una scelta di inquadratura.
Dove il documento dice `Area focus: n/a` la scelta è libera.

## Le tre INTRO, che sono i «concept»

Il concept è una proprietà **dell'introduzione (l'hero)**, non dei blocchi che stanno sotto.
Nessuna regola CSS `.concept-a`/`.concept-b` tocca `.advantage-detail-spec` — verificato — ma
`.concept-a` ha **44** regole e `.concept-b` ne ha **45**: sono due rese complete e diverse.

| | dove si usa | asset | forma |
|---|---|---|---|
| **Concept A** | pagine prodotto (foglia) e gamma | **1** | immagine dentro un «balloon» circolare; cerchio di sfondo celeste **#F2F8FF parte del componente, da non produrre** |
| **Concept A PROMO** | pagine foglia e gamma | **2** | desktop: balloon; **XS: immagine orizzontale**, con sagoma ellittica al bordo inferiore **applicata dal componente** |
| **Concept B** | pagine prodotto di maggiore rilevanza commerciale; home e landing **dentro il Banner Carousel** | **4** | multilayer, immagine ancorata al **vertice basso-sinistro**; testo nero su fondi chiari o bianco su fondi scuri |

### Concept A — asset unico
`526*526 px` @1x · area focus **alto-sx** `377*303 px` a `X 45 Y 87` · webp @2x trasparente
`1052*1052` sRGB · `conceptA-ipsum@2x.webp`

### Concept A PROMO — 2 asset
1. Soggetto SM: `526*526` @1x · focus **alto-sx** `377*303` a `X 45 Y 87` · webp @2x trasparente
   `1052*1052` · `conceptAPromo-ipsum@2x.webp`
2. Soggetto XS: `767*270` @1x · focus **alto-cx** `345*243` a `X 212 Y 0` · webp @2x
   `1534*540`

### Concept B — 4 asset
1. Soggetto LG: `580(min)–940(max) * 470` @1x · focus **alto-sx** `404*448` a `X 0 Y 0` ·
   webp @2x trasparente `1160min*940` sRGB · `conceptB-soggettoLg-ipsum@2x.webp`
2. Soggetto MD: `580*470` @1x · focus **alto-sx** `394*435` a `X 0 Y 0` · webp @2x trasparente
   `1160*940`
3. Soggetto XS: `767*270` @1x · focus **alto-cx** `345*243` a `X 204 Y 0` (nella variante
   «promo» `X 211`) · webp @2x `1534*540` sRGB · `conceptB-soggettoXs-ipsum@2x.webp`
4. Background: `4096*470 px` · **svg** · `conceptB-background-ipsum.svg`

Con sfondo fotografico: la foto va **mascherata**, con attenzione allo spazio del soggetto dal
bordo destro e alla parte oltre la piega orizzontale.

## Le card

| componente | asset | dimensioni @1x | area focus |
|---|---|---|---|
| **Card Reactive** | unico | `743*360` | n/a |
| **Card Picture** | orizzontale | `556*275` | centro alto `456*212` a `X 50 Y 0` |
| | estesa | `743*195` | centro alto `274*185` a `X 204 Y 0` |
| | verticale | `160*280` | alto sx `150*186` |
| **Card Comparison** | unico | `743*195` | centro `274*195` a `X 235 Y 0` |
| **Card Detailed BG** | estesa | `743*285` | cx `334*275` a `X 204 Y 0` |
| | verticale | `310*500` | `291*258` |
| **Card Detailed BG Simulatore** | estesa | `743*285` | cx `334*275` a `X 204 Y 0` |
| | verticale | `310*800` | `291*258` |
| **Pills Showcase** | estesa | `743*285` | alto cx `334*275` a `X 204 Y 0` |
| | verticale | `310*650` | `278*270` |
| **Card Trendy** | soggetto | `520*360` | n/a |
| | background | `1138*1138` | basso sx `334*360` |
| **Banner Campaign Alfa** | orizzontale | `520*360` | cx `350*360` a `X 85 Y 0` |
| | estesa | `743*360` | n/a |

Tutti in **webp @2x**, sRGB; i background di Concept B in **svg**.

## Che cosa ne discende, per la library

1. **Copertura**: il kit ha **6 pagine concept-a** (`a01`…`a06-promo`) e **5 concept-b**
   (`b01`…`b05`). In Figma le quattro famiglie `hero/scheda-prodotto/*` sono ancorate **tutte**
   a `.content.display-pop.concept-a`: **Concept B e Concept A PROMO non hanno famiglia.**
   Misurato sul DOM, il concept B è una resa diversa — fondo `#EEF0FF`, `::after` alto 29,
   padding `24/0/16/0` a xs contro `40/0/40/0` da sm, altezza 572 a xs contro 370 a sm.
2. **Il cerchio celeste #F2F8FF del Concept A è del componente, non dell'asset.** Un segnaposto
   Figma che lo includa nell'immagine sta modellando male il confine.
3. **La sagoma ellittica del Concept A PROMO a XS la applica il componente**, non il grafico.
4. **L'area focus è una proprietà dell'asset e va rappresentata**: dove il documento la
   dichiara, l'inquadratura non è una scelta libera. È la risposta alle domande «questa foto può
   essere top, center o bottom?» e «se non cambi la foto, l'inquadramento sul focus non
   funziona».

## Carousel della home ⇄ intro Concept B: la differenza, dal kit

Il documento la dice in una riga — «il carousel mostra in sequenza paginata una serie di
creatività realizzate nel **formato intro concept B**» — e il kit la conferma: è **lo stesso
contenuto in due gusci diversi**, e il discriminante è **su quale nodo sta la classe
`concept-b`**.

| | intro di scheda prodotto | slide del carousel |
|---|---|---|
| markup | `div.content.display-pop.concept-b…#content-abstract` › `div.content-wrap` | `div.hero-h-scroll-element` › `div.content-wrap.concept-b.content-bg` |
| `concept-b` sta su | **`.content`** | **`.content-wrap`** |
| padding del guscio | `24/0/16/0` a xs, `40/0/40/0` da sm | `16/0/32/0` a ogni larghezza |
| sfondo | `#EEF0FF` (o `bg-color-custom-*`) | pieno, `#0047BB` nell'esempio, o immagine inline |
| `::after` | **sì, alto 29** | **no** |
| colore testo | `#1A1C1E` (`mode-light`) | `#FFFFFF` (`mode-dark`) nell'esempio |
| altezza resa | 572 / 370 / 470,19 / 469 | 628 / 405 / 470 / 470 |
| ripetizione | uno per pagina, con `id="content-abstract"` | **cinque** per `content-hero-00.html`, dentro `.hero-h-scroll` |

Dentro, la composizione è la stessa: `abstract-heading`, `abstract-advantage`,
`advantage-detail-spec advantage-detail-spec-boxed`, CTA. Le altezze quasi coincidono a md e lg
(470 contro 470,19) e divergono a xs e sm, ed è **solo** il padding del guscio a farlo.

### Il valore in evidenza è una firma del concept

| | classe del valore |
|---|---|
| `scheda-concept-a05-boxed` (Concept A) | `fs-medium fw-bold mb-0 **text-emphasis**` ×3 |
| `scheda-concept-b04-boxed` (Concept B) | `fs-medium fw-bold mb-0` ×3 |
| `content-hero-00.html` (carousel, Concept B) | `fs-medium fw-bold mb-0` ×9 |

Cioè: **in Concept A il valore è blu, in Concept B no** — e il carousel segue il Concept B,
come deve. È la stessa distinzione che in Figma qualcuno aveva provato a modellare con le
varianti `fill 1` e `fill 2` di `.building-blocks/advantage-detail-spec/boxed`, che infatti
hanno il prezzo nero: la distinzione era vera, il fondo azzurro con raggio 16 no.

## Correzioni misurate il 06/08 (atto 127)

Il documento è del grafico, il kit è del browser, e su tre punti non coincidono. Vince il
DOM, come dichiarato in cima.

1. **Concept B usa due asset, non quattro.** Il `<picture>` delle cinque pagine `b*` ha tre
   bande (`≥1200`, `≥768`, `≤767`) ma le prime due **puntano allo stesso file**: il
   «soggetto LG» e il «soggetto MD» sono un asset solo. E il **background `svg` non è mai
   usato**: `.picture-pattern` è commentato via nel markup di tutte e cinque, quindi non
   rende e non si modella. Voce in `PIANO.md`, da segnalare a chi tiene il kit.
2. **Il valore in evidenza non è una firma del concept.** `text-emphasis` sul
   `.price-detail` compare in `a03`, `a05`, `a06` e **non in `a01`**; in B non compare mai.
   La riga «in Concept A il valore è blu» qui sopra vale per tre pagine A su quattro con un
   prezzo, e va letta come correlazione editoriale, non come regola.
3. **`mode-promo` non appartiene a Concept A.** Il kit lo mette su `a06` (concept A) e su
   `b05` (concept B). Le undici pagine sono undici punti di una griglia `concept ×
   contenuto`, non undici componenti — ed è la ragione della forma di `hero/intro`
   (atto 127).
