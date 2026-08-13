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

## Passo 2 — i quattro delta attribuiti, e tornano al centesimo

Figma dichiara il margine `.content` come `paddingBottom` **dentro** il blocco, il kit come
`margin-bottom` **fuori**: per confrontare si scorpora il padding.

| | blocco 1 (ricerca+filtri) | blocco 2 (mappa) | margine sotto b2 | blocco 3 (legenda) | **totale** |
|---|---|---|---|---|---|
| xs | −5,02 | −8 | +8 | **−145** | −150,02 |
| sm | −5,02 | 0 | 0 | **−61** | −66,02 |
| md | −5,02 | +8 | −8 | **−61** | −66,02 |
| lg | −5,02 | +8 | −8 | **−19** | −24,02 |

Le somme coincidono con i delta di `main` a tutte e quattro le bande: la scomposizione è
completa, non resta nulla di non attribuito.

### Il difetto grosso: la legenda non è mai stata costruita

`ul.list-inline` in Figma è **vuota** — 390×32 a xs e 1140×32 a lg, `p8/0/0/0`, zero figli.
Vale da sola **−145 · −61 · −61 · −19**, cioè quasi tutto il Σ306.

Il kit (misurato dal DOM su 414 · 768 · 1200) ha **cinque** voci
`li.me-4.text-note`, ciascuna con un `<img>` e un'etichetta:

| | |
|---|---|
| testo | 16/24, colore **`#5D5E61`** (`.text-note`) |
| immagine | larga 35, `me-2` = **8** di gap col testo |
| fra le voci | `me-4` = **24** |
| altezza voce | **43** (42 dalla seconda riga in giù) |
| larghezze | 162,92 · 144,63 · 199,2 · 199,2 · 199,2 |
| allineamento | `text-xs-left` a xs, **`center`** da sm |

E **va a capo**: `ul` alta 169 a xs (4 righe), 85 a sm (2), 43 a lg (1). In Figma il frame è
`H` con `wrap=NO_WRAP` — va portato a `WRAP`, che è la ricetta già scritta in `CLAUDE.md`
(`HORIZONTAL` + `WRAP` + `minWidth`, mai `layoutMode: VERTICAL` per banda).

> **I cinque pin NON sono nella library esterna.** `ico-pin-pt.png`,
> `ico-pin-puntoposte.png`, `ico-pin-locker.png` sono asset di pagina del kit, e una ricerca
> su `wh4cIS4loTocyflgpCl1ce` non trova nessun pin di mappa. Vale la regola già applicata a
> `cart-promo.png`: **non si importano e non si ridisegnano** — segnaposto che si dichiari
> tale nel nome del nodo, e buco di library da segnalare a chi la possiede.

### Gli altri due, più piccoli

- **Blocco 1: −5,02 costante alle quattro bande.** Un delta uniforme che non dipende dalla
  larghezza: candidato a metrica di testo o a un padding, non a un riflusso. La frazione
  `,02` è la stessa che compare in tutte le altezze di questa pagina.
- **Blocco 2 (mappa): l'altezza è FISSA 600 in Figma**, mentre il kit dà **358 · 600 · 592 ·
  592** — cioè a sm coincide *per caso*, ed è la banda su cui il difetto sarebbe invisibile.
  Il margine sotto è **24 fisso** dove il kit dà il ritmo `.content` 16 · 24 · 32 · 32
  (`component/main/section/margin-bottom`, che esiste già e ha 25 consumatori).

## Prossimo passo

1. costruire la legenda (5 voci, `WRAP`, segnaposti dichiarati per i pin);
2. legare il margine del blocco 2 a `component/main/section/margin-bottom` e sbloccare
   l'altezza della mappa;
3. poi il −5,02, che a quel punto sarà l'unico residuo.
