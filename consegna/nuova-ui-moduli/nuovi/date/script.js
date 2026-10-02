/* ==========================================================================
   Date: periodo e scadenza — controlli nuovi per il modulo (02/10). IN PROVA.
   Si carica DOPO form-boxed.js (ne riusa le barre automatiche di [data-data-testo],
   il riepilogo degli errori e le classi del calendario).

   1. Intervallo di date con UN calendario, due tocchi
      <fieldset class="form-fieldset-boxed" data-intervallo="oggi-12m/oggi">
        … input[data-intervallo-inizio] … input[data-intervallo-fine] …
      Limiti: AAAA-MM-GG oppure «oggi», «oggi-12m», «oggi+30g».
      Facoltativi: data-esclusi-giorni="0,6", data-escluse="AAAA-MM-GG,…",
      data-errore-min, data-errore-max (sul fieldset), data-errore-richiesto
      (sui campi, con aria-required="true").
      Il calendario segue il W3C APG «Date Picker Dialog», come quello del modulo:
      frecce (giorno, settimana), Home/Fine (inizio/fine settimana), PagSu/PagGiù
      (mese), Maiusc+PagSu/PagGiù (anno), Invio o Spazio sceglie, Esc annulla e
      riporta il focus al campo. Il primo tocco fissa l'inizio, il secondo la fine;
      se il secondo viene prima del primo diventa il nuovo inizio.

   2. Mese e anno (scadenza della carta)
      <fieldset class="form-fieldset-boxed" data-scadenza>
        … input[data-scadenza-mese] … input[data-scadenza-anno] …
      Errori: mese che non esiste, anno scritto male, parte mancante, carta scaduta.

   Validazione: all'uscita dal campo che si è cambiato e all'invio; l'errore sparisce
   mentre si corregge. Gli errori entrano nel riepilogo in cima al modulo.
   ========================================================================== */
(function () {
  'use strict';

  var MESI = ['gennaio', 'febbraio', 'marzo', 'aprile', 'maggio', 'giugno', 'luglio', 'agosto', 'settembre', 'ottobre', 'novembre', 'dicembre'];
  var GIORNI = ['lunedì', 'martedì', 'mercoledì', 'giovedì', 'venerdì', 'sabato', 'domenica'];
  var BASE = '/assets-da/';
  var uid = 0;
  var registro = [];          // stato di ogni fieldset gestito
  var lastMouse = false;      // l'ultima interazione è stata col puntatore?

  function $$(sel, ctx) { return Array.prototype.slice.call((ctx || document).querySelectorAll(sel)); }
  function nuovoId(p) { uid += 1; return 'date-' + p + '-' + uid; }
  function oggi() { var d = new Date(); d.setHours(0, 0, 0, 0); return d; }
  function giorniMese(a, m) { return new Date(a, m + 1, 0).getDate(); }
  function iso(d) { return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2); }
  function daIso(s) { var p = s.split('-'); return new Date(+p[0], +p[1] - 1, +p[2]); }
  function scrivi(d) { return ('0' + d.getDate()).slice(-2) + '/' + ('0' + (d.getMonth() + 1)).slice(-2) + '/' + d.getFullYear(); }
  function leggi(v) {   // gg/mm/aaaa → Date; null se la data non esiste (31/02, anno 0001…)
    var m = /^(\d{2})\/(\d{2})\/(\d{4})$/.exec((v || '').trim()); if (!m) return null;
    var g = +m[1], me = +m[2], a = +m[3], d = new Date(a, me - 1, g);
    return a >= 1900 && d.getFullYear() === a && d.getMonth() === me - 1 && d.getDate() === g ? d : null;
  }
  function lunga(d) { return GIORNI[(d.getDay() + 6) % 7] + ' ' + d.getDate() + ' ' + MESI[d.getMonth()] + ' ' + d.getFullYear(); }
  function media(d) { return d.getDate() + ' ' + MESI[d.getMonth()] + ' ' + d.getFullYear(); }
  function breve(d) { return d.getDate() + ' ' + MESI[d.getMonth()]; }
  function spostaMesi(d, n) {
    var r = new Date(d), g = r.getDate(); r.setDate(1); r.setMonth(r.getMonth() + n);
    r.setDate(Math.min(g, giorniMese(r.getFullYear(), r.getMonth()))); return r;
  }
  function limite(s) {
    s = (s || '').trim(); if (!s) return null;
    var m = /^oggi(?:([+-])(\d+)([gm]))?$/.exec(s);
    if (m) {
      var d = oggi(); if (!m[1]) return d;
      var n = +m[2] * (m[1] === '-' ? -1 : 1);
      if (m[3] === 'g') { d.setDate(d.getDate() + n); return d; }
      return spostaMesi(d, n);
    }
    return /^\d{4}-\d{2}-\d{2}$/.test(s) ? daIso(s) : null;
  }

  // annunci senza un posto visibile (quelli del calendario aperto stanno nella riga di stato del calendario)
  var annunci;
  function annuncia(testo) {
    if (!annunci) {
      annunci = document.createElement('div');
      annunci.className = 'sr-only'; annunci.setAttribute('aria-live', 'polite'); annunci.setAttribute('role', 'status');
      document.body.appendChild(annunci);
    }
    annunci.textContent = '';
    setTimeout(function () { annunci.textContent = testo; }, 60);
  }
  function fuoco(el) {   // il focus rimesso dopo un clic non accende il focus ring (logica del kit, utilita.js:690)
    if (lastMouse) el.classList.add('focus-mouse');
    el.focus();
  }

  /* ------------------------------------------------------------------------
     Esiti: sotto la riga dei box, un messaggio per errore, nell'ordine dei campi.
     Riconcilia il DOM con l'elenco calcolato: si può richiamare quante volte si vuole
     (anche dopo che form-boxed.js, all'uscita dal campo, ha tolto i segni d'errore).
     ------------------------------------------------------------------------ */
  function etichetta(c) { return document.querySelector('label[for="' + c.id + '"]'); }
  function iconaErrore(c, on) {
    var l = etichetta(c); if (!l) return;
    var ic = l.querySelector('.icon[data-stato]');
    if (on && !ic) {
      ic = document.createElement('span'); ic.className = 'icon'; ic.setAttribute('data-stato', 'errore');
      var i = document.createElement('img'); i.src = BASE + 'app/generic/img/input-state-error.svg'; i.alt = 'Errore:';
      ic.appendChild(i); l.insertBefore(ic, l.firstChild);
    } else if (!on && ic) ic.remove();
  }
  function applica(st, lista, annunciaNuovi) {
    var fs = st.fs, nota = fs.querySelector(':scope > .note');
    var ids = lista.map(function (e) { return st.id + '-errore-' + e.chiave; });
    $$(':scope > .date-errore', fs).forEach(function (m) { if (ids.indexOf(m.id) < 0) m.remove(); });
    lista.forEach(function (e, i) {
      var m = document.getElementById(ids[i]);
      if (!m) {
        m = document.createElement('span'); m.className = 'help-block date-errore'; m.id = ids[i];
        if (st.ultimi.indexOf(e.testo) >= 0) m.classList.add('date-errore-fermo');   // c'era già: torna senza dissolvenza
      }
      if (m.textContent !== e.testo) m.textContent = e.testo;
      fs.insertBefore(m, nota);   // nell'ordine dell'elenco, prima della nota
    });
    st.campi.forEach(function (c) {
      var mie = lista.map(function (e, i) { return e.campi.indexOf(c) >= 0 ? ids[i] : null; }).filter(Boolean);
      var g = c.closest('.form-group'), on = mie.length > 0;
      g.classList.toggle('has-error', on);
      if (on) c.setAttribute('aria-invalid', 'true'); else c.removeAttribute('aria-invalid');
      var desc = mie.concat(st.descr.get(c)).filter(Boolean).join(' ');
      if (desc) c.setAttribute('aria-describedby', desc); else c.removeAttribute('aria-describedby');
      iconaErrore(c, on);
    });
    var testi = lista.map(function (e) { return e.testo; });
    if (annunciaNuovi) {
      var nuovi = testi.filter(function (t) { return st.ultimi.indexOf(t) < 0; });
      if (nuovi.length) annuncia(nuovi.join('. '));
    }
    st.ultimi = testi; st.correnti = lista;
    togliDalRiepilogo(st);
  }
  /* che cosa mostrare: un errore si mostra quando la persona ha già cambiato tutti i suoi campi, o all'invio;
     mentre si scrive, solo gli errori che c'erano già (cambiano testo o spariscono, non ne nascono di nuovi) */
  function valuta(st, modo) {
    var tutti = st.controlla(modo === 'invio');
    var lista = tutti.filter(function (e) {
      if (modo === 'invio') return true;
      if (modo === 'scrivo') return st.correnti.some(function (x) { return x.chiave === e.chiave || x.campi.some(function (c) { return e.campi.indexOf(c) >= 0; }); });
      return e.campi.every(function (c) { return st.toccati.indexOf(c) >= 0; });
    });
    applica(st, lista, modo !== 'scrivo');
    return lista;
  }

  /* ------------------------------------------------------------------------
     Riepilogo degli errori (in cima al modulo, gestito da form-boxed.js): ci si
     aggiungono le voci dei controlli di questo file, nell'ordine della pagina.
     Il link punta al fieldset, non al campo: form-boxed.js all'uscita dal campo
     toglierebbe dal riepilogo ogni voce col suo id (lo considera corretto).
     ------------------------------------------------------------------------ */
  function riepilogoDi(st) { var f = st.fs.closest('form'); return f && f.querySelector('[data-riepilogo-errori]'); }
  function contaRiepilogo(r) {
    var t = r.querySelector('[data-riepilogo-titolo]'), n = $$('li', r).length;
    if (t) t.textContent = n === 1 ? 'Controlla 1 campo' : 'Controlla ' + n + ' campi';
    return n;
  }
  function voceRiepilogo(st, e) {
    var li = document.createElement('li'), a = document.createElement('a');
    li.innerHTML = '<svg class="riepilogo-freccia" aria-hidden="true" focusable="false"><use href="' + BASE + 'core/img/iconset/sprite.svg#001b-arrow-forward-m"></use></svg>';
    a.href = '#' + st.id; a.textContent = e.testo; a.setAttribute('data-date-campo', e.campi[0].id);
    a.addEventListener('click', function (ev) {
      ev.preventDefault(); ev.stopPropagation();
      var c = document.getElementById(a.getAttribute('data-date-campo')); if (!c) return;
      c.focus(); c.scrollIntoView({ block: 'center' });
    });
    li.appendChild(a); return li;
  }
  function togliDalRiepilogo(st) {
    var r = riepilogoDi(st); if (!r || r.hidden) return;
    var tolte = 0;
    $$('a[data-date-campo][href="#' + st.id + '"]', r).forEach(function (a) {
      var ancora = st.correnti.some(function (e) { return e.campi[0].id === a.getAttribute('data-date-campo') && e.testo === a.textContent; });
      if (!ancora) { a.closest('li').remove(); tolte += 1; }
    });
    if (tolte && !contaRiepilogo(r)) { r.hidden = true; annuncia('Tutti i campi sono a posto'); }
  }

  // un submit per modulo: in cattura si valida e si ferma l'invio; in bolla (dopo form-boxed.js) si scrive il riepilogo
  var moduli = [];
  function agganciaModulo(form) {
    if (!form || moduli.indexOf(form) >= 0) return;
    moduli.push(form);
    var errori = [];
    form.addEventListener('submit', function (e) {
      errori = [];
      registro.forEach(function (st) {
        if (st.fs.closest('form') !== form || st.disabilitato()) return;
        valuta(st, 'invio').forEach(function (x) { errori.push({ st: st, e: x }); });
      });
      if (errori.length) e.preventDefault();
    }, true);
    document.addEventListener('submit', function (e) {
      if (e.target !== form || !errori.length) return;
      var r = form.querySelector('[data-riepilogo-errori]');
      if (!r) { errori[0].e.campi[0].focus(); return; }
      var ul = r.querySelector('ul');
      $$('a[data-date-campo]', ul).forEach(function (a) { a.closest('li').remove(); });
      errori.forEach(function (x) { ul.appendChild(voceRiepilogo(x.st, x.e)); });
      // nell'ordine della pagina: la voce del primo campo sbagliato viene prima
      var bersaglio = function (li) { var a = li.querySelector('a'); return document.getElementById(a.getAttribute('data-date-campo') || a.getAttribute('href').slice(1)) || li; };
      $$('li', ul).sort(function (x, y) { return bersaglio(x).compareDocumentPosition(bersaglio(y)) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1; })
        .forEach(function (li) { ul.appendChild(li); });
      contaRiepilogo(r);
      r.hidden = false; r.focus(); r.scrollIntoView({ block: 'start' });
    });
  }

  function nuovoStato(fs, campi, controlla) {
    if (!fs.id) fs.id = nuovoId('gruppo');
    var st = { fs: fs, id: fs.id, campi: campi, controlla: controlla, toccati: [], ultimi: [], correnti: [], descr: new Map() };
    campi.forEach(function (c) {
      st.descr.set(c, (c.getAttribute('aria-describedby') || '').split(/\s+/).filter(function (x) { return x && x.indexOf(st.id + '-errore-') !== 0; }).join(' '));
      if (c.value.trim()) st.toccati.push(c);   // un valore che arriva dal server conta come scritto
    });
    st.disabilitato = function () { return campi.every(function (c) { return c.disabled; }); };
    registro.push(st);
    agganciaModulo(fs.closest('form'));
    campi.forEach(function (c) {
      c.addEventListener('change', function () { if (st.toccati.indexOf(c) < 0) st.toccati.push(c); valuta(st, 'esco'); });
      c.addEventListener('input', function () { if (st.correnti.length) valuta(st, 'scrivo'); });
    });
    // un errore già scritto nel markup (risposta del server) si rilegge dai valori, con gli id di questo script
    if (fs.querySelector('.has-error, [aria-invalid="true"]')) {
      $$(':scope > .help-block', fs).forEach(function (m) { m.remove(); });
      campi.forEach(function (c) { if (st.toccati.indexOf(c) < 0) st.toccati.push(c); });
      st.ultimi = st.controlla(false).map(function (e) { return e.testo; });   // già sullo schermo: non si riannunciano
      valuta(st, 'esco');
    }
    return st;
  }

  /* ------------------------------------------------------------------------
     1. Intervallo di date
     ------------------------------------------------------------------------ */
  function iniziaIntervallo(fs) {
    if (fs.hasAttribute('data-intervallo-pronto')) return;
    var dal = fs.querySelector('input[data-intervallo-inizio]'), al = fs.querySelector('input[data-intervallo-fine]');
    if (!dal || !al) return;
    fs.setAttribute('data-intervallo-pronto', '');
    var lim = (fs.getAttribute('data-intervallo') || '').split('/');
    var r = {
      min: limite(lim[0]), max: limite(lim[1]),
      giorni: (fs.dataset.esclusiGiorni || '').split(',').filter(Boolean).map(Number),
      escluse: (fs.dataset.escluse || '').split(',').filter(Boolean)
    };
    function chiusa(d) { return !!((r.min && d < r.min) || (r.max && d > r.max) || r.giorni.indexOf(d.getDay()) >= 0 || r.escluse.indexOf(iso(d)) >= 0); }
    function errData(c) {
      var v = c.value.trim(); if (!v) return '';
      var d = leggi(v);
      if (!d) return /^\d{2}\/\d{2}\/\d{4}$/.test(v) ? 'Scrivi una data che esiste, come 01/07/2026' : 'Scrivi la data per intero: gg/mm/aaaa';
      if (r.max && d > r.max) return fs.dataset.erroreMax || 'Scegli una data entro il ' + media(r.max);
      if (r.min && d < r.min) return fs.dataset.erroreMin || 'Scegli una data dal ' + media(r.min);
      if (chiusa(d)) return 'Il ' + media(d) + ' non è disponibile: scegli un altro giorno';
      return '';
    }
    function controlla(invio) {
      var lista = [], eDal = errData(dal), eAl = errData(al);
      var req = function (c) { return c.getAttribute('aria-required') === 'true'; };
      if (invio && !dal.value.trim() && (req(dal) || al.value.trim())) eDal = dal.dataset.erroreRichiesto || 'Inserisci la data di inizio';
      if (invio && !al.value.trim() && (req(al) || dal.value.trim())) eAl = al.dataset.erroreRichiesto || 'Inserisci la data di fine';
      if (!eDal && !eAl && leggi(dal.value) && leggi(al.value) && leggi(al.value) < leggi(dal.value)) {
        lista.push({ chiave: 'ordine', campi: [al], testo: 'La data di fine viene prima di quella di inizio' });
        return lista;
      }
      if (eDal) lista.push({ chiave: 'dal', campi: [dal], testo: eDal });
      if (eAl) lista.push({ chiave: 'al', campi: [al], testo: eAl });
      return lista;
    }
    var st = nuovoStato(fs, [dal, al], controlla);

    // --- il calendario: lo stesso del modulo (.calendario), sotto la riga dei due box ---
    var riga = dal.closest('.form-boxed-row');
    riga.classList.add('intervallo-riga');
    var legenda = fs.querySelector('legend');
    if (legenda && !legenda.id) legenda.id = nuovoId('legenda');
    var titoloId = nuovoId('titolo'), statoId = nuovoId('stato');
    var dlg = document.createElement('div');
    dlg.className = 'calendario calendario-intervallo';
    dlg.setAttribute('role', 'dialog'); dlg.setAttribute('aria-modal', 'true'); dlg.hidden = true;
    dlg.setAttribute('aria-labelledby', (legenda ? legenda.id + ' ' : '') + titoloId);
    var sprite = BASE + 'core/img/iconset/sprite.svg';
    dlg.innerHTML =
      '<div class="calendario-testa">' +
        '<button type="button" class="calendario-nav" data-mese="-1" aria-label="Mese precedente"><svg aria-hidden="true" focusable="false"><use href="' + sprite + '#008b-navigate-before-m"></use></svg></button>' +
        '<h2 class="calendario-titolo" id="' + titoloId + '" aria-live="polite"></h2>' +
        '<button type="button" class="calendario-nav" data-mese="1" aria-label="Mese successivo"><svg aria-hidden="true" focusable="false"><use href="' + sprite + '#008a-navigate-next-m"></use></svg></button>' +
      '</div>' +
      '<p class="intervallo-stato" id="' + statoId + '" role="status" aria-live="polite"></p>' +
      '<table class="calendario-griglia" role="grid" aria-multiselectable="true" aria-labelledby="' + titoloId + '"><thead><tr>' +
        GIORNI.map(function (g) { return '<th scope="col" abbr="' + g + '">' + g.slice(0, 2) + '</th>'; }).join('') +
      '</tr></thead><tbody></tbody></table>' +
      '<div class="calendario-piede"><button type="button" class="btn btn-xs btn-secondary" data-chiudi>Annulla</button></div>';
    riga.appendChild(dlg);
    var corpo = dlg.querySelector('tbody'), titolo = dlg.querySelector('.calendario-titolo'), riga_stato = dlg.querySelector('.intervallo-stato');

    var inizio = null, fine = null, fase = 'inizio', fuocoData = null, anteprima = null, prima = null, origine = dal;

    function stato(t) { riga_stato.textContent = t; }
    function scriviCampo(c, d) { c.value = d ? scrivi(d) : ''; }
    function fineEffettiva() {
      if (fine) return fine;
      return fase === 'fine' && inizio && anteprima && anteprima >= inizio ? anteprima : null;
    }
    function giorniTra(a, b) { return Math.round((b - a) / 86400000) + 1; }
    function segna() {   // classi e nomi dei giorni, senza ridisegnare (il focus resta dov'è)
      var fe = fineEffettiva();
      $$('td[role=gridcell]', corpo).forEach(function (td) {
        var b = td.firstChild, s = b.dataset.data, d = daIso(s);
        var isI = !!(inizio && s === iso(inizio)), isF = !!(fine && s === iso(fine));
        var isA = !fine && !!fe && s === iso(fe) && !isI;
        var mezzo = !!(inizio && fe && d > inizio && d < fe);
        td.classList.toggle('is-banda', mezzo);
        td.classList.toggle('is-banda-inizio', isI && !!fe && fe > inizio);
        td.classList.toggle('is-banda-fine', (isF || isA) && !!inizio && d > inizio);
        td.classList.toggle('is-anteprima', !fine && (mezzo || isA));
        b.classList.toggle('is-inizio', isI); b.classList.toggle('is-fine', isF); b.classList.toggle('is-anteprima-fine', isA);
        td.setAttribute('aria-selected', isI || isF ? 'true' : 'false');
        var nome = lunga(d);
        if (isI && isF) nome += ', inizio e fine del periodo';
        else if (isI) nome += ', inizio del periodo';
        else if (isF) nome += ', fine del periodo, ' + giorniTra(inizio, fine) + ' giorni';
        else if (mezzo && fine) nome += ', nel periodo';
        else if (isA) nome += ', periodo di ' + giorniTra(inizio, d) + ' giorni';
        if (b.classList.contains('is-chiusa')) nome += ', non disponibile';
        b.setAttribute('aria-label', nome);
      });
    }
    function disegna() {
      var a = fuocoData.getFullYear(), m = fuocoData.getMonth();
      titolo.textContent = MESI[m].charAt(0).toUpperCase() + MESI[m].slice(1) + ' ' + a;
      var primo = new Date(a, m, 1), vuote = (primo.getDay() + 6) % 7, n = giorniMese(a, m), k = 0, html = '', ogg = iso(oggi());
      for (var rg = 0; rg < 6 && k < vuote + n; rg++) {
        html += '<tr>';
        for (var col = 0; col < 7; col++, k++) {
          var g = k - vuote + 1;
          if (g < 1 || g > n) { html += '<td></td>'; continue; }
          var d = new Date(a, m, g), s = iso(d), cl = ['calendario-giorno'], extra = '';
          if (chiusa(d)) { cl.push('is-chiusa'); extra += ' aria-disabled="true"'; }
          if (s === ogg) { cl.push('is-oggi'); extra += ' aria-current="date"'; }
          html += '<td role="gridcell" aria-selected="false"><button type="button" class="' + cl.join(' ') + '" data-data="' + s + '" tabindex="' + (s === iso(fuocoData) ? '0' : '-1') + '"' + extra + '>' + g + '</button></td>';
        }
        html += '</tr>';
      }
      corpo.innerHTML = html;
      dlg.querySelector('[data-mese="-1"]').disabled = !!(r.min && new Date(a, m, 0) < r.min);
      dlg.querySelector('[data-mese="1"]').disabled = !!(r.max && new Date(a, m + 1, 1) > r.max);
      segna();
    }
    function limita(d) { d = new Date(d); if (r.min && d < r.min) d = new Date(r.min); if (r.max && d > r.max) d = new Date(r.max); return d; }
    function vai(d) {
      d = limita(d);
      var cambia = d.getMonth() !== fuocoData.getMonth() || d.getFullYear() !== fuocoData.getFullYear();
      fuocoData = d;
      if (cambia) disegna(); else $$('[data-data]', corpo).forEach(function (b) { b.tabIndex = b.dataset.data === iso(d) ? 0 : -1; });
      var b = corpo.querySelector('[data-data="' + iso(d) + '"]'); if (b) b.focus();
    }
    function leggiCampi() { inizio = leggi(dal.value); fine = leggi(al.value); if (inizio && fine && fine < inizio) fine = null; }
    function apri(da) {
      if (!dlg.hidden) return;
      origine = da; prima = { dal: dal.value, al: al.value };
      leggiCampi(); fase = 'inizio'; anteprima = null;
      fuocoData = limita(leggi(da.value) || inizio || fine || oggi());
      disegna(); dlg.hidden = false;
      stato(inizio && fine ? 'Periodo dal ' + breve(inizio) + ' al ' + media(fine) + '. Scegli il giorno di inizio per cambiarlo' : 'Scegli il giorno di inizio');
      var b = corpo.querySelector('[data-data="' + iso(fuocoData) + '"]'); if (b) b.focus();
      document.addEventListener('mousedown', fuori, true);
    }
    function chiudi(modo) {   // 'fatto' | 'annulla' | 'fuori'
      if (dlg.hidden) return;
      dlg.hidden = true;
      document.removeEventListener('mousedown', fuori, true);
      if (modo !== 'fatto') { dal.value = prima.dal; al.value = prima.al; leggiCampi(); }
      if (modo === 'fatto') {
        [dal, al].forEach(function (c, i) {
          if (c.value !== (i ? prima.al : prima.dal)) c.dispatchEvent(new Event('change', { bubbles: true }));
        });
        if (st.toccati.indexOf(dal) < 0) st.toccati.push(dal);
        if (st.toccati.indexOf(al) < 0) st.toccati.push(al);
        valuta(st, 'esco');
        fuoco(al);
        annuncia('Periodo scelto: dal ' + media(inizio) + ' al ' + media(fine));
      } else if (modo === 'annulla') fuoco(origine);
    }
    function fuori(e) { if (!dlg.contains(e.target) && !riga.contains(e.target)) { lastMouse = true; chiudi('fuori'); } }
    function scegli(s) {
      var d = daIso(s);
      if (chiusa(d)) { stato('Il ' + media(d) + ' non è disponibile: scegli un altro giorno'); return; }
      if (fase === 'inizio' || !inizio || d < inizio) {
        inizio = d; fine = null; fase = 'fine'; anteprima = d;
        scriviCampo(dal, d); scriviCampo(al, null);
        segna(); vai(d);
        stato('Inizio ' + breve(d) + ', scegli la fine');
        return;
      }
      fine = d; scriviCampo(al, d); segna();
      chiudi('fatto');
    }
    // apertura: il tocco su tutto il box (l'icona in testa indica, non si clicca) o Freccia giù dal campo
    [dal, al].forEach(function (c) {
      var box = c.closest('.input-group');
      box.addEventListener('click', function () { if (c.disabled || c.readOnly) return; lastMouse = true; apri(c); });
      c.addEventListener('keydown', function (e) {
        if (e.key === 'ArrowDown' && dlg.hidden && !c.disabled && !c.readOnly) { e.preventDefault(); lastMouse = false; apri(c); }
      });
      c.addEventListener('input', function () {   // scrivendo col calendario aperto, il calendario segue
        if (dlg.hidden) return;
        var d = leggi(c.value); if (!d) return;
        leggiCampi(); fase = inizio && !fine ? 'fine' : 'inizio'; fuocoData = limita(d); disegna();
      });
    });
    dlg.addEventListener('mousedown', function () { lastMouse = true; });
    dlg.addEventListener('click', function (e) {
      var g = e.target.closest('[data-data]'), n = e.target.closest('[data-mese]');
      if (g) scegli(g.dataset.data);
      else if (n && !n.disabled) { fuocoData = limita(new Date(fuocoData.getFullYear(), fuocoData.getMonth() + +n.dataset.mese, 1)); disegna(); n.focus(); }
      else if (e.target.closest('[data-chiudi]')) chiudi('annulla');
    });
    // anteprima del periodo: col puntatore sul giorno o col focus da tastiera, dopo il primo tocco
    dlg.addEventListener('mouseover', function (e) {
      var g = e.target.closest('[data-data]'); if (!g || fase !== 'fine') return;
      var d = daIso(g.dataset.data); if (!anteprima || iso(anteprima) !== iso(d)) { anteprima = d; segna(); }
    });
    corpo.addEventListener('mouseleave', function () { if (fase === 'fine') { anteprima = fuocoData; segna(); } });
    dlg.addEventListener('focusin', function (e) {
      var g = e.target.closest && e.target.closest('[data-data]'); if (!g || fase !== 'fine') return;
      anteprima = daIso(g.dataset.data); segna();
    });
    dlg.addEventListener('keydown', function (e) {
      lastMouse = false;
      if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); chiudi('annulla'); return; }
      if (e.key === 'Tab') {   // il focus resta nel dialogo
        var f = $$('button:not([disabled])', dlg).filter(function (b) { return b.tabIndex !== -1; });
        var i = f.indexOf(document.activeElement);
        if (e.shiftKey && i === 0) { e.preventDefault(); f[f.length - 1].focus(); }
        else if (!e.shiftKey && i === f.length - 1) { e.preventDefault(); f[0].focus(); }
        return;
      }
      if (!e.target.dataset || !e.target.dataset.data) return;
      var d = new Date(fuocoData), k = e.key;
      if (k === 'ArrowLeft') d.setDate(d.getDate() - 1);
      else if (k === 'ArrowRight') d.setDate(d.getDate() + 1);
      else if (k === 'ArrowUp') d.setDate(d.getDate() - 7);
      else if (k === 'ArrowDown') d.setDate(d.getDate() + 7);
      else if (k === 'Home') d.setDate(d.getDate() - (d.getDay() + 6) % 7);
      else if (k === 'End') d.setDate(d.getDate() + 6 - (d.getDay() + 6) % 7);
      else if (k === 'PageUp') d = spostaMesi(d, e.shiftKey ? -12 : -1);
      else if (k === 'PageDown') d = spostaMesi(d, e.shiftKey ? 12 : 1);
      else if (k === 'Enter' || k === ' ') { e.preventDefault(); scegli(e.target.dataset.data); return; }
      else return;
      e.preventDefault(); vai(d);
    });
  }

  /* ------------------------------------------------------------------------
     2. Mese e anno (scadenza della carta): due box, come la data di nascita
     ------------------------------------------------------------------------ */
  function iniziaScadenza(fs) {
    if (fs.hasAttribute('data-scadenza-pronto')) return;
    var mese = fs.querySelector('input[data-scadenza-mese]'), anno = fs.querySelector('input[data-scadenza-anno]');
    if (!mese || !anno) return;
    fs.setAttribute('data-scadenza-pronto', '');
    function controlla(invio) {
      var m = mese.value.trim(), a = anno.value.trim(), lista = [];
      var req = mese.getAttribute('aria-required') === 'true';
      if (!m && !a) {
        if (invio && req) lista.push({ chiave: 'vuota', campi: [mese, anno], testo: mese.dataset.erroreRichiesto || 'Inserisci la data di scadenza della carta' });
        return lista;
      }
      var mOk = /^\d{1,2}$/.test(m) && +m >= 1 && +m <= 12, aOk = /^(\d{2}|\d{4})$/.test(a);
      if (m && !mOk) lista.push({ chiave: 'mese', campi: [mese], testo: 'Il mese deve essere un numero da 1 a 12' });
      if (!m) lista.push({ chiave: 'mese-manca', campi: [mese], testo: 'La scadenza deve indicare il mese' });
      if (a && !aOk) lista.push({ chiave: 'anno', campi: [anno], testo: 'Scrivi l’anno con 2 cifre, come sulla carta' });
      if (!a) lista.push({ chiave: 'anno-manca', campi: [anno], testo: 'La scadenza deve indicare l’anno' });
      if (lista.length || !mOk || !aOk) return lista;
      var Y = a.length === 2 ? 2000 + +a : +a, M = +m, ora = oggi();
      if (Y < ora.getFullYear() || (Y === ora.getFullYear() && M < ora.getMonth() + 1)) {
        lista.push({ chiave: 'scaduta', campi: [mese, anno], testo: 'La carta è scaduta a ' + MESI[M - 1] + ' ' + Y + ': usa un’altra carta' });
      } else if (Y > ora.getFullYear() + 20) {
        lista.push({ chiave: 'lontana', campi: [anno], testo: 'Controlla l’anno: è troppo lontano per una carta' });
      }
      return lista;
    }
    [mese, anno].forEach(function (c) {   // solo cifre; il mese a una cifra prende lo zero, come è scritto sulla carta
      c.addEventListener('input', function () { var v = c.value.replace(/\D/g, ''); if (v !== c.value) c.value = v; });
    });
    mese.addEventListener('change', function () { if (/^[1-9]$/.test(mese.value)) mese.value = '0' + mese.value; }, true);
    nuovoStato(fs, [mese, anno], controlla);
  }

  /* ------------------------------------------------------------------------
     Avvio, e i segni d'errore rimessi dopo form-boxed.js: all'uscita da un campo
     segnato, il suo validatore non conosce questi controlli e li considera corretti.
     ------------------------------------------------------------------------ */
  function avvia() {
    var s = document.querySelector('script[src*="form-boxed.js"]');
    if (s && /core\/js\/form-boxed\.js/.test(s.src)) BASE = s.src.replace(/core\/js\/form-boxed\.js.*$/, '');
    $$('fieldset[data-intervallo]').forEach(iniziaIntervallo);
    $$('fieldset[data-scadenza]').forEach(iniziaScadenza);
  }
  // idempotente: se il file è incluso due volte, i fieldset già avviati (data-*-pronto) non si riavviano e il
  // registro della seconda copia resta vuoto
  document.addEventListener('mousedown', function () { lastMouse = true; }, true);
  document.addEventListener('keydown', function () { lastMouse = false; }, true);
  document.addEventListener('focusout', function (e) {
    registro.forEach(function (st) { if (st.fs.contains(e.target) && st.correnti.length) applica(st, st.correnti, false); });
  });
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', avvia); else avvia();
})();
