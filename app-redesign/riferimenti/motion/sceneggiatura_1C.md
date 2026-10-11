# Flusso Minimal chiara · concept 1C — sceneggiatura Motion (T = 34,4 s, loop)
Fonte di verità: il video `minimal_chiara_1C_flusso_v3_loop.mp4` (stessi tempi). Schermo 402×869, coordinate in pt.
Curve: `S`=CUSTOM_SPRING bounce 0 (0,5 s pagine) · `S.15`=spring bounce 0.15 (controlli, 0,35–0,4 s) · `S.3` bounce 0.3 ·
`EO`=EASE_OUT · `IO`=EASE_IN_AND_OUT · `GL`=CUSTOM_CUBIC_BEZIER {0.3,0,0,1} · `PG`=CUSTOM_CUBIC_BEZIER {0.25,0.9,0.3,1} · `L`=LINEAR · `H`=HOLD.

## Sorgenti (CLONARE, mai modificare)
Page «★ Versioni scelte» `2883:30`, section 02 Minimal chiara:
- Benvenuto 1C `3052:15896` — copertina gialla `Rectangle 2739` (0,0,402×719, raggio basso), piastra «P» `image 68` (143.6,317.5,115.4),
  «Benvenuto.» (127,451), sottotitolo (55,502), Accedi `Group 427318975` (17,650 367×52), Registrati `Group 427318982` (18.6,745), icone (249,75)
- Prelogin riconosciuta 1C `3053:9706` — «Ciao, Antonella» (18,159), «Non sei tu?» (209,223), Accedi (17,267), Potrebbe interessarti (18.6,402)
- Home 1C `3052:15944` (402×2047; la sua tab bar `Group 68` è nascosta: si usa la tab bar condivisa) — fondo giallo `Rectangle 55` 0–505;
  card Patrimonio (15.8,581 369×148); tessera «Carte» (205.5,803 177×108); campanella al centro (272,93)
- Operazioni `2969:9584` · Bacheca `2969:9795` · Patrimonio `2973:33615` (indietro a 35,94) · Carte Postepay `2973:33799` (indietro a 35,94)
- Tab bar: gruppo `2969:8741` (sfondo 360×65 #FCFCFD r33, pillola attiva #EEDC00 75×57 r28,5 a x 4 MyPoste / x 73 Operazioni)
- Logo Poste Italiane: istanza REMOTA della library, mai ricolorata (cerca un'istanza «Posteitaliane» già nel file). Larghezza 265 pt.

## Struttura (tracce sui contenitori, come in `../MOTION/ricetta_android.md`)
`Flusso 1C · Motion` (402×869, clip, r38) nella page «ANIMAZIONI» `2832:50458`, in una section nuova accanto al materiale esistente.
Livelli dal basso: fondo bianco · copertina (frame giallo #EEDC00, altezza e raggio animati) · contenuti Benvenuto · Accedi (unico, condiviso) ·
contenuti prelogin · piastra P · logo (dentro un frame-maschera a sinistra, larghezza animata) · app (home, ope, pat, car, bac, velo, tab bar,
barra gesti) · giallo dei passaggi · finestra impronta (frame costruito: foglio #F7F7F9 r28 in alto, titolo «Accedi a Poste Italiane» 20 SemiBold,
«Usa l’impronta per continuare» 14, disco #E3EAF7 Ø80 con impronta blu #0047BB, spunta su disco blu, «Annulla» #0047BB) · gesto indietro ·
indicatori di tocco (pallino Ø46, #1E1E23 al 20%, anello bianco 2 px 65%) · barra di stato Android (9:41 a sinistra 24/13, icone a destra, foro Ø13 al centro a y 12).

## Tempi
| t (s) | cosa | proprietà e curve |
|---|---|---|
| 0–0,25 | schermo giallo pieno | copertina h 869 |
| 0,25–1,05 | la «P» si apre | piastra SCALE 0,32→1 `S.3`, OPACITY 0→1 (0,25–0,55 `EO`) |
| 1,45–2,25 | la P diventa la P del logo | piastra: centro P (204,375)→(85,375), SCALE 1→0,518 `IO`; OPACITY 1→0 1,57–1,97; logo OPACITY 0→1 1,57–1,97 |
| 2,15–3,05 | si rivela «Posteitaliane» | frame-maschera del logo WIDTH 31→265 `EO` (ancorato a sinistra, x 68,6) |
| 3,0–3,9 | copertina alla sua altezza | HEIGHT 869→719, raggio basso 0→30 `S.15` |
| 3,2 / 3,32 / 3,25 / 3,45 / 3,55 | entrano titolo, sottotitolo, icone, Accedi, Registrati | ognuno OPACITY 0→1 e TY +16/+16/+8/+30/+30→0, 0,6 s `EO` |
| 5,5–6,15 | il logo esce | TY −46, SCALE 0,88 `IO`; OPACITY →0 5,65–6,1 |
| 5,6–6,0 | escono titolo/sottotitolo (su −18) e Registrati (giù +20) | OPACITY →0 `IO` |
| 5,75–6,45 | il giallo riempie lo schermo | copertina HEIGHT 719→909, raggio 30→0 `IO` |
| 6,12–6,98 | Accedi sale | TY 650→267 `GL` |
| 6,55 / 6,7 / 6,8 | entrano «Ciao, Antonella», «Non sei tu?», Potrebbe interessarti | +18/+18/+80 → 0, 0,6–0,8 s `EO` |
| 8,25–8,55 | tap su Accedi (201,293) | Accedi SCALE 1→0,97→1; tocco 8,18–8,78 |
| 8,55–9,0 | sale la finestra impronta | foglio y 869→569 `PG`; velo nero 0→0,32 |
| 9,08–10,0 | dito sull'impronta (201,721) | anello pulsante 9,2–9,75; spunta 9,75–9,95 (SCALE 0,6→1, OPACITY) |
| 10,1–10,45 | la finestra scende | y →869 `IO`, velo →0 |
| 10,3–10,62 | esce la prelogin | Ciao, Non sei tu, Potrebbe interessarti, Accedi OPACITY →0 |
| 10,6–11,4 | entra la Home | giallo dei passaggi HEIGHT 869→505 `PG` (10,6–11,15) e OPACITY 1→0 (10,95–11,4); Home TY +18→0 `EO`; tab bar visibile |
| 11,9–13,7 / 13,95–14,6 | scroll Home | contenuto TY 0→−760 `IO`, poi →−330 |
| 14,9 → 15,05–15,6 | tap card Patrimonio (200,325) → push | Patrimonio TX 402→0 `PG`; Home TX 0→−110 e velo 0→0,14 |
| 16,0–17,6 / 17,75–18,15 | scroll Patrimonio | TY 0→−540, poi →0 |
| 18,35 → 18,5–19,05 | tap indietro (35,94) → pop | inverso |
| 19,4 → 19,55–20,2 | tap tessera Carte (294,527) → **zoom contenitore** | contenitore da (205.5,473,177×108, r16) a (0,0,402×869, r38) `PG`; contenuto SCALE w/402; contenuto OPACITY 0→1 al 22–62%; istantanea della tessera 1→0 al 5–35%; ombra che cresce e cala; Home velo 0,14; **tab bar giù di 120 e OPACITY 0** (è un pannello) |
| 20,7–21,9 / 22,05–22,5 | scroll Carte | TY 0→−270, poi →0 |
| 22,75 → 22,9–23,5 | tap indietro → il pannello rientra nella tessera | inverso; la tab bar risale |
| 23,85 → 24,0 | tap tab Operazioni (131,780) | cambio di contenuto ISTANTANEO (`H`); pillola X 4→73 `S.15` 0,4 s |
| 24,6–26,6 | scroll Operazioni | TY 0→−1000 `IO` |
| 26,85 → 27,0 | tap MyPoste (62,780) | Home istantanea con scroll 0; pillola 73→4 |
| 27,6 → 27,75–28,4 | tap campanella (271,93) → **zoom contenitore** | dal pulsante (258,79,27×27, r13,5) al pieno schermo, come Carte; tab bar giù |
| 29,0–30,3 / 30,45–30,85 | scroll Bacheca | TY 0→−640, poi →0 |
| 30,95–31,45 | gesto indietro dal bordo (y 430) | chip scuro dal bordo + tocco che trascina 0→54 px |
| 31,15–31,75 | la Bacheca rientra nella campanella | inverso; la tab bar risale |
| 33,2–33,6 | la tab bar scende | TY +120, OPACITY 0 |
| 33,3–33,9 | il giallo dell'intestazione riempie lo schermo | giallo dei passaggi HEIGHT 505→880, OPACITY 0→1 (33,3–33,75) |
| 33,9–34,4 | giallo pieno | = fotogramma 0 (loop) |

Fondo della barra di stato: giallo quando sotto c'è l'intestazione gialla, bianco quando sotto c'è contenuto bianco (traccia di colore sul rettangolo della barra, cambi con `EO` 0,2 s).
