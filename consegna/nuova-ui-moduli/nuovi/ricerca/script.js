/* ==========================================================================
   Ricerca e indirizzo — tre controlli per il modulo boxed (02/10). IN PROVA.
   Si carica DOPO form-boxed.js: ne riusa l'autocomplete (input[data-autocomplete]: elenco, frecce, Invio, Esc,
   riga «Cerco…», numero di risultati annunciato), la × [data-cancella] e la validazione all'invio (required,
   pattern, data-errore-*). Qui c'è solo ciò che quei pezzi non fanno.

     [data-ricerca-pagina]   barra di ricerca della pagina: «Cerca», Invio e la scelta di un suggerimento avviano la
                             ricerca; dentro un <form role="search"> il modulo si invia, altrimenti l'esito si scrive
                             sotto la barra (pagina di prova)
     fieldset[data-indirizzo] indirizzo: ricerca + campi (GOV.UK «Addresses»). La scelta compila Via e civico, CAP,
                             Comune, Provincia; «Inseriscilo a mano» apre i campi vuoti
     [data-filtri]           filtri a chip: conteggio dei risultati, filtri applicati rimovibili, «Azzera filtri»

   Nessuna variabile globale, nessuna dipendenza; ogni blocco si inizializza una volta sola (data-ricerca-pronto).
   ========================================================================== */
(function () {
  'use strict';

  function $$(sel, ctx) { return Array.prototype.slice.call((ctx || document).querySelectorAll(sel)); }
  function normalizza(s) { return String(s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').trim(); }
  function leggiJson(id) {
    var el = id && document.getElementById(id);
    if (!el) return [];
    try { return JSON.parse(el.textContent); } catch (e) { return []; }
  }
  function una(el) {   // idempotente: un blocco già acceso non si riaccende
    if (el.hasAttribute('data-ricerca-pronto')) return false;
    el.setAttribute('data-ricerca-pronto', ''); return true;
  }
  // l'annuncio passa da vuoto a pieno, così due annunci uguali di fila si sentono tutti e due
  function annuncia(regione, testo) {
    if (!regione) return;
    regione.textContent = '';
    setTimeout(function () { regione.textContent = testo; }, 60);
  }

  /* L'autocomplete di form-boxed.js, quando si sceglie una voce, scrive il TITOLO nel campo e invia un evento
     «change» sintetico (isTrusted = false). Il titolo da solo non basta a riconoscere la voce (lo stesso «Via
     Garibaldi 12» sta a Rieti e a Fara in Sabina), quindi si ricorda titolo + dettaglio dell'opzione scelta, col
     clic o con Invio sull'opzione attiva. In cattura: prima che l'autocomplete chiuda e svuoti l'elenco. */
  var ultimaScelta = null;
  function ricordaOpzione(o) {
    if (!o) return;
    var t = o.querySelector('.tendina-titolo'), d = o.querySelector('.tendina-dettaglio');
    ultimaScelta = { testo: (t || o).textContent.trim(), dettaglio: d ? d.textContent.trim() : '' };
  }
  document.addEventListener('click', function (e) {
    var o = e.target.closest && e.target.closest('.autocomplete-elenco [role=option]'); if (o) ricordaOpzione(o);
  }, true);
  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Enter' || !e.target.matches || !e.target.matches('input[data-autocomplete]')) return;
    var a = e.target.getAttribute('aria-activedescendant');
    ricordaOpzione(a && document.getElementById(a));
  }, true);
  function sceltaDaElenco(e) { return e.isTrusted === false; }

  /* ------------------------------------------------------------------------
     1. Barra di ricerca della pagina
     ------------------------------------------------------------------------ */
  function iniziaRicercaPagina(r) {
    if (!una(r)) return;
    var c = r.querySelector('input[type=search], input.form-control');
    var avvia = r.querySelector('[data-ricerca-avvia]');
    var esito = r.querySelector('.ricerca-esito');
    var indice = leggiJson(r.getAttribute('data-ricerca-pagina'));
    var form = r.tagName === 'FORM' ? r : null;   // nella pagina vera: <form role="search" action="…">

    function cerca() {
      var q = c.value.trim();
      if (form) { if (q) form.requestSubmit ? form.requestSubmit() : form.submit(); else c.focus(); return; }
      if (!esito) return;
      if (!q) { esito.textContent = 'Scrivi che cosa cerchi'; c.focus(); return; }
      // pagina di prova: si conta sull'indice dei suggerimenti, che fa da elenco dei contenuti
      var n = normalizza(q), parole = n.split(/\s+/);
      var trovati = indice.filter(function (v) {
        var t = normalizza(v.testo + ' ' + (v.dettaglio || ''));
        return parole.every(function (p) { return t.indexOf(p) >= 0; });
      }).length;
      annuncia(esito, trovati
        ? (trovati === 1 ? '1 risultato' : trovati + ' risultati') + ' per «' + q + '»'
        : 'Nessun risultato per «' + q + '». Controlla come l’hai scritto o prova con altre parole');
    }
    if (avvia) avvia.addEventListener('click', cerca);
    // Invio: se l'autocomplete l'ha già usato (opzione attiva) non si fa niente qui; altrimenti si cerca il testo
    // scritto. Dentro il modulo Invio non deve inviare il modulo intero.
    c.addEventListener('keydown', function (e) {
      if (e.key !== 'Enter' || e.defaultPrevented) return;
      e.preventDefault();
      // l'elenco dei suggerimenti aperto coprirebbe l'esito: lo chiude l'Esc dell'autocomplete
      if (c.getAttribute('aria-expanded') === 'true') c.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
      cerca();
    });
    // la scelta di un suggerimento avvia subito la ricerca: il suggerimento è già una domanda completa
    c.addEventListener('change', function (e) { if (sceltaDaElenco(e)) cerca(); });
    // svuotato il campo, l'esito di prima non vale più
    c.addEventListener('input', function () { if (!c.value && esito) esito.textContent = ''; });
    var canc = r.querySelector('[data-cancella]');
    if (canc) canc.addEventListener('click', function () { if (esito) esito.textContent = ''; });
  }

  /* ------------------------------------------------------------------------
     2. Indirizzo: ricerca + campi
     ------------------------------------------------------------------------ */
  var PROVINCE = {
    AG: 'Agrigento', AL: 'Alessandria', AN: 'Ancona', AO: 'Aosta', AP: 'Ascoli Piceno', AQ: 'L’Aquila', AR: 'Arezzo', AT: 'Asti',
    AV: 'Avellino', BA: 'Bari', BG: 'Bergamo', BI: 'Biella', BL: 'Belluno', BN: 'Benevento', BO: 'Bologna', BR: 'Brindisi',
    BS: 'Brescia', BT: 'Barletta-Andria-Trani', BZ: 'Bolzano', CA: 'Cagliari', CB: 'Campobasso', CE: 'Caserta', CH: 'Chieti',
    CL: 'Caltanissetta', CN: 'Cuneo', CO: 'Como', CR: 'Cremona', CS: 'Cosenza', CT: 'Catania', CZ: 'Catanzaro', EN: 'Enna',
    FC: 'Forlì-Cesena', FE: 'Ferrara', FG: 'Foggia', FI: 'Firenze', FM: 'Fermo', FR: 'Frosinone', GE: 'Genova', GO: 'Gorizia',
    GR: 'Grosseto', IM: 'Imperia', IS: 'Isernia', KR: 'Crotone', LC: 'Lecco', LE: 'Lecce', LI: 'Livorno', LO: 'Lodi', LT: 'Latina',
    LU: 'Lucca', MB: 'Monza e Brianza', MC: 'Macerata', ME: 'Messina', MI: 'Milano', MN: 'Mantova', MO: 'Modena', MS: 'Massa-Carrara',
    MT: 'Matera', NA: 'Napoli', NO: 'Novara', NU: 'Nuoro', OR: 'Oristano', PA: 'Palermo', PC: 'Piacenza', PD: 'Padova',
    PE: 'Pescara', PG: 'Perugia', PI: 'Pisa', PN: 'Pordenone', PO: 'Prato', PR: 'Parma', PT: 'Pistoia', PU: 'Pesaro e Urbino',
    PV: 'Pavia', PZ: 'Potenza', RA: 'Ravenna', RC: 'Reggio Calabria', RE: 'Reggio Emilia', RG: 'Ragusa', RI: 'Rieti', RM: 'Roma',
    RN: 'Rimini', RO: 'Rovigo', SA: 'Salerno', SI: 'Siena', SO: 'Sondrio', SP: 'La Spezia', SR: 'Siracusa', SS: 'Sassari',
    SU: 'Sud Sardegna', SV: 'Savona', TA: 'Taranto', TE: 'Teramo', TN: 'Trento', TO: 'Torino', TP: 'Trapani', TR: 'Terni',
    TS: 'Trieste', TV: 'Treviso', UD: 'Udine', VA: 'Varese', VB: 'Verbano-Cusio-Ossola', VC: 'Vercelli', VE: 'Venezia',
    VI: 'Vicenza', VR: 'Verona', VT: 'Viterbo', VV: 'Vibo Valentia'
  };
  var SIGLE = Object.keys(PROVINCE);
  // il browser può compilare la provincia col nome intero («Rieti», «RIETI» dopo data-maiuscolo): si porta alla sigla
  function siglaProvincia(v) {
    var n = normalizza(v).replace(/[’']/g, '');
    if (!n) return '';
    if (n.length === 2 && PROVINCE[n.toUpperCase()]) return n.toUpperCase();
    for (var i = 0; i < SIGLE.length; i++) if (normalizza(PROVINCE[SIGLE[i]]).replace(/[’']/g, '') === n) return SIGLE[i];
    return String(v).trim();
  }

  // Toglie lo stato d'errore che la validazione di form-boxed.js ha messo su un campo (stesso markup del kit).
  function pulisciErrore(campo) {
    var g = campo.closest('.form-group'); if (!g || !g.classList.contains('has-error')) return;
    g.classList.remove('has-error');
    campo.removeAttribute('aria-invalid');
    $$('.help-block:not(.help-block-success)', g).forEach(function (m) {
      var d = (campo.getAttribute('aria-describedby') || '').split(/\s+/).filter(function (x) { return x && x !== m.id; });
      if (d.length) campo.setAttribute('aria-describedby', d.join(' ')); else campo.removeAttribute('aria-describedby');
      m.remove();
    });
    $$('label .icon', g).forEach(function (ic) { if (ic.querySelector('img[src*="error"]')) ic.remove(); });
    // e la voce nel riepilogo degli errori, se c'è
    var form = campo.form, a = form && campo.id && form.querySelector('[data-riepilogo-errori] a[href="#' + campo.id + '"]');
    if (a) a.closest('li').remove();
  }

  function iniziaIndirizzo(fs) {
    if (!una(fs)) return;
    var voci = leggiJson(fs.getAttribute('data-indirizzo'));
    var gruppoCerca = fs.querySelector('.indirizzo-cerca');
    var cerca = gruppoCerca && gruppoCerca.querySelector('input.form-control');
    var aMano = fs.querySelector('.indirizzo-a-mano');
    var blocco = fs.querySelector('.indirizzo-campi');
    var campi = {};
    $$('[data-indirizzo-campo]', fs).forEach(function (c) { campi[c.getAttribute('data-indirizzo-campo')] = c; });
    var tutti = Object.keys(campi).map(function (k) { return campi[k]; });
    var stato = document.createElement('span'); stato.className = 'sr-only'; stato.setAttribute('role', 'status');
    fs.appendChild(stato);

    // regole che il markup non porta (l'elenco delle sigle sarebbe lungo da scrivere in ogni pagina)
    if (campi.provincia) {
      campi.provincia.setAttribute('pattern', SIGLE.join('|'));
      campi.provincia.addEventListener('change', function () { campi.provincia.value = siglaProvincia(campi.provincia.value); });
    }
    if (campi.cap) campi.cap.addEventListener('change', function () { campi.cap.value = campi.cap.value.replace(/\s/g, ''); });

    if (!gruppoCerca || !cerca || !blocco) return;   // solo campi (es. la risposta del server con un errore)

    function apriCampi() {
      blocco.hidden = false;
      tutti.forEach(function (c) { c.disabled = false; });
      cerca.required = false;
      pulisciErrore(cerca);
      if (aMano) { aMano.setAttribute('aria-expanded', 'true'); aMano.hidden = true; }
    }
    function chiudiCampi() {
      blocco.hidden = true;
      tutti.forEach(function (c) { c.disabled = true; });   // nascosti: non si inviano e la validazione li salta
      cerca.required = true;                                 // finché non c'è un indirizzo, serve la ricerca
      if (aMano) { aMano.setAttribute('aria-expanded', 'false'); aMano.hidden = false; }
    }
    function compila(v) {
      ['via', 'cap', 'comune', 'provincia'].forEach(function (k) {
        if (!campi[k]) return;
        campi[k].value = v[k] || '';
        pulisciErrore(campi[k]);
        campi[k].dispatchEvent(new Event('input', { bubbles: true }));   // l'etichetta del kit sale col valore
      });
    }

    gruppoCerca.hidden = false;
    var pieni = tutti.some(function (c) { return c.value.trim(); }) || fs.querySelector('.indirizzo-campi .has-error');
    if (pieni) apriCampi(); else chiudiCampi();

    cerca.addEventListener('change', function (e) {
      if (!sceltaDaElenco(e)) return;
      var s = ultimaScelta, v = null;
      voci.forEach(function (x) { if (!v && s && x.testo === s.testo && (!s.dettaglio || x.dettaglio === s.dettaglio)) v = x; });
      if (!v) voci.forEach(function (x) { if (!v && x.testo === cerca.value) v = x; });
      if (!v) return;
      apriCampi(); compila(v);
      // il focus resta nella ricerca (si può cambiare idea); il lettore di schermo sente dove sono andati i dati
      annuncia(stato, 'Indirizzo inserito nei campi qui sotto: ' + v.via + ', ' + v.cap + ' ' + v.comune + ' ' + v.provincia + '. Controllalo prima di continuare');
    });
    // Invio senza un'opzione attiva: dentro il modulo non deve inviare tutto, e non c'è niente da scegliere
    cerca.addEventListener('keydown', function (e) {
      if (e.key !== 'Enter' || e.defaultPrevented) return;
      e.preventDefault();
      if (cerca.value.trim()) annuncia(stato, 'Scegli un indirizzo dall’elenco con le frecce, oppure inseriscilo a mano');
    });
    if (aMano) aMano.addEventListener('click', function () {
      apriCampi(); compila({});
      (campi.via || tutti[0]).focus();
    });
  }

  /* ------------------------------------------------------------------------
     3. Filtri a chip
     ------------------------------------------------------------------------ */
  var GIORNO = 86400000;
  function daIso(s) { var p = s.split('-'); return new Date(+p[0], +p[1] - 1, +p[2]); }
  function euro(n) {
    var s = Math.abs(n).toFixed(2).split('.'), i = s[0].replace(/\B(?=(\d{3})+(?!\d))/g, '.');
    return (n < 0 ? '−' : '+') + i + ',' + s[1] + ' €';
  }
  function dataBreve(s) { var p = s.split('-'); return p[2] + '/' + p[1] + '/' + p[0]; }
  var SPRITE = (function () {
    var u = document.querySelector('use[href*="sprite.svg"]');
    return u ? u.getAttribute('href').replace(/#.*$/, '') : '/assets-da/core/img/iconset/sprite.svg';
  })();

  function iniziaFiltri(sez) {
    if (!una(sez)) return;
    var dati = leggiJson(sez.getAttribute('data-filtri'));
    var oggi = sez.getAttribute('data-filtri-oggi') ? daIso(sez.getAttribute('data-filtri-oggi')) : new Date();
    var tipi = $$('input[type=checkbox]', sez), periodi = $$('input[type=radio]', sez);
    var partenza = periodi.filter(function (r) { return r.hasAttribute('data-filtro-partenza'); })[0] || periodi[0];
    var applicati = sez.querySelector('.filtri-applicati'), elenco = sez.querySelector('.filtri-applicati-elenco');
    var quanti = sez.querySelector('[data-filtri-quanti]'), azzera = sez.querySelector('.filtri-azzera');
    var conteggio = sez.querySelector('[data-filtri-conteggio]'), annuncio = sez.querySelector('[data-filtri-annuncio]');
    var risultati = sez.querySelector('.filtri-risultati');
    var timer;
    function etichettaDi(i) { var l = i.closest('label'); return l ? l.querySelector('.lever').textContent.trim() : i.value; }

    function filtrati() {
      var scelti = tipi.filter(function (t) { return t.checked; }).map(function (t) { return t.value; });
      var p = periodi.filter(function (r) { return r.checked; })[0], giorni = p ? +p.value : 0;
      var dal = giorni ? new Date(oggi.getTime() - giorni * GIORNO) : null;
      return dati.filter(function (m) {
        return (!scelti.length || scelti.indexOf(m.tipo) >= 0) && (!dal || daIso(m.data) >= dal);
      });
    }
    function testoConteggio(n) { return n ? (n === 1 ? '1 movimento' : n + ' movimenti') : 'Nessun movimento con questi filtri'; }
    function attivi() {
      var a = tipi.filter(function (t) { return t.checked; });
      periodi.forEach(function (r) { if (r.checked && r !== partenza) a.push(r); });
      return a;
    }
    function disegna() {
      var lista = filtrati();
      // risultati
      risultati.innerHTML = '';
      lista.forEach(function (m) {
        var li = document.createElement('li');
        li.innerHTML = '<span class="filtri-risultato-data"></span><span class="filtri-risultato-testo"></span><span class="filtri-risultato-importo"></span>';
        li.children[0].textContent = dataBreve(m.data);
        li.children[1].textContent = m.testo;
        li.children[2].textContent = euro(m.importo);
        if (m.importo > 0) li.children[2].classList.add('is-entrata');
        risultati.appendChild(li);
      });
      conteggio.textContent = testoConteggio(lista.length);
      // filtri applicati: una chip per filtro, la × lo toglie
      var a = attivi();
      elenco.innerHTML = '';
      a.forEach(function (i) {
        var li = document.createElement('li'), b = document.createElement('button');
        b.type = 'button'; b.className = 'filtro-applicato'; b.setAttribute('data-per', i.id);
        b.setAttribute('aria-label', 'Togli il filtro ' + etichettaDi(i));   // il nome contiene il testo visibile (WCAG 2.5.3)
        b.innerHTML = '<span class="filtro-applicato-testo"></span><svg class="filtro-applicato-x" aria-hidden="true" focusable="false"><use href="' + SPRITE + '#009a-close-m"></use></svg>';
        b.firstChild.textContent = etichettaDi(i);
        li.appendChild(b); elenco.appendChild(li);
      });
      quanti.textContent = a.length;
      applicati.hidden = !a.length;
      return lista.length;
    }
    function annunciaDopo(prima) {
      clearTimeout(timer);
      timer = setTimeout(function () { annuncia(annuncio, (prima ? prima + '. ' : '') + testoConteggio(filtrati().length)); }, prima ? 0 : 500);
    }

    sez.addEventListener('change', function (e) {
      if (!e.target.matches('input[type=checkbox], input[type=radio]')) return;
      disegna(); annunciaDopo('');
    });
    elenco.addEventListener('click', function (e) {
      var b = e.target.closest('.filtro-applicato'); if (!b) return;
      var i = document.getElementById(b.getAttribute('data-per')); if (!i) return;
      var chips = $$('.filtro-applicato', elenco), pos = chips.indexOf(b), nome = etichettaDi(i);
      if (i.type === 'radio') partenza.checked = true; else i.checked = false;
      disegna();
      // il focus va sulla chip che ha preso il posto di quella tolta, o sulla precedente; se non ne restano, sul primo filtro
      var resto = $$('.filtro-applicato', elenco);
      (resto[Math.min(pos, resto.length - 1)] || tipi[0]).focus();
      annunciaDopo('Filtro ' + nome + ' tolto');
    });
    azzera.addEventListener('click', function () {
      tipi.forEach(function (t) { t.checked = false; });
      if (partenza) partenza.checked = true;
      disegna();
      tipi[0].focus();   // «Azzera filtri» sparisce: il focus va all'inizio dei filtri
      annunciaDopo('Filtri azzerati');
    });
    disegna();
  }

  function avvia() {
    $$('[data-ricerca-pagina]').forEach(iniziaRicercaPagina);
    $$('fieldset[data-indirizzo]').forEach(iniziaIndirizzo);
    $$('[data-filtri]').forEach(iniziaFiltri);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', avvia); else avvia();
})();
