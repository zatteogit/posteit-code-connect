# Voce 1 eseguita: 83 gusci sciolti, zero pixel (03/09)

## Il censimento, su tutte e 200 le bande

Il piano stimava ~104 da un quarto del file. Misurati tutti:

| classe | n | che cos'e' | che cosa si fa |
|---|---:|---|---|
| **guscio monofiglio** | **83** | FRAME col nome vecchio, senza padding, fill, stroke, ritaglio ed effetti, con dentro **una sola INSTANCE** | **sciolto**: l'istanza prende il suo posto |
| **anatomia scollegata** | **19** | FRAME con quattro figli (`icon-wrap` · `label` · `icon-wrap` · `focus-ring`), tutti `link/default`, tutti su `assistenza-home` | da ricomporre — v. sotto |
| guscio VUOTO | 4 | `button/text/default` con **zero figli** | la classe dei gusci vuoti del 26/08, ricomparsa |
| altri | ~1 | | |

> **Il `gap` e' irrilevante con UN figlio solo**, perche' si applica *fra* figli.
> Nove gusci portavano `itemSpacing: 4` e il censimento li teneva fuori dai
> «puri»: sono gusci puri travestiti, e il predicato dello scioglimento non deve
> guardare il gap. *Una proprieta' inerte non e' un valore da rispettare.*

## Lo scioglimento

L'istanza eredita dal guscio, **letto prima di muovere**: `layoutSizingHorizontal`,
`layoutSizingVertical`, `layoutGrow`, `layoutAlign`, la visibilita', e — se il
guscio era `ABSOLUTE` — anche `layoutPositioning`, `x`, `y` e i vincoli. Poi il
guscio si rimuove.

**83 su 83, zero falliti**, e le quattro somme del cancello **identiche alla
cifra**: 167 650,6424 · 130 525,0096 · 129 174,3335 · 128 995,4197, zero stantie
e zero sbordi. *Uno scioglimento che conserva il sizing e' neutro per
costruzione, e il cancello e' la prova che lo era davvero.*

## Che cosa resta

**Le 19 anatomie non si sciolgono: si ricompongono**, e prima va deciso in che
cosa. Il diario del 02/09 dice che su `assistenza-home` cinque titoli di card
sono `link/default` mentre il kit li' ha un «a» dentro `h3.cards-text-heading` —
cioe' la famiglia giusta potrebbe essere **`title-link`**, costruita apposta quel
giorno. Va misurato prima: due famiglie che differiscono per il corpo del testo
si distinguono dalla tipografia, non dal nome.

⚠ **E i quattro gusci VUOTI sono la classe del 26/08 che ricompare.** Quel
censimento era chiuso («il predicato risponde vuoto»); questi sono `FRAME` col
nome di un componente e **zero figli**, cioe' il posto di un bottone che nessuno
ha mai messo. *Un censimento chiuso e' la fine di quella domanda dentro il
perimetro che aveva.*

## Le 19 anatomie, ricomposte (03/09)

**Non erano `link`, erano `title-link`** — la famiglia costruita il 02/09 proprio
per questa ancora. Firma **unica su tutte e 19**: stile `heading/small`, 20/30
Semi Bold, blu `#0047BB`, dentro un nodo `heading`. E il kit conferma:
`cards-default-icon-04..07` danno
`«h3 class="cards-text-heading"»«a href="#" title="…"»Lorem«span class="icon"»`.

> **Il nome del nodo diceva `link/default`, e la tipografia diceva un'altra
> famiglia.** `link` e' 16/24 in una scatola da 24, `title-link` e' 20/30 in una
> da 30: due famiglie che condividono l'anatomia si distinguono dal **corpo del
> testo**, non dal nome. E' la terza volta che il nome di un nodo dichiara
> un'ancora che il nodo non segue.

Ricomposte come istanze di `State=enabled, Icon Position=trailing`, con
`Label`, `Has Icon`, `Icon Type` (la freccia letta dal nodo che si sostituisce) e
`Focus Ring: false`, ereditando sizing e allineamento. **19 su 19**, dentro il
`heading` giusto, scatole conservate (356x30 a xs), **zero istanze orfane sulla
page**, e le quattro somme del cancello identiche alla cifra —
`assistenza-home` ai suoi valori chiusi 4619,2998 · 4569,6499 · 4100,1001 ·
3924,1001.

### Due trappole, e la seconda e' nuova

> ⚠ **Dentro il percorso di uno SLOT annidato (`I…;…`) gli id raccolti
> camminando non reggono.** `getNodeByIdAsync` restituisce un nodo e la prima
> lettura di un suo CAMPO solleva. La forma che funziona e' **ricamminare a ogni
> voce** — trova il primo, lavoralo, ricammina — che e' anche il censimento dei
> residui.

> ⚠ **Una chiamata che riporta diciannove errori PUO' aver applicato tutto.** La
> passata ha restituito `fatti: 0` e 19 `pendenti` con «in get_characters»; il
> ricensimento subito dopo ha trovato **19 istanze di `title-link` e zero
> anatomie**, con le etichette giuste — cioe' il lavoro era fatto. La spiegazione
> plausibile e' che la chiamata sia stata **ritentata**, e che il risultato
> riportato sia quello del tentativo fallito mentre nel file c'e' quello riuscito.
> La regola gia' scritta per il timeout e per l'«internal error» vale anche
> quando l'errore e' *dentro* il tuo `try/catch`: **dopo un errore si rilegge lo
> stato, non si ri-esegue.** La seconda passata infatti non ha trovato piu' nulla
> — e senza il ricensimento l'avrei letta come «il predicato non funziona».
