Riprendi e COMPLETA la sezione «G3 · 8 · 45 milioni di esperienze» (id 2153:14669, ora a x=3400 y=83389) nella page «AI» (1995:14) del file Figma S0ylugrYCEhHT8Y7YB0bu0. Un agente precedente si è fermato a metà per un limite d'uso: NON rifare ciò che esiste.

GIÀ FATTO (non toccare, salvo difetti evidenti): «apertura capitolo · 45 milioni di esperienze» 2153:14673, «schema · le tre leve» 2153:14705, riga «riga · 1 · Leva TEMA · dieci temi sulla stessa Home» 2154:9228, T1 Disney (etichetta 2154:9231 + Home 2154:9234 a x=80), T2 Nintendo (etichetta 2155:16000 + Home 2155:16003 a x=554). Passo fra i temi 474, Home y=1700.

DA FARE, nell'ordine (priorità alla parte alta se la quota finisce):
1. Temi T3…T10 sulla stessa riga (x = 80 + 474·i), stessa forma di T1/T2: etichetta sopra + Home clonata dalla base team Glass chiaro 2109:4791 con applyTheme. Specifica di ogni tema: /tmp/claude-0/-home-user-posteit-code-connect/ae979a88-3777-5bfc-819f-8f026f89f23b/scratchpad/ai/v3/temi_cobranding.md §6 (T3 Azzurri, T4 Milano Cortina, T5 Polis, T6 Green, T7 Casa, T8 Grande e chiaro, T9 Filatelia arte, T10 Natale). Due temi per chiamata se stai sotto 50.000 caratteri.
2. Riga «Pre-login dei temi»: i pre-login descritti in §6 per T1, T2, T3, T5, T6 (almeno questi cinque; gli altri se resta quota), 402×874.
3. Riga «Tre esperienze dalla stessa Home» (§7): Gianluca (Junior × T1 × contenuti Junior), Antonella (Premium × T3 × contenuti Premium), Giada (Senior × T5 × contenuti Senior), con etichetta che dice cosa è sparito.
4. Allarga/allunga la sezione per contenere tutto con margine 80, nessuna sovrapposizione.

LIBRERIE GIÀ PRONTE (le ha scritte l'agente precedente, usale): v3/lib3.js (primitive, incollalo in testa), v3/esp/lib_esp.js e v3/esp/extra.js (stamp, lockup, ph segnaposto, baseClone, applyTheme, star/crystal/leaf…), v3/esp/add.js (come sono stati costruiti T1 e T2: imita). Percorso base: /tmp/claude-0/-home-user-posteit-code-connect/ae979a88-3777-5bfc-819f-8f026f89f23b/scratchpad/ai/. Leggi anche v3/brief_v3.md per le regole.

REGOLE NON NEGOZIABILI:
- Giallo solo #EEDC00 pieno (o il gradiente saturo #FAE700→#EEDC00→#E4CF0C); niente gialli pallidi/paglierini; mai giallo su blu; #03338F non si usa qui. Premium = blu navy.
- Contenuti (testi, cifre) presi da ../v2/content.json, invariati.
- MAI disegnare o imitare personaggi, loghi o marchi di terzi (Disney, Nintendo/Pokémon, FIGC/Nazionale, Milano Cortina, stemmi comunali): al loro posto il segnaposto ph() con nome «ASSET UFFICIALE · Filatelia/partner · DA INSERIRE» e il lockup a francobollo. Colori e motivi astratti (notte, pixel, strisce, neve, foglie) sì.
- Status bar: i componenti del team (dark 2122:11560, light 2122:11572) — lib3.statusBar lo fa già.
- Nomi dei livelli in italiano. Non modificare nessun nodo fuori da questa sezione (la base 2109:4791 si CLONA, non si tocca).

STRUMENTI: Figma MCP via ToolSearch (use_figma, get_screenshot). Prima del primo use_figma leggi con get_figma_skill «skill://figma/figma-use/SKILL.md» (skillNames "resource:figma-use"). Ogni use_figma: setCurrentPageAsync una volta, return degli id, <50.000 caratteri, transazionale. Dopo un timeout rileggi lo stato, non rieseguire.
⚠ QUOTA FIGMA MOLTO LIMITATA (condivisa con altri agenti): massimo 35 chiamate in totale, screenshot compresi. Verifica visiva: uno screenshot per riga (maxDimension 2400), scaricato con curl in locale e letto con Read; correggi i difetti visibili (testi tagliati, sovrapposizioni, gialli pallidi, segnaposto mancanti).

Restituisci: id dei nodi creati per riga, cosa è rimasto da fare, chiamate usate, difetti noti.
