// FORZA IL CARICAMENTO DELLE IMMAGINI PIGRE — da installare con `addInitScript`
// PRIMA del parse, su ogni pagina che si misura o si scatta.
//
// PERCHE' NON BASTA IL TRUCCO PRECEDENTE. Fino al 12/08 le sonde facevano
//
//     Object.defineProperty(HTMLImageElement.prototype, 'loading',
//                           { get: () => 'eager', set() {} })
//
// e sembrava funzionare. Non funziona: la decisione di rimandare il caricamento
// la prende il browser leggendo l'ATTRIBUTO `loading` del markup, non la
// proprieta' JS. Ridefinire la proprieta' fa solo mentire chi la interroga —
// compresa la sonda che «verifica» che sia eager.
//
// COSTO REALE, misurato il 12/08: il logo «Crescere sostenibili» del piede e'
// `loading="lazy"`. Su una pagina corta (`form-02`, 1161) rientra nella soglia
// di Chromium e carica; su una lunga (`form-01`, 2598) no, e rende **0x0**.
// Stesso include, due altezze di piede: **265 contro 240**. Cioe' le altezze
// del kit erano corte di 25px su tutte le pagine alte, e gli scatti avevano un
// buco al posto del logo. E' la stessa classe di difetto gia' pagata a giugno
// («il piede di ogni pagina misurato 25px corto per giorni»), tornata sotto un
// altro nome: allora si scorreva la pagina, adesso si credeva di non doverlo
// piu' fare.
//
// COME SI FA DAVVERO: si toglie l'attributo, e lo si toglie anche alle immagini
// che arrivano dopo (un MutationObserver installato a document_start), perche'
// il markup viene analizzato mentre l'osservatore e' gia' in ascolto.
//
// LA VERIFICA E' PARTE DEL PROTOCOLLO: `attendiImmagini()` si rifiuta se resta
// un'immagine con `naturalWidth === 0`, e restituisce l'elenco. Un protocollo
// che non puo' fallire non e' un protocollo.
export const INIT_EAGER = () => {
  const spoglia = (n) => {
    if (!n) return;
    if (n.tagName === 'IMG' || n.tagName === 'IFRAME') n.removeAttribute('loading');
    if (n.querySelectorAll) for (const i of n.querySelectorAll('img[loading],iframe[loading]')) i.removeAttribute('loading');
  };
  new MutationObserver((muts) => {
    for (const m of muts) for (const n of m.addedNodes) spoglia(n);
  }).observe(document, { childList: true, subtree: true });
  document.addEventListener('DOMContentLoaded', () => spoglia(document.documentElement));
};

// Da eseguire DOPO il `goto`: aspetta che ogni <img> abbia una dimensione
// naturale, e riporta quelle che non ce l'hanno. Ritorna l'elenco dei `src`
// rimasti a zero — vuoto se e' andato tutto bene.
export async function attendiImmagini(pg, msMax = 8000) {
  return await pg.evaluate(async (msMax) => {
    const t0 = Date.now();
    const manca = () => [...document.images].filter(i => i.getAttribute('src') && !i.complete);
    while (manca().length && Date.now() - t0 < msMax) await new Promise(r => setTimeout(r, 100));
    return [...document.images]
      .filter(i => i.getAttribute('src') && i.naturalWidth === 0)
      .map(i => i.getAttribute('src'));
  }, msMax);
}
