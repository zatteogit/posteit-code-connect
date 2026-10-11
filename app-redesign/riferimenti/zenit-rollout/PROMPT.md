# Allineamento contenuti Zenit — rollout

File Figma `S0ylugrYCEhHT8Y7YB0bu0`, page «★ Versioni scelte» (`2883:30`). Strumento: `mcp__Figma__use_figma`
(caricalo con ToolSearch «select:mcp__Figma__use_figma,mcp__Figma__get_screenshot»), sempre con
skillNames "resource:figma-use". **REST API di Figma ammessa solo per LETTURE ed export immagini** (autorizzata dall'utente 08/10): il token ti viene passato nel prompt, va usato solo inline nei comandi e mai scritto in file o report. Altri agenti lavorano in parallelo su altre SECTION: se ricevi un
rate limit, raggruppa il lavoro in chiamate più grandi e meno frequenti e riprova.

## Cosa fare
Leggi per intero `scratchpad/zenit/SPEC_ZENIT.md` (path assoluto:
/tmp/claude-0/-home-user-posteit-code-connect/ae979a88-3777-5bfc-819f-8f026f89f23b/scratchpad/zenit/SPEC_ZENIT.md),
compresa la sezione finale «Decisioni dal pilota». È la bibbia: applica alle schermate dei set assegnati il
**contenuto non grafico** di Zenit (label, voci, ordine e presenza dei moduli, glifi delle icone dove la voce cambia).
Non toccare stili, colori, font, raggi, effetti. Niente UX inventata, niente claim. «Patrimonio», mai «Situazione
finanziaria». I testi Zenit estratti stanno in `scratchpad/zenit/*.txt` e `zenit_alltext.json` se ti serve verificare.

Il set 04 «Glass · chiara» (SECTION `2883:31`) è già stato fatto ed è il **modello**: aprilo e guarda come sono state
risolte Prelogin, Home, Operazioni, Bacheca, Patrimonio, Carte e le Duo (chiuso, aperto, portrait). Replica le stesse
scelte sui tuoi set, adattandole alla struttura della versione.

Per ogni schermata del set (prelogin, home, operazioni, bacheca, patrimonio, carte, Duo chiuso/aperto/portrait/tenda/
laptop e qualunque altra presente):
1. screenshot prima (salva PNG in `scratchpad/zenit/rollout/<set>/before_*.png` se lo strumento lo consente,
   altrimenti limitati a guardarlo);
2. applica le modifiche; nascondi invece di cancellare; per aggiungere una voce o una card clona una sorella;
3. screenshot dopo e controllo visivo: niente testi tagliati o sovrapposti, niente righe che vanno a capo male;
4. se l'altezza della schermata cambia, ricolloca le schermate sotto nella stessa SECTION e allarga la SECTION:
   nessuna sovrapposizione.

Non toccare: librerie, component set «iPhone Duo» `2265:25982` / «iPhone 18 Pro» `2265:25999`, la page ANIMAZIONI,
le altre SECTION non assegnate. Status bar e scocche restano come sono.

## Report finale (in italiano, conciso)
Per schermata: cosa hai cambiato (con id dei nodi principali), cosa non hai fatto e perché, dubbi. Segnala le
differenze strutturali della versione rispetto al 04 che ti hanno costretto a scelte diverse.

## Ripartenza (08/10)
Un primo giro di agenti su questi set è stato interrotto a metà: **prima di scrivere, censisci cosa è già stato
fatto** (testi già in forma Zenit, nodi già nascosti, card già clonate — attenzione a non clonare due volte la
stessa card o lo stesso chip) e riparti da lì. Applica anche la sezione finale di SPEC_ZENIT.md «Decisioni
dell'utente (08/10…)»: in Bacheca si AGGIUNGONO i tab «Messaggi / Documenti e contratti», il campo «Cerca in posta
in arrivo» e il link «Seleziona» (riferimento Zenit: get_screenshot su file `vR4xbby27RhF5ODl8iq4Pg` nodo
`2974:27991`); «linee fibra» resta; le pagine Patrimonio e Carte restano.

## Seconda ripartenza (08/10, pomeriggio)
Due giri precedenti sono stati interrotti: censisci sempre prima cosa c'è già. In coda a SPEC_ZENIT.md ci sono
quattro sezioni nuove, **tutte obbligatorie e prevalenti su quanto scritto prima**: «Decisioni dell'utente (08/10…)»,
«Presenza del Pwallet», «PRELOGIN — regola definitiva» (operazioni ripristinate + Pwallet pieno nel riconosciuto,
riferimento Zenit 2821:6061) e «Icona Pwallet» (istanza remota importata per key, armonizzata solo con override).
Ordine consigliato per set: prelogin → Home → Operazioni → Bacheca → Patrimonio → Carte → Duo → tab bar/icona Pwallet
su tutte le schermate → riordino della SECTION.

## Terza ripartenza (08/10, 14:15) — BUDGET
La quota Figma MCP è condivisa fra tutti gli agenti: **600 chiamate/giorno, 20/minuto**, e ieri si è esaurita.
- **use_figma solo per SCRIVERE**, in chiamate grosse (un set di modifiche per schermata o per gruppo di schermate);
  massimo ~100 chiamate MCP per agente in tutto il giro.
- **Letture, censimenti e screenshot SOLO via REST** (`GET /v1/files/:key/nodes?ids=…`, `GET /v1/images/:key?ids=…`),
  autorizzata direttamente dall'utente in chat. Il token è nel prompt che ricevi: solo inline nei comandi, mai in file.
- Niente get_screenshot MCP. Prima di scrivere, leggi `STATO.md` del tuo set e riparti da lì.
- Oltre al lavoro del set, applica la sezione SPEC «Commenti Figma aperti dell'utente» (tutta lunghezza, «Eseguito»
  doppio, fondale Glass allargato, **numeri in privacy con PALLINI** — deciso dall'utente) e «Bacheca: nessuna promo».
- A fine giro aggiorna `STATO.md` e consegna un report breve.
