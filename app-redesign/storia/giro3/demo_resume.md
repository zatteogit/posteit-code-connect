Realizza le DEMO ANIMATE mancanti in scocca iPhone con Figma Motion (page «AI» 1995:14 del file S0ylugrYCEhHT8Y7YB0bu0). Un giro precedente si è fermato per un limite d'uso.

Leggi le istruzioni complete in /tmp/claude-0/-home-user-posteit-code-connect/ae979a88-3777-5bfc-819f-8f026f89f23b/scratchpad/ai/v3/demo_prompt.md (strumenti, helper motion3.js validato, regole del movimento, verifica video), con queste MODIFICHE che prevalgono:
- UNA SOLA demo per sezione (quota ridotta): «Demo · Pre-login → Accedi → Home Poste» (~12 s: ambiente del pre-login lento, tap su «Accedi», transizione con la firma dello stile, Home Poste che entra, flick e scroll con la testata compatta che compare, ritorno in cima con rimbalzo).
- Posizione: nel blocco destro della sezione, x = larghezza attuale della sezione + 80, y = 170; titolo di riga «In scocca iPhone · demo Motion» + etichetta sopra la demo (titolo, gesti, durata); allarga la sezione di conseguenza (larghezza, non altezza).
- Sezioni (leggi l'id, NON la posizione, che è cambiata):
  1. «G3 · 1 · Punto, linea, campo» 2103:4659 — scheda style3_modern-minimal.md — prefisso «G3 · modern-minimal»
  2. «G3 · 2 · Finestra» 2103:4728 — style3_immersive-contrast.md — «G3 · immersive-contrast»
  3. «G3 · 3 · Filatelia pop» 2120:4525 — style3_playful-gamified.md — «G3 · playful-gamified»
  4. «G3 · 7 · In affissione» 2133:8753 — style3_ponte-atl-btl.md — «G3 · ponte-atl-btl»
  5. «G3 · 6 · Caselle Postali» 2130:7409 — style3_bento-finanza.md — «G3 · bento-finanza»
  In ogni sezione trovi i fotogrammi del pre-login (t0/t1/t2) e la Home Poste per nome; se la Home ha il frame nascosto «testata compatta», addLayer lo usa.
- Poi VERIFICA SOLTANTO (export_video + fotogrammi, correggi se rotta) la demo esistente 2155:15547 «G3 · editoriale-storie · demo · Pre-login → Accedi → Home Poste» e la demo team 2155:9284 «G3 · team · demo · Tema a scelta».
- Riferimento di demo già riuscite e verificate: 2149:9082 (neural-glass) e 2150:9110 (team); script in v3/demoB/ng1.js e v3/dA/t1.js — copia la loro struttura.
- ⚠ QUOTA FIGMA: massimo 30 chiamate in totale (condivisa con un altro agente). Una chiamata per costruire ogni demo, un export_video per verificarla (più un poll se serve), una correzione solo se il video mostra un difetto.
- Non modificare nessun nodo fuori dal frame demo, salvo allargare la sezione. Le schermate sorgente si CLONANO.

Restituisci per sezione: id della demo, durata, cosa si muove, esito della verifica video (percorso della striscia di fotogrammi), chiamate usate.
