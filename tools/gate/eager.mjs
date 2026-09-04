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
// COSTO REALE, misurato il 12/08: il logo «Crescere sostenibili» del footer e'
// `loading="lazy"`. Su una pagina corta (`form-02`, 1161) rientra nella soglia
// di Chromium e carica; su una lunga (`form-01`, 2598) no, e rende **0x0**.
// Stesso include, due altezze di footer: **265 contro 240**. Cioe' le altezze
// del kit erano corte di 25px su tutte le pagine alte, e gli scatti avevano un
// buco al posto del logo. E' la stessa classe di difetto gia' pagata a giugno
// («il footer di ogni pagina misurato 25px corto per giorni»), tornata sotto un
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

// SERVE LE IMMAGINI SEGNAPOSTO DI HOST ESTERNI.
//
// PERCHE' ESISTE (21/08). `bacheca-messaggio.shtml:115` ha
// `<img src="//fakeimg.pl/1090x300" class="img-responsive mb-5">`: un
// segnaposto servito da un host ESTERNO, unica occorrenza in tutto il kit. In
// questo container la rete non c'e', l'immagine resta a `naturalWidth === 0` e
// `img-responsive` la fa collassare all'altezza della riga di alt — **16
// invece di 300**. La sonda restituisce comunque un numero dal DOM, cioe'
// nella forma di prova di cui il progetto si fida di piu': le altezze del kit
// per quella pagina erano corte di **82 · 168 · 229 · 284** e nessuno lo
// diceva, perche' `attendiImmagini()` scrive l'avviso su stderr e chi misura
// lo redirige.
//
// Il segnaposto DICHIARA la sua misura nell'URL (`/1090x300`), quindi si puo'
// generare in locale: un PNG di quelle dimensioni. Cosi' la misura torna
// riproducibile e non dipende dalla rete — che e' il requisito, non un
// dettaglio: uno strumento che non si rialza da un container pulito non e'
// rieseguibile.
//
// ⚠ IL PROTOCOLLO-LEZIONE, pagato scrivendo questa funzione. Il primo collaudo
// diceva `serviti: []` e sembrava che la rotta non scattasse. Scattava: il
// collaudo caricava il markup con `setContent`, cioe' su `about:blank`, dove un
// URL **protocol-relative** (`//host/...`) si risolve contro `about:` e non
// produce nessuna richiesta http da intercettare. Servita la stessa pagina da
// `http://localhost`, la rotta risponde e l'immagine misura 1090×300. *Un
// collaudo che non riproduce il trasporto del caso reale non collauda niente.*
//
// ⚠ Il PNG e' un rettangolo grigio: serve all'IMPAGINAZIONE, non al confronto
// visivo. Nel diff a blocchi quell'area va letta come segnaposto, come le altre.
export async function serviSegnaposto(bersaglio) {
  const serviti = [];
  // `bersaglio` puo' essere una Page o un BrowserContext: `route` ha la stessa
  // firma sui due, e le sonde di questo repo creano le pagine in tutt'e due i modi.
  await bersaglio.route(/fakeimg\.pl/, async (route) => {
    const m = /\/(\d+)x(\d+)/.exec(route.request().url());
    const [w, h] = m ? [Number(m[1]), Number(m[2])] : [1, 1];
    serviti.push(`${w}x${h}`);
    route.fulfill({ status: 200, contentType: 'image/png', body: pngGrigio(w, h) });
  });
  return serviti;
}

// L'UNICO PUNTO D'INGRESSO CHE LE SONDE DEVONO CHIAMARE.
//
// Le due preparazioni — togliere `loading="lazy"` e servire i segnaposto
// esterni — sono due meta' dello stesso requisito («ogni <img> deve avere una
// dimensione naturale prima di misurare») e tenerle separate significa che una
// sonda nuova puo' installarne una e dimenticare l'altra **senza fallire**. E'
// la stessa forma di difetto che questo file documenta due volte. Una funzione
// sola non lo rende impossibile, ma lo rende visibile in una riga.
export async function preparaPagina(pg) {
  await pg.addInitScript(INIT_EAGER);
  return await serviSegnaposto(pg);
}

// PNG minimo senza dipendenze: una sola riga di filtro per scanline, zlib
// "stored" (nessuna compressione), CRC32 calcolato a mano.
function pngGrigio(w, h, tinta = 0xdd) {
  const crcTab = (() => { const t = new Int32Array(256);
    for (let n = 0; n < 256; n++) { let c = n;
      for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1; t[n] = c; }
    return t; })();
  const crc = (b) => { let c = -1; for (const x of b) c = crcTab[(c ^ x) & 0xff] ^ (c >>> 8); return (c ^ -1) >>> 0; };
  const be = (n) => Buffer.from([n >>> 24 & 255, n >>> 16 & 255, n >>> 8 & 255, n & 255]);
  const chunk = (tipo, dati) => {
    const t = Buffer.from(tipo, 'ascii');
    return Buffer.concat([be(dati.length), t, dati, be(crc(Buffer.concat([t, dati])))]);
  };
  const ihdr = Buffer.concat([be(w), be(h), Buffer.from([8, 2, 0, 0, 0])]); // 8 bit, RGB
  const riga = Buffer.concat([Buffer.from([0]), Buffer.alloc(w * 3, tinta)]);
  const grezzo = Buffer.concat(Array.from({ length: h }, () => riga));
  // zlib stream con blocchi "stored" (BTYPE=00): niente dipendenze, niente compressione
  const blocchi = [];
  for (let i = 0; i < grezzo.length; i += 65535) {
    const p = grezzo.subarray(i, i + 65535), ultimo = i + 65535 >= grezzo.length;
    blocchi.push(Buffer.from([ultimo ? 1 : 0, p.length & 255, p.length >>> 8, ~p.length & 255, (~p.length >>> 8) & 255]), p);
  }
  let a = 1, b = 0;
  for (const x of grezzo) { a = (a + x) % 65521; b = (b + a) % 65521; }
  const zlib = Buffer.concat([Buffer.from([0x78, 0x01]), ...blocchi, be((b << 16) | a)]);
  return Buffer.concat([Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]),
                        chunk('IHDR', ihdr), chunk('IDAT', zlib), chunk('IEND', Buffer.alloc(0))]);
}
