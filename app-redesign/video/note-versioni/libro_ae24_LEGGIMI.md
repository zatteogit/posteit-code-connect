# Multidevice · 45 milioni di esperienze · v24 — pacchetto After Effects

## Come si apre
0. Il pacchetto arriva in due file per il limite di invio: estrai `multidevice_v24_AE_progetto.zip` e metti `dispositivi_colore.mp4` dentro la cartella `passate/`. Il video di riferimento è `multidevice_45milioni_v24.mp4`, inviato a parte.
1. Installa il font **Inter** (cartella `font_min/`, file `Inter-ExtraBold.otf`, licenza SIL OFL).
2. In After Effects: *File › Scripts › Run Script File…* e scegli `Multidevice_v24.jsx`, tenendo la cartella così com'è.
3. Lo script crea la composizione **Multidevice_v24**: 2560×1600, 60 fps, 74,5 s.

## Cosa cambia nella v24
- **Ombre a terra fluide**: per il pieghevole a libro, i telefoni 3D e il pieghevole a conchiglia l'ombra segue un percorso precalcolato e smussato nel tempo; niente più lampeggi o salti nell'apertura del Duo e nell'ingresso in tenda.
- **Chiusura**: il giallo entra come un cerchio pieno a tutto schermo (nella v23 veniva ritagliato dallo schermo del telefono e diventava un rettangolo).
- **Audio più caldo**: piano elettrico al posto dei suoni sintetici, pad morbidi, spazzole e shaker al posto di clap e charleston, basso morbido, saturazione «a nastro».
- **Effetti su una traccia a parte** (`audio/effetti_v24.wav`: swoosh, tocchi, salite, l'impatto del giallo), più leggeri e più scuri. Nella composizione sono un livello separato a −4 dB; il video di riferimento usa lo stesso bilanciamento.

## Livelli (dal basso)
| livello | tipo | modificabile |
|---|---|---|
| Fondo | solido #F0EFEC | colore |
| Alone tema | solido con maschera sfumata; colore e opacità a keyframe | colore, forma, tempi |
| Fondo giallo | solido #EEDC00, opacità a keyframe; maschera circolare con espansione animata per l'ingresso finale | tempi, forma |
| Dispositivi + matte | passata renderizzata (colore + matte), **compresi lo smartphone d'apertura e il logo di chiusura** | tempi, posizione, grade; non la geometria 3D |
| Velo apertura | solido #F0EFEC (in questa versione resta a zero) | — |
| «Un’app unica» · «45 milioni di esperienze» | testo nativo AE, Inter ExtraBold, #003575 | testo, font, tempi |
| Musica | WAV 48 kHz, 120 BPM, sincronizzata ai tagli | volume, tagli |
| Effetti | WAV 48 kHz: swoosh, tocchi, salite, impatto; livello a −4 dB | volume, singoli eventi |

## Griglia dei tempi (120 BPM, 1 battuta = 2 s)
| tempo | momento |
|---|---|
| 0–3,2 s | smartphone su giallo: intro 1C |
| 3–4,5 s | zoom dentro lo schermo |
| 4,9–8,3 s | «Un’app unica» → «45 milioni di esperienze» |
| 7,9–8,6 s | iride sul line-up |
| 8,3–14 s | line-up (home a cascata) |
| 14–18 s | apertura del pieghevole a libro |
| 20–21,4 s | cambio tema in dissolvenza |
| 24–30 s | modalità tenda con widget spedizione |
| 30 · 34 · 38 s | eroi: Premium (card → Patrimonio), Rosa (tab Operazioni), Gialla (campanella → Bacheca) |
| 42–53 s | flip: display esterno, apertura, card → Patrimonio, posa flex con titolo PST |
| 53 · 58 s | coppie (Peanuts → Operazioni) |
| 63–66,4 s | muro di tutte le versioni |
| 66,6 s | «45 milioni di esperienze» |
| 68,4 s | entra il giallo |
| 69–71,7 s | intro 1C a tutto schermo |
| 71,7–74,5 s | Poste Italiane su giallo |
