RIFINITURA di due stili (page «AI» 1995:14, file Figma S0ylugrYCEhHT8Y7YB0bu0). Obiettivo del design lead: grafiche PERFETTE. Lavora sulle schermate esistenti (modifica in place; NON toccare frame con «demo ·» nel nome, verranno rigenerati).

A. «G3 · 3 · Filatelia pop» (2120:4525) — revisione: «rumoroso: dentellature, annulli, codici a barre, oggetti ruotati; per un tradizionalista è infantile». Il design lead ha anche detto che i francobolli li abbiamo usati TROPPO. Rendilo adulto e pulito mantenendo l'idea:
- dentellatura SOLO sul blocco protagonista di ogni schermata (es. Situazione finanziaria nella Home; la carta nella Junior; l'importo nell'esito); tutte le altre card diventano card pulite (bianche, raggio 16, bordo 2 px #1A1C1E e ombra piena 3/3 #1A1C1E — lo «stile adesivo» senza dentelli);
- UN SOLO annullo per schermata (quello dell'esito o della data del promemoria); togli gli altri;
- niente oggetti ruotati sopra il testo; rotazione massima 3° e solo su elementi decorativi senza testo;
- codici a barre: tienine uno solo, nella schermata Posta e pacchi (dove ha senso), non nella Home;
- tab bar «a striscia di francobolli»: tieni la voce attiva a francobollo, le altre voci su fondo bianco semplice con separatori 1 px (via i dentelli fra le voci);
- pre-login t0/t1/t2: il «foglio di francobolli in deriva» diventa un foglio ordinato di 3×2 francobolli grandi a griglia, meno elementi, niente foto d'archivio; la deriva resta (i tre fotogrammi devono rimanere diversi: sposta il foglio di 24 px fra t0, t1, t2).
Applica a: Home Poste, Personalizzata (Notte), Premium, Junior, Zoom accessibile, Pre-login t0/t1/t2, Patrimonio, Carte, Operazione eseguita, Posta e pacchi, Dose giallissima/gialla/menogialla. Aggiorna la scheda proposta della sezione («scheda proposta») con la regola: «il francobollo è la cornice del dato protagonista, uno per schermata».

B. «G3 · 4 · Sorgente» (2120:6344) — revisione: «Home da fintech qualunque, metà bianca». La forma gialla viva (blob) è l'idea: nella Home Poste e nelle dosi la forma deve essere protagonista della prima schermata, non una testata:
- la forma gialla #EEDC00 occupa 55–65% della prima schermata (0–874), bordo organico (curve ampie, niente onde piccole), contiene saluto + Patrimonio (cifra 56 Bold #0047BB) + «Scopri di più»; un secondo lobo della stessa forma entra da destra a metà pagina e fa da fondo alla card «Operazioni» o al Mondo Poste (il campo resta bianco sotto);
- card su fondo bianco: grigio chiaro #F2F3F5 raggio 24, niente vetro sul bianco;
- nella Premium la forma diventa navy #002E5D con cifra bianca (niente giallo sopra il navy);
- nella Junior la forma contiene la carta Green (già disegnata pulita da un giro precedente: non rifarla);
- ciambella del Patrimonio: tratteggio del Risparmio più rado (dash 6/6) o grigio pieno #C4C6CC se il tratteggio resta illeggibile;
- controlla anche Pre-login t0/t1/t2 (la forma deve cambiare fra i tre fotogrammi: già così; verifica) ed esito.

REGOLE: giallo solo #EEDC00 pieno o gradiente saturo #FAE700→#EEDC00→#E4CF0C; mai giallo su blu; niente gialli pallidi; #03338F non si usa qui; contenuti invariati (../v2/content.json); saluto piccolo 16/24 senza puntino; nessun 3D giallo direttamente su campo giallo (usa le versioni «adesivo fustellato» già presenti nel file: sezione risorse 2020:2936, frame «3D con fondo trasparente…», rettangoli «3D adesivo fustellato · …» — copia l'imageHash dal loro fill); nomi livelli in italiano.
Librerie: /tmp/claude-0/-home-user-posteit-code-connect/ae979a88-3777-5bfc-819f-8f026f89f23b/scratchpad/ai/v3/lib3.js (incollala; checkRules a fine lavoro); schede v3/style3_playful-gamified.md e v3/style3_neural-glass.md.
Strumenti: Figma MCP via ToolSearch (use_figma, get_screenshot). Prima del primo use_figma leggi skill://figma/figma-use/SKILL.md con get_figma_skill (skillNames "resource:figma-use"). Transazionale, <50.000 caratteri. Dopo un timeout rileggi lo stato. Per le verifiche puoi usare node.exportAsync dentro use_figma solo se ti serve un controllo di dimensioni; il controllo visivo si fa con get_screenshot (maxDimension 1000–1200), curl, Read.
⚠ QUOTA FIGMA: massimo 26 chiamate. Guarda le schermate finite con occhio severo prima di chiudere.
Restituisci: cosa hai cambiato per schermata, difetti rimasti, chiamate usate. Non modificare il repository git. Un altro agente sta rifacendo «G3 · 2 · Finestra»: non toccarla e non spostare sezioni.
