// url=https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/UI-Library---Poste.it?node-id=13835-5270
// source=kit_posteit_current/includes-da/object/content-hero-00.html
// component=.atom/animation-objgroup
import figma from 'figma'

const instance = figma.selectedInstance

// Le bolle che salgono dietro l'hero delle pagine prodotto
// (`.animation-objgroup`, core.css 965-1250).
//
// ⚠ NEL MARKUP NON C'È NIENTE DA VEDERE: sono **dieci `<span>` vuoti**. Tutta
// la forma è CSS — dimensione, colore, raggio, posizione — e tutto il moto sono
// tre animazioni sovrapposte (`animate-move-0N`, `animate-opacity`,
// `animate-radius`). Il template quindi emette dieci span e basta: qualunque
// cosa in più sarebbe markup che il kit non ha.
// Il modificatore nel kit e' INFISSO, non suffisso: `animation-01-objgroup` e
// `animation-02-objgroup` (content-hero-00.html righe 85, 185, 336), non
// `animation-objgroup-01`. E' il tipo di dettaglio che si sbaglia scrivendo la
// classe «per analogia» invece di leggerla.
const gruppo = instance.getEnum('gruppo', {
  '01': 'animation-01-objgroup',
  '02': 'animation-02-objgroup',
})

// DIVERGENZE FIGMA/CODICE, e qui sono soprattutto avvertenze su cosa il
// disegno RAPPRESENTA.
// 1) ⚠ IL DISEGNO È UN FOTOGRAMMA DICHIARATO, non una misura: **t = 12,5 s** di
//    orologio dal caricamento. Le sei animazioni hanno durate diverse (25, 12,
//    20, 18, 12, 15 s) e non esiste un mezzo ciclo comune, quindi non c'è un
//    istante «naturale» da fotografare: bisogna sceglierne uno e portarci ogni
//    animazione sulla PROPRIA linea temporale. A riposo gli span stanno a
//    `bottom: -150px`, cioè fuori banda, e il kit fermo non ne disegna nessuna.
//    Confrontare questo componente con uno screenshot del kit non ha senso se
//    lo screenshot non è stato preso allo stesso `currentTime`.
// 2) IL CSS NE STILA SEI, IL MARKUP NE HA DIECI. I quattro in più cadono sulla
//    regola base e nel gruppo 01 finiscono **sovrapposti nello stesso punto**.
//    È il kit, non un errore di modellazione — ed è il tipo di cosa che chi
//    ricostruisce «pulisce» senza accorgersi di cambiare la resa.
// 3) NON SONO TUTTE BOLLE. Nel gruppo 01 lo span 4 è un **triangolo** fatto coi
//    border (`width:0; height:0` più due border trasparenti), e gli span 3, 5 e
//    6 sono **anelli** (border 4px), non dischi. Il nome del componente dice
//    «objgroup» e non «bolle» per questo.
// 4) LA GEOMETRIA È IN PERCENTUALE, e in Figma è costruita con dei «binari»
//    larghi 0,01 in SCALE che portano la percentuale, e la forma dentro con
//    l'offset costante in MIN/MAX. Serve perché `relative-transform` non è
//    sovrascrivibile su un'istanza. Chi tocca quei binari cambia la posizione a
//    tutte le larghezze insieme.
// 5) `aria-hidden="true"` È GIUSTO E VA TENUTO: dieci span vuoti che si
//    muovono non hanno niente da annunciare, e senza l'attributo uno screen
//    reader ci inciampa dentro. Nel kit c'è su tutte e tre le occorrenze.
// 6) IL CONTENITORE È LA COLONNA DELL'IMMAGINE (`.col-sm-5.abstract-wrap` col
//    suo gutter), non la sezione: `left` è una percentuale **di quella**. Fuori
//    di lì le percentuali cadono su un'altra base e la composizione si sposta.
export default {
  example: figma.code`<div class="animation-objgroup ${gruppo}" aria-hidden="true"><span></span><span></span><span></span><span></span><span></span><span></span><span></span><span></span><span></span><span></span></div>`,
  id: 'atom-animation-objgroup',
  metadata: {
    nestable: true,
    props: { gruppo },
  },
}
