# `b04` e `b05` — scomposte, non ancora corrette (14/08)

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

## Cosa serve al prossimo giro

1. Trovare il **compensatore +34** nell'hero di `b05` (e il +8 di `b04` a md) — si fa
   scomponendo l'hero cella per cella, non guardando il totale.
2. Ricostruire la **nota** di `b05` (18 a xs, 34 da sm) dentro `template=base`, come è stato
   fatto per `tabella`.
3. Il **−8 di `b04`** da sm in su: una delle tre celle, da isolare.
4. I due residui di tier componente già nominati nel giro `tabella` valgono anche qui, perché
   la cella del bottone è la stessa: **i due bottoni non si impilano a xs** e la **cella prezzo
   è una composizione**. Dettaglio in [`schermata-b03.md`](schermata-b03.md).
