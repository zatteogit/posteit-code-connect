# Prompt per l'agente — Corporate: larghezze delle board e stress test responsive

Lavori sulla library Figma **UI Library - Corporate** e sul suo kit HTML di riferimento. Il criterio è sempre la
**fedeltà di resa al kit**: il kit renderizzato nel browser è la fonte di verità, Figma lo modella. Prima di tutto leggi
la memoria di progetto del repo Corporate (il suo `CLAUDE.md`) e rispetta le sue regole; dove questo prompt e quella
memoria divergono, chiedimelo.

## Obiettivo

1. **Fissare definitivamente la larghezza delle board per ogni breakpoint**, con dati d'uso reali e preset Figma.
2. **Legare i limiti del breakpoint a ogni board** (`minWidth`/`maxWidth`), così una schermata non esce dal proprio
   breakpoint.
3. **Stress test**: portare ogni schermata ai bordi del proprio breakpoint e dimostrare che si adatta da sola
   (FILL, HUG, wrap) e che cresce o cala in altezza **esattamente come il kit** alla stessa larghezza.

## 1 · Breakpoint: misurali dal kit, non assumerli

Leggi i breakpoint dal CSS che le pagine includono davvero (controlla i `<link>`: un foglio non incluso è codice
morto) e verificali sul DOM renderizzato con Playwright: soglie, larghezza del container per banda (fisso o fluido),
gutter. Scrivi la tabella `banda · min · max · container`. Il Corporate può avere breakpoint diversi da Bootstrap 3
(per esempio `lg` a 1024 e una banda larga a 1728, se il kit li usa): lo decide il CSS, non l'abitudine.

## 2 · Larghezza della board: dati Italia + preset Figma

Dati d'uso (StatCounter Global Stats, Italia, **agosto 2026**):
- piattaforme: desktop 52,9% · mobile 45,7% · tablet 1,3%; mobile OS: Android 65,0% · iOS 35,0%;
- mobile: 375×812 15,1% · 414×896 12,4% · 360×800 7,5% · 390×844 7,5% · 393×873 4,9% · 384×832 4,7%;
- tablet: 800×1280 10,5% · 1280×800 10,3% · 768×1024 8,9% · 960×540 4,7% · 1334×800 4,0% · 820×1180 3,3%;
- desktop: 1920×1080 22,1% · 1536×864 11,5% · 1366×768 7,6% · 1280×720 3,8% (i 375×812 e 384×832 fra i desktop
  sono telefoni in modalità desktop: rumore).

Preset Figma attuali: iPhone 17 / 16 & 17 Pro 402×874 · iPhone 16 393×852 · 16 & 17 Pro Max 440×956 · 16 Plus 430×932
· Air 420×912 · 14 & 15 Pro Max 430×932 · 14 & 15 Pro 393×852 · 13 & 14 390×844 · 14 Plus 428×926 · Android Compact
412×917 · Android Medium 700×840 · iPad mini 8.3 744×1133 · Surface Pro 8 1440×960 · iPad Pro 11" 834×1194 · iPad Pro
12.9" 1024×1366 · Android Expanded 1280×800 · MacBook Air 1280×832 · MacBook Pro 14" 1512×982 · MacBook Pro 16"
1728×1117 · Desktop 1440×1024. Preset d'archivio: iPhone 13 mini / 11 Pro / X 375×812 · iPhone SE 320×568 · 13 Pro Max
428×926 · 13 / 13 Pro 390×844 · 11 Pro Max 414×896 · 8 Plus 414×736 · 8 375×667 · Android Small 360×640 · Android
Large 360×800 · Pixel 2 411×731 · Pixel 2 XL 411×823 · iPad mini 5 768×1024 · Surface Pro 4 1368×912 · MacBook
1152×700 · MacBook Pro 1440×900 · Surface Book 1500×1000 · iMac 1280×720. Il prototipo mostra la cornice del
dispositivo solo se il frame ha la misura esatta di un preset.

Per ogni banda scegli una larghezza **dentro la banda**, con un preset, e scrivi il perché con un numero d'uso. Per
riferimento, sulla library Poste.it la decisione è stata: xs 414×896 (iPhone 11 Pro Max, 2ª in Italia, a 2 px
dall'Android Compact), sm 768×1024 (iPad mini 5), md 1024×1366 (iPad Pro 12.9"), lg 1440×1024 (Desktop). Aggiungi le
**larghezze di verifica** (non board): 375 e 360 sotto la banda più stretta, 1920 sopra la più larga. Proponimi la
tabella prima di migrare, con il costo di ogni cambio (rimisure, board da ridimensionare).

## 3 · Esecuzione in Figma

- **Letture via REST**, scritture col connettore Figma **accorpate** (il connettore ha un limite a finestra: 600
  chiamate al giorno e 20 al minuto sul piano Enterprise). Il token REST sta in `FIGMA_TOKEN`, **mai** in un file
  tracciato: se non c'è in ambiente, chiedimelo.
- Con la REST fai: il cancello delle altezze delle board in una chiamata (`GET /v1/files/:key/nodes?ids=<page>&depth=2`
  → `absoluteBoundingBox`), gli sbordi, i censimenti. Attenzione: la REST legge lo stato salvato, quindi dopo una
  scrittura aspetta qualche secondo; e se un numero non torna, rileggi prima di concludere. Un genitore può restare
  stantio: si sblocca toccando un consumatore (per esempio `paddingBottom` +1 e −1 nella stessa scrittura).
- Le board cambiano larghezza con `resize(w, h)` e poi `layoutSizingVertical = 'HUG'` se era HUG. Dopo averle
  allargate, allarga le sezioni e ricolloca le sezioni successive mantenendo gli stacchi.
- `minWidth`/`maxWidth` di ogni board vanno **legati** alle variabili dei limiti del breakpoint (se non esistono, creale
  per modo), con la board fissata sul modo della propria banda: controlla `explicitVariableModes`.
- Le variabili di default della board (larghezza e altezza di viewport per banda) vanno allineate ai preset scelti.

## 4 · Stress test

Per ogni banda, ai due bordi (es. xs 360 e 767, poi le altre):
1. misura il kit in locale alle stesse larghezze: altezza di `main` e del documento, pagina per pagina (Playwright,
   immagini forzate a caricare, niente `loading=lazy` mai portato in viewport);
2. porta **tutte le board della banda** a quella larghezza in una chiamata sola;
3. leggi via REST e controlla, pagina per pagina:
   - **sbordi**: nessun nodo visibile esce in orizzontale dal primo antenato che ritaglia (i nodi spenti non contano;
     gli sfondi e i pattern voluti più larghi della board stanno dentro un ritaglio);
   - **larghezze bloccate**: nessun nodo resta `FIXED` alla larghezza vecchia. ⚠ Un nodo spento legge `FIXED` anche
     quando è `FILL`: prima di correggerlo guarda la main;
   - **altezze**: la crescita rispetto alla larghezza base deve essere **la stessa del kit**, a meno di un residuo con
     la causa scritta. Un delta senza causa è aperto a qualunque dimensione.
4. riporta le board alla larghezza base e verifica che il cancello torni identico.

Classifica ogni difetto trovato per causa (morsetto sbagliato, `FIXED` dove serviva `FILL`, soglia di wrap calibrata
su una larghezza sola, testo `NONE` invece di `HEIGHT`, ecc.), correggi alla radice (sulla main quando è la main) e
ripeti la corsa. Ricorda che dentro una banda fluida alcune soglie non esistono (due colonne che devono impilare a una
larghezza e affiancarsi a un'altra): lì il carrier è la variante di banda, e va dichiarato, non forzato.

## Consegna

- tabella delle larghezze con fonti (autore/ente e anno, URL) e la decisione;
- elenco dei difetti trovati dallo stress test, per causa, con la correzione e la prova (numeri prima/dopo);
- memoria di progetto aggiornata **solo** con ciò che cambia una regola o un fatto; la cronaca nel diario;
- commit e push sul ramo di lavoro, niente pubblicazione della library (la decide l'utente).
