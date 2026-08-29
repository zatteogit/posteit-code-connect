# Concept B: il pattern dietro al soggetto (rilievo dell'utente, 29/08)

> *«nei concept b, in parecchie manca il pattern dietro al soggetto principale. Ricordo che
> può esserci sia un pattern separato che no, che un'animazione»*

**Voce aperta, con la misura di partenza già presa.** Va chiusa nel giro della fascia `b01`–`b05`,
che sono le prossime ⬜.

## Le tre cose sono distinte, e vanno tenute distinte

| | che cos'è | dove sta |
|---|---|---|
| `bg-color-custom-0N` | il **fondo** della sezione: un SVG 4096×470 con un gradiente verticale a due stop | `#content-abstract` |
| `.picture-pattern pattern-0N` | il **pattern dietro al soggetto** — è questo il rilievo | dentro `.picture-wrap` |
| `.animation-objgroup animation-0N-objgroup` | le **bolle/particelle**, cioè l'animazione | fratello di `.picture-wrap` |

## Censimento del markup: tutte e cinque le pagine hanno tutte e tre le cose

| pagina | fondo | pattern | animazione |
|---|---|---|---|
| `b01` | `bg-color-custom-01` | **`picture-pattern pattern-02`** | `animation-01-objgroup` |
| `b02` | `bg-color-custom-01` | **`picture-pattern pattern-02`** | `animation-02-objgroup` |
| `b03` | `bg-color-custom-04` | **`picture-pattern pattern-03`** | `animation-01-objgroup` |
| `b04` | `bg-color-custom-02` | **`picture-pattern pattern-02`** | `animation-01-objgroup` |
| `b05` | `bg-color-custom-05` | **`picture-pattern pattern-02`** | `animation-02-objgroup` |

⚠ **Contraddice una nota di `CLAUDE.md`** («sono 5 pagine, non 6 — `b05` non ha nessun
`.animation-objgroup`»): nel markup ce l'ha. La nota era misurata dal DOM, quindi o l'elemento
c'è e non rende, o la nota è sbagliata — **da verificare misurando, non rileggendo**.

## Reso dal DOM a 414 (le altre tre bande da misurare nel giro)

`.picture-pattern` rende **880 × 270 a `x = −233`**, cioè `left: 50%` + `translateX(-50%)` su
una banda da 414, con `background-size: auto 270px` e questi asset:

| pagina | asset |
|---|---|
| `b01`, `b02` | `bg-pattern-abstract-dark-02.png` |
| `b03` | `bg-pattern-abstract-03.png` |
| `b04` | `bg-pattern-abstract-02.png` |
| `b05` | (da misurare: la sonda si è fermata prima) |

`.animation-objgroup` rende **414 × 270** a `x = 0`, sovrapposto alla `.picture-wrap`
(390 × 270 a `x = 12`), cioè **a tutta banda**, non alla colonna.

> ⚠ Da non ri-derivare quando si aprirà la voce: `-dark-` nel nome dell'asset dipende dal
> **fondo**, non dalla pagina — due pagine con lo stesso `bg-color-custom-01` portano lo stesso
> pattern scuro. È il verso che il censimento deve verificare, non assumere.

## Che cosa manca di misurare prima di correggere

1. il reso alle altre tre bande (a xs `.picture-pattern` è ridichiarato da `core.css` — v. la
   nota su `concept-b .picture-pattern` in `CLAUDE.md`: 880×270 a xs, 940×470 altrove);
2. **quali dei cinque, in Figma, il pattern ce l'hanno e quali no** — il rilievo dice
   «parecchie», e il conto va fatto sui 20 frame;
3. se il portatore è la main di `hero/intro` (`concept=b`) o l'istanza di pagina: l'asset
   cambia con la pagina, quindi la scelta è per istanza e il **meccanismo** per main — la
   forma già usata per `content-pattern`.
