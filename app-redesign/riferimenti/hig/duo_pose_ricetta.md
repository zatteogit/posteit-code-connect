# Tavole Duo · portrait, tenda, laptop — ricetta (pilota approvato dall'utente, 07/10)

File `S0ylugrYCEhHT8Y7YB0bu0`, page «★ Versioni scelte · set completi» `2883:30`.
PILOTA DI RIFERIMENTO (aprirlo e copiarne struttura e misure; clonare quando possibile):
- Glass chiara, section `2883:31`: titolo riga `3010:43382`; A portrait `3007:50830` (etichetta `3010:43383`, guida piega `3017:8259`); B tenda `3018:8253` (etichetta `3018:8299`); C laptop `3016:8238` (etichetta `3010:43389`, guida piega `3017:8262`).
- Minimal scura, section `2885:48246`: titolo riga `3010:43392`; A `3009:37476` (`3010:43393`, `3017:8265`); B `3010:14045` (`3010:43396`); C `3016:8298` (`3010:43399`, `3017:8268`).

REGOLE DELL'UTENTE: NIENTE SCOCCA, NIENTE ANGOLI ARROTONDATI (radius 0, clip on). Rispettare le aree di rispetto.
Guide (page D): `2382:39446` «Tavola · Aree sicure e margini», `2382:37839` «Classi e pose», `2382:29319` «Anatomia».

## Riga
Sotto le righe esistenti della section: titolo riga «Duo portrait, tenda e laptop» (o «Duo portrait e laptop» dove non c'è la tenda), etichette clonate dall'etichetta del Duo aperto della section (titolo Inter Semi Bold 22 #1A1C1E, nota Inter Regular 15 #6B6E76, larghezza = tavola), schermi 32 sotto l'etichetta più alta. Tavole a x 80, poi gap 80. Si cambia SOLO l'altezza della section (margine 80 sotto), mai larghezza/posizione.

## A · Duo aperto portrait — 669×951
Frame verticale auto-layout, fisso, clip, radius 0:
1. `toolbar e stato · fascia 84`: orizzontale h84, padding L24/R20, space-between: saluto | pillola icone + status bar kit (istanza `2338:16283` Status bar - iPhone Duo, Type=Horizontal; sui dark: modo variabile esplicito come nel pilota Minimal).
2. `pannello sopra la piega · 84–463 (379)`: padding 24 L/R, top 16, gap 24: riga a due colonne (card principale | Patrimonio, gap 24 — colonne in wrapper senza padding per larghezze uguali) + Operazioni con item FILL.
3. `spaziatore sulla piega 24` (vuoto 669×24, y 463–487).
4. `pannello sotto la piega · 487–856 (369)`: padding 24: Il mondo Poste griglia 3×2 (tile FILL, gap 12) + «Mostra altro».
5. Tab bar ORIZZONTALE ABSOLUTE centrata nella fascia 856–951.
Guida piega fuori dallo schermo: linea rossa 32×1 a x+8 / y 475 + testo «piega y 475».
Contenuti: quelli della Home della versione (clonare dalla Home e dal Duo aperto della section). Cloni nascono ABSOLUTE → layoutPositioning='AUTO'; createAutoLayout clippa → clip off sui contenitori.

## B · Duo a tenda · widget spedizione — 678×466 (SOLO Minimal chiara/scura e Glass chiara/scura)
Display esterno (466×678) ruotato in orizzontale; zona camera sul lato corto destro (612–654 × 394–442), lente ABSOLUTE a (582.34, 370) clonata dal Duo chiuso della section.
Frame verticale padding 24, gap 16: `media in alto` (FILL: colonna orologio «9:41»/«mercoledì 7 ottobre» + card widget 336 con badge, «Il tuo pacco», «In consegna oggi», «14:00 – 16:00», timeline 4 step Accettato→In transito→In consegna→Consegnato con step attuale evidenziato) + `base dei controlli` (padding-right 54: codice «3UW1C0458217» + bottone «Traccia»).
Chiara: fondo gradiente #FAE700→#EEDC00(0.55)→#E4CF0C, orologio #003575, card bianca r24 ombra 0/8/40 12%. Scura: fondo nero, orologio giallo, card #1C1B1F stroke #2A2A2A.

## C · Duo laptop · titolo PST — 669×951, piega orizzontale a y 475
1. `metà alta` (0–463, padding 24): fascia 84 con data + status bar kit; card a tutta larghezza: «Poste Italiane · PST», «Euronext Milan», logo Poste (clone, mai ricolorato; se illeggibile sul fondo, ometterlo), prezzo 40 «24,68 €», pill variazione «+0,78%», grafico 573×118 (area + linea + riferimenti tratteggiati max/min + punti min/max/chiusura), orari 09:00 · 13:00 · 17:30, «Min 24,38 · Max 24,71», nota «Dati illustrativi · chiusura 05/10».
2. `piega` 463–487 vuota.
3. `metà bassa` (487–951, centrata, padding 24/40): «Periodo», selettore 1G/1S/1M/1A/5A (1G attivo), «Apri in app» (#0047BB) e «Imposta avviso di prezzo», 304.5×52 ciascuno.
Verde accessibile: #12783D su chiaro (5.5:1), #5BD08A su #1C1B1F (8.9:1). Linea del grafico verde sulle chiare, gialla/accento sulle scure. Nessun altro numero finanziario.

## Regole di stile
Giallo #EEDC00 pieno con blu sopra; mai giallo su #0047BB; mai giallo su giallo; giallo pallido <12%; gradiente solo #FAE700→#EEDC00→#E4CF0C; giallo come accento su navy/antracite ammesso. Icone #003575 sulle non-temi, CTA #0047BB. Loghi mai ricolorati. «Patrimonio», mai «Situazione finanziaria». Nessun claim inventato. Premium (Notte, Nazionale): saldi >100k, contenuti premium in priorità. Junior/teen (Peanuts): Postepay in priorità. Dati coerenti con la Home della stessa versione.
