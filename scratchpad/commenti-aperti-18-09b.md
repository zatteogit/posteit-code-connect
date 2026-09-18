# Censimento dei thread Figma aperti — 18/09, secondo giro (giro 386)

Rifatto su richiesta dell'utente dopo le cancellazioni del giro 385 (23 thread propri, via REST)
e le sue dall'interfaccia. Sorgente: `GET /v1/files/h5vaYJomRGgEPKXR1LsfYu/comments`, dump grezzo
fuori dal repo (`.gitignore`: sono commenti di terzi). **Nessun testo di messaggio è riportato qui:
il censimento risolve gli id, non legge i messaggi.**

## Il conto

| | giro 385 (prima) | giro 385 (dopo) | **18/09b (oggi)** |
|---|---:|---:|---:|
| commenti totali | 1111 | — | **1086** |
| radici | 625 | — | **602** |
| **radici APERTE** | **50** | 27 | **27** |

| autore | thread aperti |
|---|---:|
| marina ulrika villani | **22** |
| Matteo Sgambato | **5** |

## I 9 node id distinti, risolti in Figma

| node id | thread | esito | nodo |
|---|---:|---|---|
| `2882:34954` | 10 | **IRRISOLVIBILE** | — |
| `3447:60586` | 10 | **IRRISOLVIBILE** | — |
| `4049:127742` | 1 | **IRRISOLVIBILE** | — |
| `3056:34972` | 1 | **IRRISOLVIBILE** | — |
| `18474:4551` | 1 | VIVO | FRAME `Scrim` · page `Overlay` |
| `21870:165330` | 1 | VIVO | FRAME `Tables & figures` · page `Display` |
| `8827:111569` | 1 | VIVO | FRAME `Tag` · page `Feedback` |
| `8857:91248` | 1 | VIVO | FRAME `Messages` · page `Feedback` |
| `12602:23425` | 1 | VIVO | FRAME `pagine — Homepage` · page `Pages` |

**La partizione è esatta e coincide con l'autore**: i 22 di Marina stanno tutti e quattro su nodi
che non esistono più; i 5 di Matteo stanno tutti e cinque su nodi vivi, e sono il lavoro del
17-18/09. Cioè: **non resta nessun thread orfano che io possa toccare**, e non resta nessun thread
vivo da spuntare.

## Il secondo tentativo di cancellazione

22 `DELETE /v1/files/:key/comments/:id` → **22 × 403**, corpo identico su tutti:

```
{"error":true,"status":403,"message":"You are not allowed to delete that comment.","i18n":null}
```

Controlli fatti nello stesso giro, per escludere le altre spiegazioni:

- `GET /v1/me` → `Matteo Sgambato`, `matteo.sgambato@posteitaliane.it`: il token è quello giusto e
  la sessione è la persona che possiede il file;
- `POST /comments/:id/resolve` → **404**: l'endpoint della spunta continua a non esistere;
- il 403 è su **22 su 22** e il giro 385 ha avuto **200 su 23** sui commenti propri con lo stesso
  token, nella stessa ora.

> ⚠ Il 403 non è transitorio e non è una quota: è la regola sull'**autore**, e il messaggio di
> Figma la dichiara in chiaro. *Ri-provare a un giorno di distanza era l'unico controllo che
> mancava, e l'ha confermata invece di smentirla.* Chi possiede il file può spuntare, non
> cancellare, i commenti di qualcun altro — e la spunta la REST non la sa fare.

## Che cosa resta da fare, e a chi

I 22 thread di Marina si chiudono **solo dall'interfaccia**, con la spunta «Resolve», che non
richiede di essere l'autore. È una riga della lista dell'utente; da qui non c'è nessuna leva.
