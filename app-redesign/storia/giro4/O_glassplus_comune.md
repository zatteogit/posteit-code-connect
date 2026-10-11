# Brief comune · giro Glass+ (30/09)

File Figma `S0ylugrYCEhHT8Y7YB0bu0`, page «AI» `1995:14`. Sezione di destinazione `2399:14` «G3 · 6 · Glass+ …», con tre righe auto-layout orizzontali:
- `2399:16` riga TIM e Glass pulita
- `2399:18` riga Junior
- `2399:20` riga Teen
Aggiungi i TUOI frame solo nella riga assegnata (`row.appendChild(clone)`): altri agenti lavorano in parallelo nelle altre righe o in fondo alla stessa. Non spostare né ridimensionare la sezione (lo faccio io alla fine).

## Prima di tutto
1. Leggi la guida figma-use: `ReadMcpResourceTool` sul server Figma, uri `skill://figma/figma-use/SKILL.md` (se non c'è, procedi con cautela). Carica gli strumenti con ToolSearch: `select:mcp__Figma__use_figma,mcp__Figma__get_screenshot,mcp__Figma__get_metadata`.
2. Leggi `scratchpad/ai/v4/regole.md` e `scratchpad/ai/v4/glass_plus.md` (percorso assoluto: `/tmp/claude-0/-home-user-posteit-code-connect/ae979a88-3777-5bfc-819f-8f026f89f23b/scratchpad/ai/v4/`). `glass_plus.md` è la specifica da applicare: rispettala nei numeri.

## Metodo
- **Non modificare mai gli originali**: `clone()`, poi `appendChild` nella riga, poi lavori sul clone. Nome: `<nome originale> · glass+`.
- use_figma è transazionale con timeout 60 s: lavora a lotti piccoli; dopo un timeout **rileggi lo stato**, non rieseguire alla cieca. `figma.currentPage` si resetta fra chiamate: usa nodi espliciti (`getNodeByIdAsync`), `await page.loadAsync()`.
- Il glass esistente è bianco 80% + BACKGROUND_BLUR 12 + ombra r34: è questo che lo fa sembrare flat. Portalo alla specifica (45–58%, blur 32–40, bordo a gradiente, inner highlight, ombra doppia) e soprattutto **metti qualcosa di vivo dietro** (macchie di luce blurate o l'immagine del tema) che passi sotto card, header e tab bar flottante.
- Ogni frame riceve sotto una didascalia **raggruppata** (un GROUP con un testo, non un frame): «glass+ · statico · <cosa cambia rispetto all'originale in 1 riga>».

## Verifica (obbligatoria prima di chiudere)
- `get_screenshot` di ogni frame con `maxDimension` = altezza naturale (scala 1), scaricalo con curl nella tua cartella di lavoro e **guardalo** (Read). Gli URL di screenshot/download sono segreti: mai riportarli.
- Controllo giallo pallido in Python sul PNG: pixel con R>225, G>210, 70<B<205, R−B>40 devono essere <12% del frame (riporta il valore).
- Contrasto: testo su vetro ≥ 4.5:1 stimato sul colore reso (campiona il PNG dietro al testo).
- Confronta affiancati originale e glass+: la differenza deve leggersi a colpo d'occhio, ma senza perdere leggibilità.

## Output finale (testo, italiano, conciso)
Per ogni frame: id del clone, cosa hai cambiato (valori), percentuale di giallo pallido, eventuali problemi aperti. Niente URL.
