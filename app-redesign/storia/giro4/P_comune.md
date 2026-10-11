# Brief comune · correzioni 30/09 pomeriggio
File Figma `S0ylugrYCEhHT8Y7YB0bu0`, page «AI» `1995:14`, sezione «G3 · 6 · Glass+» `2399:14`. Non toccare il repo git.
- Carica ToolSearch `select:mcp__Figma__use_figma,mcp__Figma__get_screenshot`; leggi la guida figma-use se disponibile (`ReadMcpResourceTool`, uri `skill://figma/figma-use/SKILL.md`).
- Leggi `regole.md` e `glass_plus.md` in `/tmp/claude-0/-home-user-posteit-code-connect/ae979a88-3777-5bfc-819f-8f026f89f23b/scratchpad/ai/v4/`.
- Modifichi IN PLACE i frame indicati (sono nostre proposte). use_figma è transazionale, timeout 60 s: lotti piccoli; dopo un errore rileggi lo stato prima di rifare.
- Trappole note: nei sottolivelli di un'istanza `x/y/resize` non si possono sovrascrivere (serve `detachInstance` sull'istanza e poi sulla sotto-istanza); un fill legato a variabile va sostituito con un paint NUOVO (non `Object.assign` del vecchio, che si porta dietro il legame); non allargare la ricerca dei testi al genitore di un rettangolo (colpisci tutta la card).
- Verifica: screenshot a scala 1 (maxDimension = altezza naturale) scaricato con curl e GUARDATO, prima e dopo; giallo pallido <12% (Python: R>225,G>210,70<B<205,R−B>40); contrasto AA. Gli URL degli screenshot sono segreti: non riportarli.
- Output finale breve: cosa hai cambiato, numeri di verifica, problemi aperti.
