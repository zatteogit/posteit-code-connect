RIFINITURA (page «AI» 1995:14, file Figma S0ylugrYCEhHT8Y7YB0bu0). Obiettivo del design lead: grafiche PERFETTE. Non toccare frame con «demo ·» nel nome. Non toccare le sezioni «G3 · 3 · Filatelia pop» e «G3 · 4 · Sorgente» (ci lavora un altro agente in parallelo). Non spostare sezioni.

A. «G3 · 8 · 45 milioni di esperienze» (2153:14669): le tre ESPERIENZE (Gianluca 2181:17080, Antonella 2181:17406, Giada 2181:17734) usano ancora la pelle vecchia dei temi. Portale sui temi rifatti:
- Gianluca (Junior × T1 Disney): prendi la testata NOTTE del nuovo T1 (Home 2203:10844: fascia gialla Poste 0–118 col lockup, testata notte #0B1033→#1D2B78 con stelle e scia bianche, riquadro key visual «ASSET UFFICIALE · key visual Disney · DA INSERIRE», saluto bianco) sopra i contenuti Junior che ha già (carta Green in cima sovrapposta alla notte di −40, Netflix, Operazioni, Mondo Poste a 4 voci).
- Antonella (Premium × T3 Azzurri): testata MAGLIA del nuovo T3 (Home 2206:10896: gessato, linee del campo, filo tricolore, #1560BD) con il patrimonio 284.867,22 € in bianco grande, lockup con poste premium; niente giallo sull'azzurro; il resto come oggi (consulente Maria Cristina Bianchi in cima).
- Giada (Senior × T5 Polis): verifica che il lockup non sia un francobollo e che il tema sia leggibile; se la testata è debole, rafforzala come T5 (fascia gialla perimetrale).
Aggiorna le etichette sopra le tre schermate (cosa sale, cosa sparisce).

B. «G3 · 9 · Telefonia e internet × TIM» (2198:10580): la revisione dice che i tre livelli si distinguono troppo poco e il segnaposto del logo TIM è minuscolo (pillola ~12 px).
- Porta tutti i riquadri «ASSET UFFICIALE · logo TIM · DA INSERIRE» ad altezza minima 28 (larghezza ~84), leggibili;
- Livello 2 (2200:10869): lockup «Posteitaliane | logo TIM» in testata più grande (logo Poste 118 px, riquadro TIM 84×28, filetto 1 px); il blocco «Dal Gruppo: offerte TIM» sale sopra «Le tue linee»;
- Livello 3 (2200:11009): la zona TIM (carta blu #004691 «Internet e TV per la tua casa») sale in ALTO, subito sotto l'hero «2 linee fibra», a tutta larghezza 362, così il livello 3 si riconosce nella prima schermata;
- tessere della Home (riga A): nel livello 2 la tessera ha il riquadro TIM 56×20 in basso a destra ben visibile; nel livello 3 la fascia blu TIM occupa la parte bassa della tessera (altezza 32) con logo 56×20 e testo bianco «Gruppo Poste–TIM».
- Controlla il ritaglio della riga A su «Punto, linea, campo» (2198:11412): i cartelli bianchi dei titoli ora in quello stile sono stati tolti; se il ritaglio li ha ancora, toglili (titolo #03338F sul giallo, trattino #03338F 48×6).

C. «G3 · 2 · Finestra» versione 2 (le schermate «(v2)»):
- Pre-login t0 (2235:14218) e t1 (2235:14265): c'è troppo giallo vuoto sopra la busta; alza la busta di ~80 px e metti in basso, sopra «Inquadra QR Code / Il tuo Pwallet», la pillola blu «Accedi» (354×56) anche in t0 e t1, nella stessa posizione in cui compare in t2? NO: in t2 «Accedi» è dentro il foglio. Soluzione: in t0 e t1 aggiungi «Accedi» come pillola blu in basso (y≈700); in t2 lascia il foglio con la frase ma togli «Accedi» dal foglio e mettilo nella stessa pillola in basso a y≈700, così il pulsante non si muove fra i fotogrammi.
- Home Poste v2 (2229:19173): verifica che il 3D nei banner «Hai ancora molto da scoprire» ora sia trasparente (hash già sostituiti) e non su riquadro bianco; se c'è ancora un fondo bianco che fa da riquadro, toglilo.

REGOLE: giallo solo #EEDC00 pieno o gradiente saturo; mai giallo su blu/azzurro/notte; niente gialli pallidi; contenuti invariati; nessun marchio di terzi disegnato; status bar dei componenti del team; nomi livelli in italiano. Librerie: /tmp/claude-0/-home-user-posteit-code-connect/ae979a88-3777-5bfc-819f-8f026f89f23b/scratchpad/ai/v3/lib3.js (checkRules alla fine), v3/esp/lib_esp.js, v3/tim/ (script TIM), v3/forti/ (script dei temi rifatti).
Strumenti: Figma MCP via ToolSearch (use_figma, get_screenshot). Prima del primo use_figma leggi skill://figma/figma-use/SKILL.md con get_figma_skill (skillNames "resource:figma-use"). Transazionale, <50.000 caratteri. Dopo un timeout rileggi lo stato.
⚠ QUOTA FIGMA: massimo 24 chiamate. Verifica con screenshot (maxDimension 1000–1200), curl, Read; occhio severo.
Restituisci: cosa hai cambiato, difetti rimasti, chiamate usate. Non modificare il repository git.
