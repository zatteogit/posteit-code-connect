# `.Personas` — schema della collection rimossa il 27/08

Decisione dell'utente: **si toglie, si rifà per bene in un altro file.** Questo è lo schema
di partenza per rifarla; i *valori* non sono qui perché erano dati di prototipazione
(due persone, «Anna» e «Salvatore»: nomi, indirizzi, documenti, carte) e vanno riscelti,
non recuperati. Restano nella cronologia versioni del file Figma.

## Che cos'era

Collection **privata** (`hiddenFromPublishing: true`, quindi mai esposta ai file
consumatori), due modi — `Anna` · `Salvatore` — **399 variabili**: 389 STRING e 10 BOOLEAN.
Serviva a riempire le anteprime con dati coerenti fra loro invece che con «Lorem ipsum».

Al momento della rimozione: **zero alias entranti**, **zero stili** che la usassero, **zero
pin di modo** su qualunque page, e **una sola** variabile su 399 legata a un nodo.

## I due difetti di impianto, che è la ragione per cui va rifatta

1. **Ogni campo esiste due volte: il valore e la sua etichetta.** `street-name` e
   `street-name-label`, `iban` e `iban-label`, `tax-code` e `tax-code-label`… È così che 399
   variabili coprono ~200 campi. Ma un'etichetta **non è un dato di persona**: è
   microcopy dell'interfaccia, uguale per Anna e per Salvatore — e infatti nel campione
   `physical/distinguishing-marks-label` vale «Segni particolari» in tutti e due i modi.
   Un'etichetta che non varia col modo non ha ragione di stare in una collection per modo.
2. **Lo stesso indirizzo è modellato sei volte.** `billing`, `domicile`, `residence`,
   `shipping`, `workplace` e `UP/favorite/address` ripetono gli stessi 22-24 campi
   (`street-prefix`, `street-name`, `street-number`, `locality-zip`, `locality-name`,
   `province-abbr`, `province-full`, `full`, …). Un indirizzo è **una forma**, e i sei sono
   sei *ruoli* della stessa forma.

⚠ E c'erano refusi nei dati, che un rifacimento non deve riportarsi dietro:
`billing/full-label` = «Indirizzo **do** fatturazione» per Anna e «di» per Salvatore;
`UP/favorite/address/province-abbr-label` = «Provincia» per Anna e «**RI**» per Salvatore
(un'etichetta che porta il valore di un'altra provincia).

## Lo schema, gruppo per gruppo

`*` = BOOLEAN. Il numero è quante variabili aveva il gruppo, etichette comprese.

| gruppo | n | campi |
|---|---:|---|
| `personal` | 50 | anagrafica: `name-{first,last,full,initials*}`, `birth-date-{day,month-{number,abbr,full},year-{abbr,full},full}`, `birth-place-{locality,city-full,province-{abbr,full},country-full}`, `gender-{abbr,full}`, `marital-status`, `tax-code`, `p-iva-code`, `codice-ufficio-code`, `section-title` |
| `persona giuridica - rapp legale` | 69 | l'anagrafica di sopra **più** i dati amministrativi: `ragione-soc-pg`, `codice-fiscale-pg`, `p-iva`, `gruppo-iva`, `iva-vendite`, `email-pg`, `email-PEC-pg`, `indirizzo-pg`, `modalità-invio-fattura`, `riferimento-amministrazione`, `segmento`, `inizio-validità`, `fine-validità` |
| `identity-card` | 39 | `type`, `id`, `issue-{date-*,place,authority-{type,full}}`, `expiry-date-*` |
| `payment/postepay-evolution-01` e `/postepay-standard-01` | 31 ×2 | `product-name`, `card-type`, `pan-{full,last}`, `expiry-date-{month,year,full}`, `cvv2-cvc2`, `iban`, `account-{amount,available}-{units,cents,full}`, e i cinque booleani `has-{product,iban}*` `is-{active,blocked,expired}*` |
| `domicile` | 28 | indirizzo + `country-full` + le tre etichette `*-domicile` |
| `shipping` | 24 | indirizzo + `nation` |
| `residence` · `workplace` | 23 ×2 | indirizzo |
| `billing` · `UP/favorite/address` | 22 ×2 | indirizzo (senza `street-number` e `section-title`) |
| `contact` | 14 | `personal-email`, `pec-email`, `work-email`, `personal-phone-{home,mobile}`, `work-phone`, `password`, `password-verifica` |
| `physical` | 10 | `height` + `height-suffix`, `eye-color`, `hair-color`, `distinguishing-marks` |
| `UP/favorite/detail` | 8 | `name`, `id`, `phone`, `fax` |
| `education` | 3 | `last-degree` |
| `UP` · `payment` | 1 ×2 | solo `section-title` |

## Come rifarla, se serve

Le due correzioni di impianto suggeriscono una forma molto più piccola: **una collection di
contenuto con l'indirizzo come forma unica** (istanziata per ruolo) e **le etichette fuori**,
perché sono microcopy e non variano per persona. A occhio i campi *veri* per persona sono
sull'ordine dei 120, non 399 — ma è un conto da rifare sul contenuto che serve davvero,
non su questo elenco.
