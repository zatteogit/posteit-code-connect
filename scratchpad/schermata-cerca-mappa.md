# Schermata `cerca-mappa` — ciclo per schermata (aperta 13/08)

Scelta con `python3 tools/gate/classifica.py --form`: prima aperta della fascia «con form»
dopo la chiusura di `vol-01`. **Σ|Δ| 306,06** — `−150 / −66 / −66 / −24`.

⚠ `cerca-mappa` sta nella sezione **Cerca**, una delle tre che disegnano il frame `lg` a
**1200** (con Assistenza e Login). Il confronto visivo a lg va fatto contro
`scratchpad/kit-render/cerca-mappa-1200.png`, non contro il 1334.

Frame di pagina: xs `12704:56592` · sm `12704:56646` · md `12704:56700` · lg `12603:27797`.

## Passo 1 — la scomposizione, e dove NON guardare

Kit misurato dal DOM (`tools/gate/sonda_dom.mjs`, protocollo `--fermo`), Figma dai quattro
frame.

| banda | testata kit/Figma | `main` kit/Figma | piede kit/Figma | **Δ `main`** |
|---|---|---|---|---|
| xs 414 | 96 / 96 | 850,02 / **700** | 541 / 541 | **−150,02** |
| sm 768 | 108 / 108 | 1052,02 / **986** | 443 / 443 | **−66,02** |
| md 1024 | 108 / 108 | 1070,02 / **1004** | 597 / 597 | **−66,02** |
| lg 1200 | 108 / 108 | 1048,02 / **1024** | 597 / 597 | **−24,02** |

> **Testata e piede combaciano al pixel a tutte e quattro le bande**: l'intero Σ306 sta
> dentro `main`. È la stessa firma con cui si è aperta `banner`, e vale come il risultato
> più utile del primo passo — dice dove *non* misurare.

## I tre blocchi del kit

`main > .content` sono **tre** a tutte e quattro le bande (guardia di forma: il numero non
varia col breakpoint, quindi ogni varianza in Figma sarebbe un difetto per costruzione).

| banda | blocco 1 | blocco 2 | blocco 3 | margini fra i blocchi |
|---|---|---|---|---|
| xs 414 | 243,02 | 358 | 217 (+ `padding-bottom` 40) | 16 · 16 |
| sm 768 | 271,02 | 600 | 133 (+ 40) | 24 · 24 |
| md 1024 | 281,02 | 592 | 133 (+ 40) | 32 · 32 |
| lg 1200 | 301,02 | 592 | 91 (+ 40) | 32 · 32 |

I margini fra i blocchi sono il ritmo `.content` già modellato in
`component/main/section/margin-bottom` (16 · 24 · 32 · 32) — da verificare che sia quello il
portatore, non un letterale.

> Il **blocco 2** è il candidato principale: è il più grosso, ed è l'unico che cambia
> parecchio fra xs (358) e sm (600) mentre gli altri due si muovono poco. Il `−150` di xs
> non può venire da lì soltanto, però: 358 è già più del salto.

> La frazione **`,02`** compare nel kit a tutte e quattro le bande e in Figma mai — stessa
> osservazione fatta su `vol-01` con `,91`: quasi certamente una metrica di testo, non una
> spaziatura. Dice dove non guardare.

## Prossimo passo

Scomporre `Contenuto` lato Figma nei tre blocchi corrispondenti e attribuire i quattro
delta blocco per blocco, **prima** di guardare gli screenshot: il confronto di altezze serve
a decidere dove misurare, l'affiancamento a scala 1 a dire che cosa.

Scatti del kit già pronti in `scratchpad/kit-render/cerca-mappa-{414,768,1024,1200,1334}.png`
(protocollo `--fermo`, non si rifanno).
