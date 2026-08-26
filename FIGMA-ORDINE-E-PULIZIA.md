# Ordine e pulizia del file Figma

Audit operativo del 23/08/2026 sul file `UI Library — Poste.it`
(`h5vaYJomRGgEPKXR1LsfYu`). Questo documento separa ciò che può essere corretto
senza cambiare l'API del design system da ciò che richiede una migrazione dei
consumer.

## La slash taxonomy, vista dall'utente Figma

| oggetto | `famiglia/sottofamiglia/nome` crea cartelle? | comportamento reale |
|---|---|---|
| componenti e component set | **sì** | gerarchia in Assets e nello swap/Instance menu; con *Show subfolders* diventa una struttura annidata |
| stili | **sì** | i prefissi separati da slash diventano gruppi/folder nei picker |
| variabili | **sì, dentro la collection** | i segmenti diventano gruppi annidati nella Variables view; collection e mode restano livelli distinti |
| frame, section, group e layer | **no** | la slash resta testo nel nome; il Layers panel segue la gerarchia reale parent/child e l'ordine dei sibling |
| pagine | **no** | nell'Assets browser le pagine sono presentate in ordine alfanumerico, non nell'ordine del file |

Conseguenza: la convenzione `family/variant` è corretta per componenti, stili e
variabili. Nei frame di documentazione la gerarchia deve invece essere costruita
con `SECTION`/`FRAME`, non simulata nel nome.

Fonti Figma: *Components collection — Tips for component management*, *Name and
organize components*, *Create and manage variables and collections*, *View
layers and pages in the left sidebar*.

## Convenzione applicabile

- Componenti: `family/pattern/name`; breakpoint, stato, tema e presenze sono
  property/variant/boolean, non nuovi segmenti del nome.
- Variabili: `tier/role/property`, dentro collection coerenti; un token semantico
  aliasa un primitive e non lo duplica.
- Layer: nome semantico corto (`title`, `content`, `media`, `actions`, `slot-*`).
  Vincoli, provenienza asset e note di implementazione vivono in `description`.
- Frame di documentazione: una section per famiglia, frame per esempio o
  variante; niente group usati solo come cartelle.
- Materiale storico: pagina d'archivio esplicita, esclusa dal gate produttivo ma
  ancora censita.

## Inventario e decisioni

La fotografia iniziale conta 935 componenti, 150 set, 21.386 istanze, 4.921
slot, 5.829 group e 1.224 variabili locali (213 color, 397 string, 575 float,
39 boolean). Non esistono nomi di component set esattamente duplicati.

### Correzioni sicure

- separare le tavole che si sovrappongono in Data display, Navigation, Section,
  Asset e Containment;
- spostare le indicazioni `SEGNAPOSTO`, `tech-debt-note` e le note editoriali
  dai nomi alle description, conservando nomi semantici;
- rendere esplicita la pagina di archivio e distinguerla dalle pagine produttive;
- eliminare group che non portano trasformazioni, maschere, layout o
  semantica, senza toccare i group interni agli SVG;
- mantenere la copertura Code Connect produttiva separata dai componenti
  conservati soltanto in archivio.

### Ripetizioni da trasformare in componenti o slot

- il corpo ricco ripetuto degli accordion è ora
  `.building-blocks/accordion/rich-body` nello slot `Content` dell'item;
- i dati PosteID ripetuti sono ora `Card/posteid-data` e
  `Accordion/posteid-credentials`;
- il footer Milano Cortina riusa la fascia extra del footer standard nella
  composizione e mantiene una sola famiglia per breakpoint/area;
- le strutture ripetute ancora prive di property vengono marcate nel relativo
  Code Connect come slot da esporre, evitando copie di markup silenziose.

### Duplicati ad alto rischio: marcati, non fusi automaticamente

| famiglia | evidenza | decisione |
|---|---|---|
| pesi tipografici `.Primitives` / `Responsive` | stessi nomi, molti consumer e modi diversi | migrazione dedicata con conteggio consumer |
| `radius/full` vecchio / semantico | 2.186 consumer contro 1 | alias e migrazione separata, niente cancellazione diretta |
| button 9175 / 9225 | famiglie storiche con API diverse | confronto proprietà e consumer prima del merge |
| input 2019 / 8841 / 9013 | stati e semantica non uniformi | normalizzazione per famiglia |
| table 10662 / 10663 / 13761 | serie sovrapposte ma non equivalenti | consolidamento dopo gate sui consumer |

Fondere questi oggetti senza migrazione romperebbe override e istanze. Sono
debito tracciato, non pulizia cosmetica da fare in blocco.

## Gate di chiusura

Il giro è chiuso soltanto quando:

1. le sovrapposizioni certe sono rimosse e la disposizione è leggibile;
2. i nomi tecnici sono trasferiti nelle description senza perdere informazione;
3. la slash taxonomy è verificata in Assets, Instance menu e Variables view;
4. Code Connect non ha componenti produttivi scoperti né template orfani;
5. le pagine modificate passano screenshot a quattro bande e il gate globale
   resta 200/200 senza frame monchi, stantii o sbordamenti funzionali.
