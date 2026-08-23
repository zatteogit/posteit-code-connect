# Visibilità header — landing, iniziative, PosteID (23/08)

## Esito

Non serve una nuova famiglia `header/iniziative`. Il modello esistente copre
le casistiche con gli assi `area × logged-user × sticky-cta`, le BOOLEAN
`show-top-bar`, `show-menu`, `show-search`, `show-assistance` e le variabili
della collection `Responsive`.

La regola strutturale è: **si nascondono i contenuti dei frame laterali, non i
frame laterali**. I due wrapper vuoti restano simmetrici e tengono il marchio
centrato; nascondere `left` o `right` altera la distribuzione e fa entrare il
logo nello spazio liberato.

## Matrice consigliata

| consumer | top bar | menu | ricerca | azione assistenza | frame laterali | drawer assistenza |
|---|---:|---:|---:|---:|---:|---:|
| landing | false | true | true | false | visibili | montato, chiuso |
| premium / iniziative | false | true | true | false | visibili | montato, chiuso |
| PosteID | false | false | false | false | visibili | montato, chiuso |

`landing.shtml` e `premium.shtml` marcano la fedbar con `.hide` e includono
entrambi `navbar-content-landing.html`. Il file
`navbar-content-iniziative.html` è un duplicato morto e non giustifica una
famiglia Figma distinta. PosteID usa invece una navbar inline minima: i due
wrapper laterali sono vuoti ma presenti, proprio per centrare il logo.

Il drawer `right-side-offcanvas.html` è incluso anche da landing, premium e
PosteID. La sua presenza nel DOM non implica che debba esserci un trigger
visibile nell'header: **presenza del pannello** e **visibilità dell'azione**
sono due stati separati. Non va quindi aggiunta una BOOLEAN
`has-assistenza-drawer` finché non emerge un consumer che davvero non monta
il pannello.

## Responsive

Le BOOLEAN di componente sono master switch per istanza; le BOOLEAN della
collection `Responsive` governano i modi `xs/sm/md/lg`. Esiste già, fra le
altre, `component/header/main/show-left-group = false` a xs e `true` da sm.

Quando due rami responsive sono mutuamente esclusivi, Figma non può legare una
negazione a una property. Le forme corrette sono:

- una variabile responsive sul portatore, se il cambio dipende solo dal modo;
- due BOOLEAN di figlio pilotate esplicitamente, se entrambi i rami devono
  restare autorabili.

Non serve introdurre nuovi assi per landing/iniziative: le casistiche sono
composizioni dei controlli già presenti. In particolare `show-assistance`
resta separata da notifiche e profilo, che hanno semantica e asset propri.

## Prove nel kit

- `pages/posteit-area/landing/landing.shtml`: fedbar nascosta, navbar landing,
  drawer assistenza incluso;
- `pages/posteit-area/iniziative/premium/premium.shtml`: stessa forma;
- `pages/posteit-area/iniziative/posteid/posteid.shtml`: navbar minima con
  wrapper laterali vuoti e tre drawer inclusi a fondo pagina;
- `includes-da/header/navbar-content-landing.html`: solo menu, logo e ricerca;
- `includes-da/navigation/right-side-offcanvas.html`: pannello assistenza
  montato chiuso.

