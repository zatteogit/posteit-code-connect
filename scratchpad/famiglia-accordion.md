# `component/accordion/*` — la famiglia chiusa (28/08)

Dodici variabili, **quattro senza consumatori** dal censimento del 27/08. Misurate contro
il kit (`cerca-spedizioni`, DOM a 414 e 1334, **identico alle due larghezze**):

| elemento | reso | padding |
|---|---:|---|
| `.panel-group .panel-heading` | **40** | `6 / 0 / 6 / 0` |
| `.accordion-toggle` | 28 | `4 / 0 / 4 / **24**` |
| `.panel-body` | — | `8 / 0 / 16 / 0` |
| indicatore `::after` | — | **assoluto, `right: 0`, `top: 6`** (`core.css:10691-10701`) |

**Cancello: le quattro parti del dump identiche alla cifra** (555 630,4052), zero sbordi.

## La riserva dell'indicatore era 56 invece di 24

È il difetto vero del giro, ed è di **larghezza** — per questo nessuna delle 200 altezze
lo vedeva. Il `Toggle` aveva `paddingRight: 24` **più** `itemSpacing: 8` **più** un
indicatore da 24 nel flusso: riserva **56**. Nel kit la riserva è **24 e basta**, perché
l'indicatore è un `::after` **assoluto a `right: 0`** e il `padding-right: 24`
dell'`.accordion-toggle` serve solo a impedire che l'etichetta ci finisca sotto.

Misurato su `cerca-spedizioni`@1334: il toggle è **894** con `padding-right: 24`, quindi
l'etichetta ha **870**. Figma le dava `894 − 24 − 8 − 24 = 838`: **32px in meno su ogni
accordion del file** (198 istanze).

> **In auto-layout la traduzione fedele di «riservo spazio per un elemento assoluto» non è
> un padding: è l'elemento nel flusso.** Indicatore `FIXED 24` (`indicator/size`),
> `paddingRight: 0`, `itemSpacing: 0` → l'etichetta ha `larghezza − 24` e l'icona sta al
> bordo, che sono esattamente le due cose che il kit rende. Con il padding *e* l'elemento
> la riserva si conta due volte, e in mezzo ci finisce pure un gap che nel kit non esiste.

E le 200 altezze non si sono mosse di un centesimo: 32px di etichetta in più non hanno
fatto rientrare nessuna riga. *Un difetto di sola larghezza è invisibile al cancello, e
correggerlo lo resta.*

## `header-padding-y`: 12 era il gradino di scala più vicino, non una misura

Valeva **12**, alias a `spacing/gap/md`. Il kit dà **6** al `.panel-heading` e **4**
all'`.accordion-toggle`: due elementi annidati che in auto-layout hanno un portatore solo,
quindi **10** — ed è esattamente quello che i cinque `Toggle` rendevano già, come
letterale. Corretto il valore e legato: zero pixel.

> **Resta un letterale di proposito.** 10 non è un passo della scala (`spacing/1` = 8,
> `spacing/3-2` = 12): è la somma di due misure del kit, e chiamarlo `spacing/…`
> renderebbe falsa la sua ancora. È la stessa scelta già argomentata per il `+16` di
> `Card/picture`.

## Le quattro deprecate

| token | ragione |
|---|---|
| `item/header-padding-right` (24) | la riserva non è un padding: v. sopra. I 24 li porta ora `indicator/size`, che è l'elemento vero |
| `item/header-gap` (8) | nel kit non c'è nessuno spazio fra etichetta e indicatore |
| `item/body-padding-bottom` (16) | il modello usa la SOMMA che cade sullo stesso lato — `body/padding-bottom` (32·40·48·48) = i 16 del `.panel-body` più il `margin-bottom` della pillola dentro |
| `icon/disabled-opacity` (0.4) | il kit **non usa l'opacità**: `.panel-pills-disabled` (`core.css:9750-9757`) cambia il colore a `#C6C6C9 !important`, e la variante `disabled=true` lo fa già, legata a `color/neutral/80` |

> **Un token che modella un MECCANISMO che il kit non usa è peggio di un valore
> sbagliato.** `disabled-opacity` non era 0,4 al posto di 0,5: era l'opacità al posto del
> colore. E il componente aveva già la cosa giusta, quindi il token non ha mai reso niente
> — la sua sola funzione era far credere a chi lo trova che il kit spenga con l'opacità.

⚠ **`.panel-pills-disabled` è CSS morto**: non compare in nessun markup del kit. La
variante Figma resta perché la regola esiste ed è misurabile, ma va saputo.

## Nove token su dodici hanno la descrizione generata a modello

`padding-x`, `header-padding-right`, `body-padding-top`, `body-padding-bottom`,
`border-width`, `indicator/size`, `pills-gap`, `header-padding-y`, `icon/disabled-opacity`
portano tutte la stessa forma — «Token di **componente** per `accordion`: `X`. Valori per
modo — …» — cioè **nessuna ancora**. Sono state coniate insieme, e solo alcune sono state
poi cablate: le quattro orfane sono quelle rimaste per strada.

> **La firma di una generazione automatica è la descrizione, non il valore.** Dove il
> token è stato misurato la descrizione porta la riga di `core.css`; dove è stato coniato
> porta i propri valori riscritti in prosa, che è un'affermazione che non si può
> falsificare. Le due popolazioni si separano con un `grep` sulla descrizione, e la seconda
> è dove vale la pena guardare.
