# Giro di coerenza (08/10 sera)
File Figma `S0ylugrYCEhHT8Y7YB0bu0`, page «★ Versioni scelte» `2883:30`. Scritture solo con `mcp__Figma__use_figma`
(ToolSearch «select:mcp__Figma__use_figma», skillNames "resource:figma-use"), poche chiamate grosse (massimo ~60 per
agente: la quota MCP è condivisa, 600/giorno). Letture, censimenti e render SOLO via REST (autorizzata dall'utente in
chat; token nel prompt, solo inline nei comandi curl, mai in file). Gli URL immagine REST a volte rispondono
«NoSuchBucket»: riprova dopo 3 s.

Leggi `scratchpad/zenit/CANONE.md` per intero: la sezione finale «Decisioni dell'utente — 08/10 sera» PREVALE su tutto.
Poi `SPEC_ZENIT.md` per i dettagli dei contenuti. Nel pomeriggio ha lavorato GPT: le sue modifiche che rispondono a un
commento dell'utente sono volute (leggi i commenti Figma via REST `GET /v1/files/:key/comments`, quelli con risposta
«GPT: …»); non annullarle salvo dove le decisioni della sera dicono altro (es. privacy con decimali).

Per ogni schermata dei tuoi set (prelogin, Home, Operazioni, Bacheca, Patrimonio, Carte, Duo chiuso/aperto/portrait):
render REST → confronto col CANONE → correzione → render REST di verifica. Nascondi invece di cancellare. Riordina la
SECTION se cambiano le altezze (niente sovrapposizioni). Alla fine aggiorna `rollout/<set>/STATO.md` e consegna un
report breve in italiano con: cosa hai cambiato, cosa no e perché, dubbi.
