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
