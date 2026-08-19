# Schermata `home` — diario del ciclo per schermata

Kit: `pages/posteit/home.shtml`. Frame Figma: `home · Homepage — {xs,sm,md,lg}`
(`12704:65514`, `12704:82266`, `12704:91959`, `12603:56132`), page «Pagine di esempio».
Aperta il 19/08 con Σ **9923** — la piu' lontana dal kit fra le schermate con form.

## 1. La scomposizione, e i dieci blocchi contro nove

Testata e piede combaciano al pixel (96/108/108/108 e 541/443/597/597): **tutto il
delta sta in `main`**. Il kit rende **nove** blocchi `main > .content`, Figma ne ha
**dieci** — e non e' un blocco in piu' a caso: Figma spezza in due il blocco che nel kit
contiene sia «Cerca spedizioni» (una `.row.visible-md.visible-lg`) sia «Servizi in
evidenza», e in fondo tiene un `content (pills basic)` che nel kit **non esiste**
(`.main-pills-basic` sta *dentro* il blocco della campagna, non e' un blocco suo).

Allineamento e delta di partenza (contributo = altezza + margine, cioe' cio' che il
blocco porta al flusso):

| kit | Figma | xs | sm | md | lg |
|---|---|---|---|---|---|
| hero (`content-multiwrap`) | 0 `hero-homepage` | 0 | 0 | 0 | 0 |
| `content` (Cerca sped. + Servizi) | 1+2 | +48 | −246 | −128 | −96 |
| `content-main` (mosaic) | 3 | **+1936** | +665 | +556 | +596 |
| `content` (campagna alfa) | 4 | +11 | −33 | −33 | −33 |
| `content` (picture-stretch ×4) | 5 | +372 | +124 | +124 | +122 |
| `content` (trendy-01) + `content` (trendy-02/03) | 6 | +204 | +232 | +204 | +130 |
| — | 7 `pills basic` | +74 | +98 | +106 | +108 |
| `content` (media object) | 8 | −146 | −63 | −63 | −63 |
| `content slick-h-scroll` (Notizie) | 9 | **+2481** | +1207 | +675 | +753 |
| **Σ** | | **+4980** | **+1984** | **+1441** | **+1517** |

L'aritmetica torna alla cifra a tutte e quattro le bande, e questo e' il cancello della
scomposizione: due dei nove pezzi — Notizie e content-main — spiegano da soli l'89 % del
delta a xs. Sono **gli stessi due**: nel kit sono caroselli `slick-h-scroll`, in Figma
righe `WRAP` che impilano le card.

## 2. Notizie — chiuso a delta 0 alle quattro bande (19/08)

Il modello del kit, misurato dal DOM (`sonda_dom.mjs`) e da non ri-derivare:

| | xs | sm | md | lg |
|---|---|---|---|---|
| blocco | **645** | **605** | **699** | **627** |
| `margin-top` della `.content-heading` | 24 | 24 | 24 | 24 |
| `.content-heading` | 36 | 36 | 36 | 42 |
| suo `margin-bottom` + `.row-space` `margin-top` | 8+16 | 8+16 | 8+24 | 8+24 |
| pista (`.slick-track`) | 422 | 390 | 468 | 390 |
| card (`.panel-cards`) | 321×414 | 348×390 | 298×468 | 364×390 |
| gutter fra le card | 24 | 24 | 24 | 24 |
| **distacco pista → puntini** | **15** | 15 | 15 | 15 |
| `ul.slick-dots` | 24 | 24 | 24 | 24 |
| `.row-space` `margin-top` della CTA | 16 | 16 | 24 | 24 |
| `.btn-container.btn-container-center` | **44** | 36 | 36 | 36 |
| `padding-bottom` del blocco | 40 | 40 | 40 | 40 |

I 44 di xs sono 36 + il `margin-bottom: 8` che `.btn-container` ha **solo a xs**
(`core.css:12744`) e che resta dentro la `col-xs-12` perche' quella galleggia.

Il **15** e' costante alle quattro bande, ed e' esattamente cio' che la descrizione di
`.atoms/carousel-dots` gia' dichiarava («va posata 15px SOTTO il fondo del pannello»):
il componente dei puntini costruito il 19/08 per la campagna serve questo carosello
senza una riga di lavoro in piu' — stesso tema slick di default, stessi 28/16 × 13,19,
stesso gap 16.

**In Figma**: la `row row-space` diventa il contenitore verticale `[pista, slick-dots]`
con `itemSpacing 15`; la pista e' `HORIZONTAL` + `NO_WRAP` + **`clipsContent`**, altezza
fissa; le 7 card sono `FIXED` alle misure del kit. Sotto, una `row row-space (CTA)`
centrata con `button-group/default` e un `button/default/on-light` `Size=xs Type=secondary`.

> **La CTA non e' un bottone di testo, ed e' il campionamento della vernice a dirlo.**
> `.btn.btn-xs.btn-secondary.m-0` sembra parente di `.btn-xs.btn-default` — la coppia che
> la lezione del ghost `CTA` mandava su `button/text/*` — ma rende **fondo bianco, bordo
> 1px `#0047BB`, raggio 30**, cioe' un secondario contornato. Avevo gia' istanziato
> `button/text/default` quando l'ho misurato: 196 contro 195,52 di larghezza col
> componente giusto, 187 con quello sbagliato. *Prima di scegliere la famiglia, campiona
> il colore: due bottoni con la stessa classe base possono stare in due famiglie diverse.*

> **Una sonda scopata al blocco e non all'elemento misura l'oggetto sbagliato senza
> errore.** `.content.slick-h-scroll .btn` pescava i bottoni **dentro le card di
> notizia** (131,61 × 36, padding 2/0, trasparenti) e non la CTA del blocco (195,52 × 36,
> padding 2/20, bianca col bordo blu). Due bottoni veri, misure plausibili entrambe, e il
> selettore non fallisce: il discriminante e' stato `.btn-container-center`.

### Tre trappole dello SLOT, pagate qui

> **I figli EREDITATI di uno slot non si rimuovono, ma si spengono.** `remove()` su un
> figlio ereditato di `button-group/default` non solleva e non fa niente — il mio ciclo
> con `try/catch` ha riportato `tolti: 0` e sarebbe passato per riuscito. `visible = false`
> invece attecchisce. La conseguenza pratica e' che un gruppo con **un** bottone si
> costruisce spegnendo i due ereditati e appendendo il proprio.

> **E per leggerli devi prima disattivare `skipInvisibleInstanceChildren`.** Dopo averli
> spenti, `slot.children` ne restituiva **uno**: la lettura successiva ha creduto che il
> mio bottone fosse sparito. E' la trappola gia' scritta per `layout/page-shell`, qui in
> forma piu' cattiva perche' e' il tuo stesso spegnimento a farli sparire.

> **Una scrittura dentro uno slot appena creato invalida i fratelli nella STESSA call.**
> Creare l'istanza del gruppo e poi iterare `slot.children` fallisce con «Node not found»
> sul primo figlio. La forma che funziona e' **clonare un gruppo gia' corretto**: il clone
> porta con se' gli override, cioe' i due ereditati spenti e il bottone giusto. Le bande
> xs, sm e md sono state fatte cosi', clonando quella di lg.

**Esito**: blocco **645 · 605 · 699 · 627**, il kit al pixel; pagina 11638,99 · 7221 ·
7011 · 6655 → **9157,99 · 6014 · 6336 · 5902**; Σ **9923 → 4807**. Cancello: 196 altezze,
**195 ferme**, la sola `home` mossa, e il calo del totale (546.504,04 → 541.388,04)
coincide alla cifra con la somma delle sue quattro bande.

## 3. Aperte, misurate

1. **`content-main` (mosaic)**: +1936 / +665 / +556 / +596. Stessa classe di Notizie a
   xs e sm (il kit ha due `.content-wrap`, uno `hidden-md hidden-lg slick-h-scroll` e uno
   `hidden-xs hidden-sm` a griglia); Figma ne ha uno solo, a `WRAP`.
2. **`content (pills basic)`**: blocco che nel kit non esiste, +74 / +98 / +106 / +108.
3. **trendy**: Figma ne fa un blocco solo con tre card a tutta larghezza; il kit ha due
   blocchi, il secondo con due `col-sm-6`.
4. **picture-stretch ×4**: +372 / +124 / +124 / +122.
5. **Cerca spedizioni**: in Figma e' visibile a xs e sm, nel kit la riga e'
   `visible-md visible-lg`.
6. **media object**: −146 / −63 / −63 / −63.
