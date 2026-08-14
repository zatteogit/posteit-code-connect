# `b04` e `b05` — **chiuse a Σ0** (14/08)

> **Esito**: entrambe a **delta zero alle quattro bande**, e il «+34 da trovare» non esisteva.
> La scomposizione qui sotto e' quella che ha portato alla diagnosi; l'esecuzione e la
> correzione della diagnosi stanno in fondo.


Le due Concept B più vicine al kit dopo il giro del 14/08: `b04` **Σ16** (+0 / −8 / +0 / −8) e
`b05` **Σ22** (−22 / +0 / +0 / +0). Il `content-main` di entrambe è **già a delta 0** — è la
correzione di famiglia del mattino — quindi tutto il residuo sta nell'hero.

## La misura

`#content-abstract` blocco + margine, kit dal DOM (protocollo `--fermo`) contro i frame Figma:

| | xs | sm | md | lg |
|---|---|---|---|---|
| `b04` hero | **0** | **−8** | 0 | **−8** |
| `b05` hero | **−22** | 0 | 0 | 0 |

E dentro l'hero, `.abstract-advantage`:

| | xs | sm | md | lg |
|---|---|---|---|---|
| `b04` kit | 194 | 222 | 238 | 238 |
| `b04` Figma | 194 | 214 | 230 | 230 |
| **Δ** | 0 | **−8** | **−8** | **−8** |
| `b05` kit | 98 | 102 | 118 | 118 |
| `b05` Figma | 76 | 68 | 84 | 84 |
| **Δ** | **−22** | **−34** | **−34** | **−34** |

> **`b05` è la trappola già scritta in `CLAUDE.md`, in forma pura.** La pagina è a Σ22 e a
> sm·md·lg è a **delta zero**; il suo `abstract-advantage` sbaglia di **−34 a tutte e tre
> quelle bande**. Da qualche parte nell'hero c'è un **+34 esatto** che lo cancella. Correggere
> l'advantage da solo farebbe *salire* il numero di pagina, e sembrerebbe una regressione.
> Prima di toccare, va trovato il compensatore.

> **E `b04` ha lo stesso fenomeno in piccolo**: a **md** la pagina è a 0 e l'advantage a −8.
> Solo a sm e lg i due numeri coincidono.

## Struttura del kit, da non ri-derivare

`b04` — `template=boxed`, `padding-top` 8 a xs e **16 da sm** (utility `pt-2 pt-sm-3`), poi la
`.row`:

| banda | `advantage-spec` (`col-sm-12 col-md-10`) | nota | bottone | riga | adv |
|---|---|---|---|---|---|
| xs | 70 | 36 | 52 | 186 (+28 di margini che escono) | 194 |
| sm | 86 | 52 | 68 | 206 | 222 |
| md · lg | 86 | 52 | 84 | 222 | 238 |

`b05` — `template=base`, **nessun `padding-top`**, e la riga ha **due sole celle**:

| banda | nota | bottone | riga = adv |
|---|---|---|---|
| xs | 18 | 52 | 98 (+28 di margini) |
| sm | 34 | 68 | 102 |
| md · lg | 34 | 84 | 118 |

Figma dà `76 · 68 · 84 · 84`: a sm·md·lg è **esattamente la sola cella del bottone**, cioè
**la nota non c'è**. A xs c'è qualcosa (76) che non corrisponde a nessuna delle due celle.

> **Il conto delle celle è più informativo del delta.** `68 = 68` e `84 = 84` non sono
> «vicini»: sono *identici* alla cella del bottone, e questo dice che manca un pezzo intero,
> non che un pezzo è sbagliato di poco.

## A md le due pagine istanziano la variante `lg` del template

Su entrambe, il frame `md` monta `template=…, breakpoint=lg` dell'`abstract-advantage`. Il kit
dà md e lg identici (238 e 118), quindi oggi non produce differenza — ma è una **variante che
non corrisponde alla banda**, cioè la firma del difetto «pin al modo sbagliato» già censita in
questo progetto. Va guardata quando si tocca il template, non prima.

---

# L'esecuzione — e il «+34» che non c'era

## Il compensatore non è un difetto: è un `min-height`

Scomposto l'hero di `b05` cella per cella, il +34 cercato **non esiste**. A sm e md
`.abstract-wrap` ha **`min-height: 290px`**, a lg **`356px`**; il contenuto naturale della
colonna di testo è 208 (sm) e 310 (lg), quindi **il clamp domina** e un errore di −34
dentro l'advantage non arriva mai all'altezza della colonna. A xs `min-height` è `auto`, e
lì il difetto si vede tutto.

> **Un difetto assorbito da un clamp non ha bisogno di un secondo difetto per sparire.**
> Avevo scritto «da qualche parte c'è un +34 esatto che lo cancella» e messo l'avvertimento
> in consegna: era la spiegazione giusta per la forma sbagliata. La differenza pratica è
> grossa — cercare un secondo difetto porta a scavare dove non c'è niente, mentre riconoscere
> un clamp dice subito che **la correzione è sicura e a costo zero** sulle bande clampate.

## `b05`: la nota è di pagina, non di template

`template=base` in Figma rende **76 · 68 · 84 · 84**, che è **esattamente il kit di `a04`** —
il modello era giusto. È `b05` ad aggiungere un `<p class="fs-extrasmall … mt-1 mt-sm-2">`
(testo segnaposto anche nel kit: *«Lorem ipsum dolor sit amet mea examine.»*), 18 di altezza,
margini 4/8 a xs e 8/8 da sm.

Modellata come **BOOLEAN `nota` di default `false`** sulle 4 varianti `base` — la forma già
usata per `content-pattern` il 13/08 — e accesa sulle 4 bande di `b05`. Effetto: **+22 a xs**
(che chiude la pagina) e **zero a sm·md·lg**, dove il clamp assorbe, esattamente come predetto.
`a04` non si è mossa di un pixel.

## `b04`: gli 8 del `margin-bottom` dei box

Il box `.advantage-detail-spec-boxed` misura **78** in entrambi — non era lui. La cella
`.advantage-spec` del kit misura **86** perché il box porta un **`margin-bottom: 8`** che ne
esce. In Figma lo slot `Box` non lo aveva: aggiunto come `paddingBottom` sulle varianti
`sm`·`md`·`lg`.

> **La scatola giusta e il totale sbagliato dicono che il difetto è fuori dalla scatola.**
> Confrontare il box (78 = 78) avrebbe chiuso l'indagine con un «tutto a posto»; è il
> confronto della **cella** (86 contro 78) a nominare il margine.

E poi il ricalcolo: messo il padding, lo slot passava a 86 **ma gli antenati restavano
fermi** — geometria stantia. Sbloccati col round-trip sull'asse dell'altezza (primario se il
frame è verticale, counter se è orizzontale), **solo dove era già `AUTO`**, 48 nodi.

## Cancello

- **193 frame fermi**, 3 mossi: `b04` sm e lg **+8**, `b05` xs **+22**. Nessun altro.
- `a05` usa lo stesso `template=boxed` e **non si è mossa**: le sue istanze di pagina
  sovrascrivono lo slot. Da guardare quando toccherà a lei, non ora.
- `b04` **2135 · 1743 · 1919,1875 · 1960** e `b05` **2039 · 1697 · 1919,1875 · 1946**: il kit
  al pixel alle quattro bande.

> ⚠ **`menu` è temporaneamente fuori dalla page** (decisione dell'utente, 14/08). La
> camminata ne trova **196**, non 200, e una guardia sul totale a 200 fallisce a ragione: va
> passata a 196 finché la schermata non rientra. La riga di `menu` resta nella base, altrimenti
> salta la guardia di `classifica.py` sulle 50 chiavi.

## Resta

I due residui di tier componente già nominati nel giro `tabella` valgono anche qui, perché la
cella del bottone è la stessa: **i due bottoni non si impilano a xs** e la **cella prezzo è una
composizione**. Dettaglio in [`schermata-b03.md`](schermata-b03.md). Su `b04` e `b05` non
mordono: le loro altezze sono già quelle del kit.
