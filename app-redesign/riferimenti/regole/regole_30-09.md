# Regole comuni (valgono per tutti i brief)
File Figma: S0ylugrYCEhHT8Y7YB0bu0, page «AI» (id 1995:14). Strumento: mcp__Figma__use_figma (caricalo con ToolSearch "select:mcp__Figma__use_figma,mcp__Figma__get_screenshot" se serve).
Prima di scrivere: carica le skill con get_figma_skill / skillNames "resource:figma-use" (e "resource:figma-use-motion" solo se tocchi animazioni).
Limiti tecnici: ogni chiamata use_figma < 50k caratteri, transazionale; get_screenshot va in timeout su sezioni grandi → screenshot per singolo frame. Dopo un errore o timeout rileggi lo stato, non rieseguire alla cieca.
Gli URL restituiti da get_screenshot/export sono segreti: scaricali con curl in una cartella del tuo scratch, non riportarli mai nel testo finale.

Regole di progetto (non negoziabili):
- Contenuti invariati (testi, cifre, nomi): si cambia solo la grafica.
- Giallo #EEDC00 pieno è il campo dominante, blu sopra. MAI giallo su blu. MAI giallo pallido/paglierino. Gradiente giallo solo #FAE700→#EEDC00→#E4CF0C.
- MAI giallo su giallo (oggetti gialli su campo giallo: serve bordo/fustella bianca o fondo diverso).
- Premium = navy. Saluto piccolo 16/24 senza punto.
- #03338F solo nei titoli di sezione di «Punto, linea, campo».
- Niente francobolli. Niente quadrati bianchi dietro i 3D. Niente piastre bianche dietro i titoli di sezione.
- Il titolo «Situazione finanziaria» NON esiste più: la sezione si chiama «Patrimonio».
- Mai disegnare/imitare personaggi, loghi o marchi di terzi (Disney, Nintendo/Pokémon, FIGC, TIM, ecc.). Se un asset ufficiale è già stato inserito dall'utente nel file, puoi RIUSARLO (clone del nodo) senza modificarlo; altrimenti segnaposto «ASSET UFFICIALE · … · DA INSERIRE».
- Non modificare gli originali in page WIP/BACKUP/Benchmark né i component set «iPhone Duo» (2265:25982) e «iPhone 18 Pro» (2265:25999) né la sezione di specifiche Apple «iPhone Duo» (2338:18077): solo istanze/clone.
- Niente repo git: non toccare file del repo.
- Ogni frame che modifichi: verifica con screenshot a fine lavoro (scala leggibile) e correggi sovrapposizioni, testi tagliati, elementi fuori schermo.
- Consegna finale (testo): elenco degli id creati/modificati, cosa hai fatto, cosa resta aperto. Breve.

Aggiornamenti utente del 29–30/09 (valgono ovunque):
- Nelle parti NON pubblicitarie niente claim o copy editoriali inventati («La carta che ti rende libero», «Edizione della sera»…). I testi dell'app restano (es. «Hai ancora molto da scoprire» è contenuto dell'app).
- Niente numeri d'ordine decorativi (01, 02, 1, 2, 3…) su tessere, mondo Poste, tappe.
- Niente ufficio giallo 3D.
- Le etichette sopra i frame e le righe-didascalia NON vanno trasformate in gruppi né rinominate in massa: lo fa il coordinatore alla fine. Puoi cambiarne il testo.
- Prima pagina: il separatore è ora «filetto 1 px con segno di paragrafo» (quadratino 7×7 blu a sinistra, allineato al margine contenuto).

## Blu delle icone (direttiva utente, 30/09)
Le ICONE sono **#003575** (il blu più scuro scelto dall'utente nel Quick Win del team), **non #0047BB**. #0047BB resta per CTA a pillola, link testuali e stati attivi dove già usato. Non ripristinare mai #0047BB su un'icona che l'utente ha portato a #003575. Loghi (Poste Italiane, TIM, partner) non si ricolorano mai.


## Eccezione: proposte TEMATIZZATE (direttiva utente, 30/09)
Nei temi (Big Hero 6, Minions, Stitch, One Piece, Disney, Nintendo, Nazionale, temi di forma) il colore delle icone e degli altri dettagli **è caratterizzato dal tema**, come nelle versioni originali: si conserva (o si ripristina) quello dell'originale. #003575 vale per le proposte Poste non tematizzate.
