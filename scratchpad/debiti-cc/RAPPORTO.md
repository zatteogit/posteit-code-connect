# I debiti Code Connect, chiusi (03/09)

`node tools/check_template_props.mjs scratchpad/component-props.json`

| | prima | dopo |
|---|---:|---:|
| property lette e mai dichiarate | **40** | **0** |
| nodi assenti dal dump | **9** | **4** (dichiarati) |
| `npx tsc --noEmit` | 3 errori | pulito |

> **Il gate ne mostrava tre per volta, e li stavo leggendo in coda.** Per due
> settimane ho eseguito `… | tail -8` e concluso «tre drift»: erano quaranta.
> *Un gate che stampa un elenco va letto per intero o contato — la coda e' una
> finestra, non un verdetto*, ed e' la stessa forma del tetto di profondita' che
> risponde «niente» senza fallire.

## Che cosa vuol dire davvero una lettura senza bersaglio

`instance.getString('X')` su una property che il set NON dichiara torna
`undefined`. Il markup emesso diventa `«a href="undefined"»`, oppure — con
`getBoolean` — un blocco intero non viene emesso MAI. **Nessun errore, nessun
avviso, e il markup resta valido.** Su `footer-link` erano due attributi su tre;
su `button-group-default` era lo slot dei bottoni, cioe' il gruppo usciva vuoto
su una famiglia con 685 istanze.

## Le tre famiglie

**1. Lo SLOT e' per VARIANTE — il debito di `createSlot()`.** Ogni chiamata
genera un id di property nuovo, quindi una variante nata per clone ha il suo
slot. Sei famiglie: `hero-homepage` (3), `pill-showcase` (6),
`button-group-default` (4), `banner-campaign` (8), `hero-intro` (6),
`.carousel-b` (3). Il template ne leggeva **uno**, col nome generico, che non
esiste. Il rimedio e' comporre il nome dagli assi che il template gia' legge.

> ⚠ **E vanno letti i valori GREZZI delle varianti, non quelli mappati.** Su
> `hero-intro` la prima versione confrontava `breakpoint` e `concept` dopo la
> mappa alle classi CSS — e `breakpoint` mappa **tutte** le bande a stringa
> vuota. Avrebbe preso il ramo di default su diciotto varianti su diciotto,
> senza nessun errore. Serve una seconda `getEnum` che torna le chiavi.

**2. La property e' stata cancellata o non e' mai esistita** (26 casi). Qui la
regola e' del kit, non di Figma: si apre il file citato in `// source=`, si
guarda se il blocco che la property gateava c'e' **sempre, mai, o a volte**, e
si emette di conseguenza. Dove il valore e' contenuto (href, title, id, nomi
accessibili) si emette il letterale del kit, con la riga da cui viene.

**3. Il nodo citato non esiste piu'** (9 casi). Cinque erano componenti
**ricostruiti con un id nuovo** — stesso nome, `18462:*` — e si ripuntano. I
quattro `carousel-h-scroll-*` no: nel file non c'e' nessun componente con quel
nome, e non e' una dimenticanza — il carosello `slick-h-scroll` in questo file
**non e' un componente, e' una ricetta di composizione** applicata a 38 nodi di
pagina. Annotati, non cancellati: il markup del kit dentro quei template e' la
ricerca gia' fatta.

## Il cancello

200 righe, quattro somme di parte **identiche alla cifra** al baseline —
167 650,6424 · 130 525,0096 · 129 174,3335 · 128 995,4197 = **556 345,4052** —
zero stantie e zero sbordi. E' la verifica giusta per l'intera giornata: 41
rinomine di set, 39 nomi di blocco, 39 titoli di cartiglio, 9 property
rinominate, `show-search` ricablata, 19 label legate, la sezione Tassonomia
nuova e 25 sample tray portati a HUG **non muovono un pixel**.
