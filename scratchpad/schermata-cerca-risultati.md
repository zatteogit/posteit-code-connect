# Schermata `cerca-risultati` — aperta e scomposta (14/08)

**Prima aperta della fascia col form**, cioè la prossima secondo la priorità dell'utente
(`python3 tools/gate/classifica.py --form`). Σ **761**, delta **+282 / −83 / −249 / −147**.
`lg` si misura a **1200**, non 1334: la sezione Cerca disegna il frame lg a quella larghezza.

## I quattro blocchi

Il kit e Figma hanno **lo stesso numero di blocchi `main > .content`** (4) e si corrispondono
uno a uno — il che rende il confronto diretto.

| blocco | | xs | sm | md | lg |
|---|---|---|---|---|---|
| 1 · ricerca (`display-pop`) | kit | 202 | 238 | 248 | 268 |
| | **Δ** | **0** | **0** | **0** | **0** |
| 2 · `content-multiwrap` (filtri) | kit | 779 | 528 | 550 | 514 |
| | **Δ** | **+36** | **+36** | **−86** | **−38** |
| 3 · risultati correlati | kit | 1813 | 1199 | 1179 | 1185 |
| | **Δ** | **+226** | **−129** | **−165** | **−117** |
| 4 · aiutaci a migliorare | kit | 408 | 288 | 288 | 288 |
| | **Δ** | **+20** | **+10** | **+2** | **+8** |

(I numeri del kit includono il `margin-bottom` del blocco — 16 · 24 · 32 · 32 sui primi tre,
0 sull'ultimo — perché in Figma quel margine è il `paddingBottom` del blocco, ed è già così:
`0/16`, `0/24`, `0/32`, `0/32` e `0/40` sull'ultimo.)

## Cosa dicono i numeri, prima di misurare più a fondo

- **Il blocco 1 è chiuso.** Non è poco: significa che testata, `container` e il blocco di
  ricerca sono già fedeli, e che il difetto non è di impaginazione generale.
- **Il blocco 3 è il lavoro**, e ha la firma già vista sulle concept: **molto positivo a xs,
  negativo da sm**. Su questo kit quella forma è quasi sempre una **larghezza** — è la
  larghezza a decidere quante righe fa il testo — non un valore.
- **Il blocco 4 è +20 / +10 / +2 / +8**: piccolo ma non costante, quindi non è un padding
  mancante. Va scomposto per ultimo.
- **Il blocco 2 cambia segno fra sm e md** (+36 → −86): due cause diverse, o una sola che
  scatta a md. `.content-multiwrap` senza il modificatore `pattern` (verificato nel censimento
  del 14/08: `cerca-risultati` porta `content content-multiwrap display-pop`, cioè la forma
  **senza** chrome, quella corretta per Concept B).

## Il passo dopo

Scomporre il blocco 3 cella per cella sui due lati, partendo dalle **larghezze** e non dalle
altezze. Poi il 2, poi il 4.
