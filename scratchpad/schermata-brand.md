# `brand` — aperta il 21/08: Σ 0,06 e sette difetti

Prima schermata aperta con **tutti i blocchi già a delta zero**. I dieci blocchi
`main > .content` combaciano col kit alle quattro bande a **≤ 0,03**:

| | xs | sm | md | lg |
|---|---|---|---|---|
| Σ\|Δ\| dei 10 blocchi | 0,04 | 0,02 | 0,02 | 0,02 |

> **Un delta piccolo non è una schermata quasi giusta, e qui non lo è nemmeno un delta piccolo
> BLOCCO PER BLOCCO.** La scomposizione a due livelli — che su `bacheca` e `appuntamenti-home`
> aveva nominato la causa da sola — su `brand` dice soltanto che non c'è niente da correggere
> *in altezza*. Tutti e sette i difetti trovati sono invisibili a qualunque misura di
> geometria: il cancello che li trova è uno solo, ed è l'affiancamento a scala 1.

Diff a blocchi 8×8 a xs: **21,19 % → 20,71 %** (il grosso di ciò che resta è il marchio e le
frecce, ancora aperti).

## Chiusi

1. **Le quattro card `Card/picture/stretch` a xs erano `FIXED 360` in una riga da 390.**
   A sm, md e lg sono `FILL` — l'**incoerenza fra bande** lo nomina senza bisogno del kit. Il
   testo andava a capo 30px prima, e l'altezza non se ne accorgeva perché la card è clampata
   (`.line-clamp`, `max-height`): *un difetto assorbito da un clamp non muove un pixel*.
2. **`Come attivarla` e `Aenean fermentum nisi` allineate a sinistra a xs.** Il kit centra.
3. **Due link inline resi come testo normale** — `homepage poste.it` (infotabs) e
   `non consectetur nibh interdum` (showcase). Nel markup sono `<a>`; in Figma erano un
   segmento solo. Ora portano `UNDERLINE` e il colore legato a `interaction/label`.
4. **Dodici illustrazioni sbagliate**: il kit usa `ico-generic-risparmio` (moneta con le
   foglie) sette volte per pagina, e Figma rendeva due *equivalenti dichiarate* diverse —
   `Badge-80x80/Prodotti Type=Risparmio Postale` (un salvadanaio) e
   `Badge-80x80/Operazioni Type=Rendimenti`. Aggiunto l'asset vero alla page `Asset` e montato
   sulle quattro bande.

## La regola di `.main-pills h2`, misurata su nove pagine

**A xs è `center`, da sm è `start` — con due eccezioni, e stanno tutte e due nel markup:**

| caso | xs | sm+ |
|---|---|---|
| `.main-pills` (anche `-lead`, `-showcase`, `-collection-link`) | **center** | start |
| `.main-pills-basic` | left | start |
| h2 con l'utility **`text-left`** | left | left |

La terza riga è la più insidiosa: a lg rende `left` dove tutto il resto rende `start` — stesso
pixel, **valore dichiarato diverso**, ed è quello a dire che vince un'altra regola. Su
`cerca-spedizioni` sono cinque intestazioni su dieci.

⚠ **Censimento aperto, NON eseguito**: sui 200 frame, a xs, **11 intestazioni su 18** sono
`LEFT` dove la regola chiede `CENTER`, e stanno su sette schermate — cinque delle quali
**dichiarate chiuse** (`cerca`, `cerca-risultati`, `cerca-spedizioni`, `landing`, `premium`).
Non l'ho applicato in blocco perché il censimento Figma trova 18 intestazioni dove il kit ne
rende molte di più: il predicato (lo stile di testo) non le prende tutte, e una passata su un
predicato incompleto tocca le sbagliate. Va rifatto cercandole per **contenimento in
un'istanza `main-pills`**, non per stile.

## `resetOverrides()` dopo uno swap fa due cose diverse a seconda di dove sta il nodo

È la trappola cara di questo giro, e il costo è stato due giri di correzione.

> **Su un'istanza ANNIDATA nella struttura di un'altra istanza, `resetOverrides()` annulla
> anche lo `swapComponent` appena fatto** — perché lo swap *è* un override. Su un'istanza
> **autorata in pagina** invece lo swap sopravvive. Stessa coppia di righe, due esiti opposti,
> nessun errore: nove illustrazioni su dodici erano tornate al vecchio asset **col nome nuovo
> già scritto sopra**, cioè nella forma che un censimento sui nomi certifica come corretta.

> **E sulle tre autorate ha tolto il `layoutPositioning: ABSOLUTE`.** L'illustrazione è caduta
> nel flusso *dopo* l'etichetta, il `.keybtn-wrap` è passato da 120 a 184 sbordando dal
> genitore — e **le 200 altezze non si sono mosse di un millesimo**, perché il genitore è
> fisso. La firma è nel rapporto fra due scatole: un figlio più alto del padre.

La forma sicura, quando serve togliere una vernice ereditata, è **riassegnare `fills`
esplicitamente** invece di azzerare tutto.

Fatti del kit da non ri-derivare: `.keybtn-wrap` è alto **120** con `padding-top: 92`,
`background-position: 50% 0` e `background-size` **80 su `.keybtn-large`, 64 su `.keybtn`** —
la misura cambia con la classe, **non col breakpoint**; l'etichetta è 14/20 centrata.

## Restano aperti

- **Il marchio Postepay** del blocco 0: il kit rende la parola in due pesi (`Poste` bold blu +
  `pay` grigio), Figma un logotipo corsivo. Va cercato in `Loghi` sulla library.
- **Le frecce del carosello «Notizie»**: il kit ne rende due (misurate a x 310 e 354 a 414),
  Figma nessuna — ci sono solo i puntini.
