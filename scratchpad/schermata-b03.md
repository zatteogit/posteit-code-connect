# `b03 · Concept B (Tabella)` — cancello visivo (29/08)

**Chiusa senza correzioni proprie.** Σ **0** (2252 · 1784 · 1982,1875 · 2085, il kit alla
cifra), blocchi 8×8 **12,66 / 7,98 / 9,20 / 7,55 %**, 200 altezze **555 590,4052**.

I due difetti di famiglia li aveva chiusi il giro di `b01`; qui il gate li ha verificati sul
**terzo** consumatore. In più `b03` è l'unica delle cinque con l'asse `colonne`, e monta
`colonne=6+6` a lg e `5+7` alle altre tre — cioè il `col-sm-5 col-lg-6` del kit, voce per voce.

## I residui, misurati

| regione | minimo | diff |
|---|---|---|
| lg 864..935 (503 blocchi, picco 101,9) | `dy=+1` | 5,53 |
| lg 1224..1271 (252, picco 107,1) | `dy=+1` | 5,27 |
| md 920..959 (341, picco 53,3) | `(0,0)` | 18,58 |
| sm 832..895 (223) | `(0,0)` | 7,64 |
| xs 400..479 (76) | `(0,0)` | 3,86 |
| xs 592..703 (foto) | `(0,0)` | 8,44 |

La sola con diff a due cifre — `md 920..959` — è il paragrafo coi tre link inline: guardata a
scala 2, testo, andate a capo e link (blu, sottolineati) **coincidono**; i 18,58 sono
l'antialiasing su tre righe di prosa fitta.

## Il pattern, censito sulle cinque pagine

`.picture-pattern` in Figma porta l'asset che il kit chiede, pagina per pagina:

| | classi del kit | asset |
|---|---|---|
| b01 b02 menu | `mode-dark` + `pattern-02` | `bg-pattern-abstract-dark-02` |
| **b03** | `mode-light` + `pattern-03` | `bg-pattern-abstract-03` |
| b04 | `mode-light` + `pattern-02` | `bg-pattern-abstract-02` |
| b05 | pattern **commentato via** nel markup | nodo **spento** |

> `#content-abstract.concept-b.mode-dark .picture-pattern.pattern-02` (`core.css:8797`) è
> l'**unica** variante scura: `pattern-03` non ne ha una, quindi su `b03` il modo non
> discrimina. Il censimento vale più della verifica su una pagina sola — è la stessa forma
> del join per banda: chiedere a *tutti* i consumatori che cosa vogliono, non a quello che si
> ha in mano.
