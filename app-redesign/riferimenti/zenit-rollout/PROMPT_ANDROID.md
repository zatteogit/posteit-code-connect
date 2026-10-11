# Allineamento page Android (08/10 notte)
Page «★ Versioni Android · Glass / Neural Expressive» `3301:28876` del file `S0ylugrYCEhHT8Y7YB0bu0`. Otto SECTION, ognuna
gemella di un set iOS della page «★ Versioni scelte» `2883:30`, che ora è il **riferimento finito**:

| Android | SECTION | gemello iOS (SECTION) | profilo |
|---|---|---|---|
| 01 Glass chiara | 3301:28877 | 04 · 2883:31 | Standard |
| 02 Glass scura | 3303:28827 | 05 · 2883:32 | Standard |
| 03 Aurora | 3303:32876 | 06 · 2883:36 | Standard |
| 04 Notte | 3303:36074 | 07 · 2883:35 | Premium |
| 05 Rosa | 3303:37932 | 08 · 2883:33 | Standard |
| 06 Giallo | 3303:39707 | 09 · 2883:34 | Standard |
| 07 Nazionale | 3303:41543 | 10 · 2883:37 | Premium |
| 08 Peanuts | 3303:44041 | 11 · 2883:38 | Junior |

## Obiettivo
Ogni schermata Android deve avere **gli stessi contenuti, dati, ordine dei moduli e struttura dei livelli** della sua
gemella iOS (CANONE.md + STRUTTURA.md + tutte le decisioni/commenti applicati su iOS), ma restare **Android**:
- **status bar Pixel 8** (50 dp) già presente sui frame Android: si tiene; sui foldable la barra Pixel Fold e i fori
  camera già messi: si tengono. Niente status bar, Dynamic Island o home indicator iOS.
- **barra gesti Android** in fondo al posto dell’home indicator iOS (quella già usata sui frame Android).
- Vetro: la versione Android del vetro già usata nella page (blur + tinta, senza il GLASS iOS), con la stessa regola
  del bordo chiaro (niente filo nero) e delle pile (solo la card davanti «vetro», dietro superficie piena).
- **Bacheca**: stessa logica iOS ma in **Material 3 Expressive**: header (titolo, «Seleziona»), tab Messaggi/Documenti
  e contratti come segmented button Material, lista con le card (o righe come il gemello), banner Pay&Dream dopo il 4°,
  in basso **floating toolbar** Material con pulsante filtro e campo «Cerca in posta in arrivo».
- Tab bar: quella già presente sui frame Android della versione (se non c’è, la stessa del gemello iOS).

## Metodo consigliato
Per ogni schermata: render REST del gemello iOS e dell’Android → ricostruire il CONTENUTO dell’Android clonando il
blocco `Contenuto` (e `Fondale` se serve) del gemello iOS dentro il frame Android, adattando larghezza (Android 402 o
412: rispetta quella del frame), status bar e barra gesti; per i foldable, clonare i contenuti dei Duo iOS dentro i
frame foldable Android tenendo la cornice/barre Android. Cancellare ciò che il contenuto clonato sostituisce (elenco in
`rollout/android/<set>/cancellati.json`). Rinominare secondo STRUTTURA.md (`NN · Versione · Android · Schermata`).
Render REST finale e confronto col gemello: stessi testi (salvo status bar), nessuna sovrapposizione, SECTION riordinata.

Budget: use_figma solo per scrivere, chiamate grosse (≤80 per agente); letture/render via REST (token nel prompt, solo
inline). Se la quota MCP finisce: fermati, scrivi lo stato in `rollout/android/<set>/STATO.md`. Report breve in italiano.
