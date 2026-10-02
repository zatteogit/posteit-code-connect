/* ==========================================================================
   form-boxed.js — Nuova UI degli elementi di modulo (Poste.it). IN PROVA.
   Nessuna dipendenza (niente jQuery), nessuna build. Si carica in coda alla
   pagina, dopo footer-tag.html. Tutto è miglioramento progressivo: senza
   questo file il modulo resta compilabile e si invia, mancano solo gli aiuti.

   Ogni componente si accende con un attributo data-*:
     form[data-valida]              validazione all'invio + riepilogo errori
     textarea[data-contatore]       contatore di caratteri
     input[data-autocomplete]       combobox con elenco (W3C APG Combobox)
     input[data-calendario]         calendario in un dialogo (W3C APG Date Picker Dialog)
     .input-group[data-otp]         codice a caselle: avanza, torna, incolla
     [data-codice-sconto]           «Applica» / «Rimuovi» con verifica
     [data-mostra-password]         mostra / nascondi password
     input[data-decimali]           due decimali all'uscita dal campo
     .box-messages-dismiss          chiude il messaggio e sposta il focus
     [data-cancella]                svuota il campo
     [data-validazione-propria]     controllo che si valida da sé (v. registraValidazione)
     controlli del 02/10 (in coda al file): [data-ricerca-pagina], fieldset[data-indirizzo], [data-filtri],
     [data-stepper], [data-cursore], [data-segmentato], fieldset[data-intervallo], fieldset[data-scadenza],
     [data-scelta-multipla], .otp-reinvio, input[data-otp-unico]
     pattern Zenit (blocco «Zenit»): input[aria-disabled=true] col motivo, voci {non} della tendina custom,
     fieldset[data-indirizzi-salvati], fieldset[data-importo-intervallo], tessere input[data-filtro-prodotto] in [data-filtri]
     prove da decidere: fieldset[data-prova-stacco], [data-svuota-campo]
   ========================================================================== */
(function () {
  'use strict';

  // Le risorse si cercano accanto a QUESTO file (…/assets-da/core/js/form-boxed.js → …/assets-da/), non alla radice
  // del sito: un percorso assoluto «/assets-da/…» si rompe appena la pagina vive sotto un'altra cartella o su un
  // altro dominio (è successo nella pagina di prova: icone di stato rotte su iOS dopo l'invio).
  var BASE = (function () {
    var s = document.currentScript || Array.prototype.filter.call(document.scripts, function (x) { return /form-boxed\.js/.test(x.src); })[0];
    return s && /core\/js\/form-boxed\.js/.test(s.src) ? s.src.replace(/core\/js\/form-boxed\.js.*$/, '') : '/assets-da/';
  })();
  var ICONE = {
    errore: BASE + 'app/generic/img/input-state-error.svg',
    valido: BASE + 'app/generic/img/input-state-success.svg',
    attenzione: BASE + 'app/generic/img/input-state-warning.svg'
  };
  var SPRITE = BASE + 'core/img/iconset/sprite.svg';
  var uid = 0;
  function id(prefisso) { uid += 1; return prefisso + '-' + uid; }
  // Il focus che sposta lo script dopo che la persona ha SCRITTO (OTP che avanza) non è navigazione da tastiera:
  // il kit (utilita.js:690) accende il focus ring per ogni focus non preceduto da un clic, quindi lo marchiamo noi.
  function fuocoSenzaAnello(el) { el.classList.add('focus-mouse'); el.focus(); }
  function $$(sel, ctx) { return Array.prototype.slice.call((ctx || document).querySelectorAll(sel)); }
  function gruppo(campo) { return campo.closest('.form-fieldset-boxed') || campo.closest('.form-check') || campo.closest('.form-group'); }
  function etichetta(campo) {
    var g = campo.closest('.form-group') || campo.closest('.form-check');
    if (!g) return null;
    var l = g && (g.querySelector('label.control-label[for="' + campo.id + '"]') || g.querySelector('label.control-label'));
    return l;
  }
  function aggiungiDescrizione(campo, idNuovo) {
    var d = (campo.getAttribute('aria-describedby') || '').split(/\s+/).filter(Boolean);
    if (d.indexOf(idNuovo) < 0) d.unshift(idNuovo);
    campo.setAttribute('aria-describedby', d.join(' '));
  }
  function togliDescrizione(campo, idVecchio) {
    var d = (campo.getAttribute('aria-describedby') || '').split(/\s+/).filter(function (x) { return x && x !== idVecchio; });
    if (d.length) campo.setAttribute('aria-describedby', d.join(' ')); else campo.removeAttribute('aria-describedby');
  }
  // un'area «polite» per gli annunci che non hanno un posto visibile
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

  /* ------------------------------------------------------------------------
     Stato del campo: errore / valido. Lo stesso markup del kit: .has-error sul
     .form-group, icona nell'etichetta, messaggio .help-block sotto il box.
     ------------------------------------------------------------------------ */
  function iconaEtichetta(l, tipo) {
    if (!l) return;
    // toglie anche l'icona di stato scritta nel markup (img input-state-*), non solo quella messa da qui
    $$('.icon', l).forEach(function (ic) { if (ic.hasAttribute('data-stato') || ic.querySelector('img[src*="input-state-"]')) ic.remove(); });
    if (!tipo) return;
    var s = document.createElement('span'); s.className = 'icon'; s.setAttribute('data-stato', tipo);
    var i = document.createElement('img'); i.src = ICONE[tipo]; i.alt = { errore: 'Errore:', valido: 'Valido:', attenzione: 'Attenzione:' }[tipo];
    s.appendChild(i); l.insertBefore(s, l.firstChild);
  }
  function mettiErrore(campo, messaggio) {
    var g = gruppo(campo), fieldset = g.classList.contains('form-fieldset-boxed');
    var campi = fieldset ? $$('input, select, textarea', g) : [campo];
    if (!fieldset) togliValido(campo);
    g.classList.add('has-error'); g.classList.remove('has-success');
    if (fieldset) campi.forEach(function (c) { c.closest('.form-group').classList.add('has-error'); });
    campi.forEach(function (c) { c.setAttribute('aria-invalid', 'true'); });
    var msg = g.querySelector(':scope > .help-block, :scope > .input-group ~ .help-block, :scope > .form-control ~ .help-block, :scope > .select-wrapper ~ .help-block');
    if (!msg) {
      msg = document.createElement('span'); msg.className = 'help-block'; msg.id = id('errore');
      if (g.classList.contains('form-check')) g.appendChild(msg);
      else {
        var dopo = fieldset ? g.querySelector('.form-boxed-row') : (g.querySelector(':scope > .input-group, :scope > .select-wrapper, :scope > .input-upload, :scope > .form-control') || campo);
        dopo.insertAdjacentElement('afterend', msg);
      }
    }
    msg.textContent = messaggio;
    campi.forEach(function (c) { aggiungiDescrizione(c, msg.id); });
    if (fieldset) { var lg = g.querySelector('legend'); if (lg) lg.classList.add('ha-errore'); }
    else if (!g.classList.contains('form-check')) iconaEtichetta(etichetta(campo), 'errore');
  }
  /* Esito positivo: DUE testi sotto il box (02/10). La nota resta quella che era (grigia: che cosa scrivere), e
     sopra di lei compare la conferma, verde (.help-block-success): lo stesso posto e la stessa forma del messaggio
     d'errore, così l'esito si legge sempre sotto il box e la guida non sparisce. */
  function mettiValido(campo, messaggio) {
    var g = gruppo(campo);
    togliValido(campo);
    g.classList.add('has-success');
    var msg = document.createElement('span'); msg.className = 'help-block help-block-success'; msg.id = id('esito');
    var dopo = g.querySelector(':scope > .input-group, :scope > .select-wrapper, :scope > .input-upload, :scope > .form-control') || campo;
    dopo.insertAdjacentElement('afterend', msg);
    msg.textContent = messaggio;
    aggiungiDescrizione(campo, msg.id);
    iconaEtichetta(etichetta(campo), 'valido');
  }
  function togliValido(campo) {
    var g = gruppo(campo);
    g.classList.remove('has-success');
    $$('.help-block-success', g).forEach(function (m) { togliDescrizione(campo, m.id); m.remove(); });
    iconaEtichetta(etichetta(campo), null);
  }
  function togliErrore(campo) {
    var g = gruppo(campo), fieldset = g.classList.contains('form-fieldset-boxed');
    var campi = fieldset ? $$('input, select, textarea', g) : [campo];
    g.classList.remove('has-error');
    if (fieldset) campi.forEach(function (c) { c.closest('.form-group').classList.remove('has-error'); });
    campi.forEach(function (c) { c.removeAttribute('aria-invalid'); });
    $$('.help-block:not(.help-block-success)', g).forEach(function (m) { campi.forEach(function (c) { togliDescrizione(c, m.id); }); m.remove(); });
    if (!fieldset && !g.classList.contains('form-check')) { var l = etichetta(campo); var ic = l && l.querySelector('.icon'); if (ic && ic.querySelector('img[src*="error"]')) ic.remove(); }
  }

  /* ------------------------------------------------------------------------
     Validazione. Regole dagli attributi del campo (si leggono, non si
     configurano): required, data-lunghezza, pattern, type=email, data-gruppo
     (fieldset in cui serve almeno un valore). Messaggi da data-errore-*,
     scritti come dice GOV.UK: che cosa fare, non che cosa è andato storto.
     Si valida all'INVIO; dopo il primo invio, ogni campo sbagliato si
     ricontrolla quando si esce, così l'errore sparisce appena è corretto.
     ------------------------------------------------------------------------ */
  /* Controlli che si validano da sé [data-validazione-propria] (intervallo, scadenza, «Altro periodo», stepper,
     cursore, selezione multipla): hanno regole e messaggi loro, quindi la validazione del modulo NON li ricontrolla
     (all'uscita dal campo li considererebbe corretti e cancellerebbe i loro errori). All'invio chiede al controllo
     i suoi errori con la funzione registrata qui: function (invio) → [{ campo, testo }], e li mette nel riepilogo
     nell'ordine della pagina; il controllo, mentre si corregge, aggiorna o toglie la sua voce con riepilogoCampo(). */
  var validatori = new Map();
  function propria(c) { return c.closest && c.closest('[data-validazione-propria]'); }
  function registraValidazione(contenitore, fn) { contenitore.setAttribute('data-validazione-propria', ''); validatori.set(contenitore, fn); }
  function riepilogoDi(el) { var f = el && el.closest && el.closest('form'); return f && f.querySelector('[data-riepilogo-errori]'); }
  function contaRiepilogo(riepilogo) {
    var titolo = riepilogo.querySelector('[data-riepilogo-titolo]'), n = $$('li', riepilogo).length;
    if (titolo) titolo.textContent = n === 1 ? 'Controlla 1 campo' : 'Controlla ' + n + ' campi';
    return n;
  }
  // Corretto un campo, la sua voce esce dal riepilogo e il conteggio scende; all'ultima il riepilogo si chiude.
  function togliDalRiepilogo(c) {
    var riepilogo = riepilogoDi(c);
    if (!riepilogo || riepilogo.hidden || !c || !c.id) return;
    var a = riepilogo.querySelector('a[href="#' + c.id + '"]'); if (!a) return;
    var li = a.closest('li'), fermo = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (li.classList.contains('esce')) return;
    function via() { li.remove(); if (!contaRiepilogo(riepilogo)) { riepilogo.hidden = true; annuncia('Tutti i campi sono a posto'); } }
    if (fermo) via(); else { li.classList.add('esce'); setTimeout(via, 150); }   // la voce sfuma prima di uscire
  }
  // per i controlli che si validano da sé: testo → aggiorna la voce del campo (se c'è); vuoto → la toglie
  function riepilogoCampo(c, testo) {
    if (!testo) { togliDalRiepilogo(c); return; }
    var r = riepilogoDi(c), a = r && !r.hidden && c.id && r.querySelector('a[href="#' + c.id + '"]');
    if (a && a.textContent !== testo) a.textContent = testo;
  }
  function nomeCampo(c) {
    var l = etichetta(c), fs = c.closest('.form-fieldset-boxed, fieldset.form-choices');
    var lg = fs && fs.querySelector('legend');
    var t = (lg && (c.type === 'checkbox' || fs.classList.contains('form-fieldset-boxed')) ? lg : l || lg);
    return t ? t.textContent.replace(/\(facoltativo\)/, '').trim().toLowerCase() : 'questo campo';
  }
  function controlla(c) {
    var v = (c.value || '').trim(), d = c.dataset;
    if (c.type === 'checkbox') return c.required && !c.checked ? (d.erroreRichiesto || 'Seleziona la casella per continuare') : '';
    if (c.required && !v) return d.erroreRichiesto || 'Inserisci ' + nomeCampo(c);
    if (!v) return '';
    if (d.lunghezza && v.replace(/\s/g, '').length !== +d.lunghezza) return d.erroreLunghezza || 'Deve avere ' + d.lunghezza + ' caratteri';
    if (c.type === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)) return d.erroreFormato || 'Scrivi l’email nel formato nome@esempio.it';
    if (c.pattern && !new RegExp('^(?:' + c.pattern + ')$').test(v)) return d.erroreFormato || 'Controlla il formato';
    if (c.dataset.calendario && !leggiData(v)) return 'Scrivi la data nel formato gg/mm/aaaa';
    if (c.dataset.calendario) { var e = dataEsclusa(c, leggiData(v)); if (e) return e; }
    return '';
  }
  function controllaGruppo(fs) {
    if (!fs.hasAttribute('data-gruppo-richiesto')) return '';
    var pieno = $$('input', fs).some(function (c) { return c.value.trim(); });
    return pieno ? '' : fs.getAttribute('data-gruppo-richiesto');
  }
  function iniziaValidazione(form) {
    var riepilogo = form.querySelector('[data-riepilogo-errori]');
    // un modulo che arriva con errori già segnati (la risposta del server a un invio) conta come inviato:
    // correggendo un campo, l'errore deve sparire all'uscita, non al prossimo «Conferma»
    var inviato = !!form.querySelector('[aria-invalid="true"], .has-error');
    if (riepilogo) $$('li > a[href^="#"]', riepilogo).forEach(function (a) {   // voci scritte dal server: stessa forma
      if (!a.parentNode.querySelector('.riepilogo-freccia')) a.parentNode.replaceWith(voceRiepilogo(a.getAttribute('href').slice(1), a.textContent));
    });
    function valuta(c) {
      var fs = c.closest('.form-fieldset-boxed[data-gruppo-richiesto]');
      var m = fs ? controllaGruppo(fs) || controlla(c) : controlla(c);
      if (m) mettiErrore(c, m); else togliErrore(c);
      if (!m) togliDalRiepilogo(fs ? $$('input', fs)[0] : c);
      return m;
    }
    // Riepilogo: una voce per errore, la freccia al posto del pallino (sta nella colonna dell'icona del titolo).
    function voceRiepilogo(idCampo, testo) {
      var li = document.createElement('li'), a = document.createElement('a');
      a.href = '#' + idCampo; a.textContent = testo;
      li.innerHTML = '<svg class="riepilogo-freccia" aria-hidden="true" focusable="false"><use href="' + SPRITE + '#001b-arrow-forward-m"></use></svg>';
      li.appendChild(a); return li;
    }
    form.addEventListener('submit', function (e) {
      inviato = true;
      var errori = [], visti = [];
      $$('input, select, textarea', form).forEach(function (c) {
        var p = propria(c);
        if (p) {   // controllo che si valida da sé: una domanda sola, al suo primo campo (l'ordine resta quello della pagina)
          if (visti.indexOf(p) >= 0) return; visti.push(p);
          var fn = validatori.get(p); if (fn) (fn(true) || []).forEach(function (x) { errori.push(x); });
          return;
        }
        if (c.disabled || c.type === 'hidden' || c.type === 'file' || c.tabIndex === -1) return;
        var fs = c.closest('.form-fieldset-boxed');
        if (fs && visti.indexOf(fs) >= 0) return;
        if (fs) visti.push(fs);
        var richiesto = c.required || (fs && fs.hasAttribute('data-gruppo-richiesto')) || c.dataset.lunghezza || c.pattern || c.type === 'email' || c.dataset.calendario;
        if (!richiesto) return;
        var m = valuta(c);
        if (m) errori.push({ campo: (fs ? $$('input', fs)[0] : c), testo: m });
      });
      if (!riepilogo) return;
      var lista = riepilogo.querySelector('ul'), titolo = riepilogo.querySelector('[data-riepilogo-titolo]');
      lista.innerHTML = '';
      if (!errori.length) { riepilogo.hidden = true; return; }        // nessun errore: il modulo si invia
      e.preventDefault();
      errori.forEach(function (x) { lista.appendChild(voceRiepilogo(x.campo.id, x.testo)); });
      contaRiepilogo(riepilogo);
      riepilogo.hidden = false;
      riepilogo.focus();
      riepilogo.scrollIntoView({ block: 'start' });
    });
    // un link del riepilogo porta AL CAMPO, non solo all'ancora
    if (riepilogo) riepilogo.addEventListener('click', function (e) {
      var a = e.target.closest('a[href^="#"]'); if (!a) return;
      var c = document.getElementById(a.getAttribute('href').slice(1)); if (!c) return;
      e.preventDefault(); c.focus(); c.scrollIntoView({ block: 'center' });
    });
    form.addEventListener('focusout', function (e) {
      var c = e.target;
      if (!inviato || !c.matches || !c.matches('input, select, textarea') || propria(c)) return;
      if (c.getAttribute('aria-invalid') === 'true' || c.closest('.has-error')) valuta(c);
    });
    form.addEventListener('change', function (e) {
      if (inviato && e.target.type === 'checkbox' && e.target.getAttribute('aria-invalid') === 'true' && !propria(e.target)) valuta(e.target);
    });
  }

  /* ------------------------------------------------------------------------
     Contatore di caratteri (GOV.UK «Character count»): il testo visibile si
     aggiorna subito, l'annuncio al lettore di schermo con 1 s di ritardo, per
     non leggere ogni tasto. Si può scrivere oltre il limite: lo dice l'errore.
     ------------------------------------------------------------------------ */
  function iniziaContatore(t) {
    var max = +t.dataset.contatore, nota = document.getElementById(t.dataset.contatoreNota) || null;
    if (!nota) { nota = document.createElement('small'); nota.className = 'note'; nota.id = id('contatore'); t.insertAdjacentElement('afterend', nota); }
    var sr = document.createElement('span'); sr.className = 'sr-only'; sr.setAttribute('aria-live', 'polite'); nota.insertAdjacentElement('afterend', sr);
    aggiungiDescrizione(t, nota.id);
    var timer;
    function testo() {
      var resto = max - t.value.length;
      return resto >= 0 ? 'Hai ancora ' + resto + (resto === 1 ? ' carattere' : ' caratteri') : 'Hai ' + (-resto) + (resto === -1 ? ' carattere' : ' caratteri') + ' di troppo';
    }
    function aggiorna() {
      var oltre = t.value.length > max;
      nota.textContent = testo();
      nota.classList.toggle('note-errore', oltre);
      t.closest('.form-group').classList.toggle('has-error', oltre);
      if (oltre) t.setAttribute('aria-invalid', 'true'); else t.removeAttribute('aria-invalid');
      clearTimeout(timer); timer = setTimeout(function () { sr.textContent = testo(); }, 1000);
    }
    t.addEventListener('input', aggiorna);
    nota.textContent = testo();
  }

  /* ------------------------------------------------------------------------
     Autocomplete (W3C APG «Combobox», list autocomplete con selezione
     manuale). Le voci vengono da un <script type="application/json"> indicato
     da data-autocomplete. Frecce per muoversi, Invio per scegliere, Esc per
     chiudere (una seconda Esc svuota). Il numero di risultati si annuncia.
     ------------------------------------------------------------------------ */
  function normalizza(s) { return s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, ''); }
  function iniziaAutocomplete(c) {
    var fonte = document.getElementById(c.dataset.autocomplete);
    var voci = fonte ? JSON.parse(fonte.textContent) : [];
    var box = c.closest('.input-group') || c;
    var lista = document.createElement('ul');
    lista.id = id('elenco'); lista.className = 'autocomplete-elenco'; lista.setAttribute('role', 'listbox');
    lista.setAttribute('aria-label', (etichetta(c) || {}).textContent ? etichetta(c).textContent.trim() : 'Suggerimenti');
    lista.hidden = true;
    box.insertAdjacentElement('afterend', lista);
    c.closest('.form-group').classList.add('form-group-autocomplete');
    var senzaFiltro = c.dataset.autocompleteFiltro === 'no', tutte = senzaFiltro || c.hasAttribute('data-autocomplete-tutte');
    c.setAttribute('role', 'combobox'); c.setAttribute('aria-autocomplete', senzaFiltro ? 'none' : 'list');
    c.setAttribute('aria-expanded', 'false'); c.setAttribute('aria-controls', lista.id); c.setAttribute('autocomplete', 'off');
    var stato = document.createElement('span'); stato.className = 'sr-only'; stato.setAttribute('aria-live', 'polite'); lista.insertAdjacentElement('afterend', stato);
    var attiva = -1, trovate = [], max = +(c.dataset.autocompleteMax || 8), timer, timerAttesa, attesa = +(c.dataset.autocompleteAttesa || 0);

    // la freccia «Elenco» segue l'elenco in ogni modo in cui si apre o si chiude (scelta, Esc, Tab, clic fuori)
    function apri() { lista.hidden = false; c.setAttribute('aria-expanded', 'true'); if (freccia) freccia.setAttribute('aria-expanded', 'true'); }
    function chiudi() { lista.hidden = true; c.setAttribute('aria-expanded', 'false'); c.removeAttribute('aria-activedescendant'); attiva = -1; if (freccia) freccia.setAttribute('aria-expanded', 'false'); }
    function evidenzia(i) {
      var opz = $$('[role=option]', lista);
      opz.forEach(function (o, k) { o.setAttribute('aria-selected', k === i ? 'true' : 'false'); });
      attiva = i;
      if (i >= 0) { c.setAttribute('aria-activedescendant', opz[i].id); opz[i].scrollIntoView({ block: 'nearest' }); }
      else c.removeAttribute('aria-activedescendant');
    }
    // alla scelta, oltre al change, un evento con la voce scelta: chi compone (indirizzo, ricerca) non deve rileggere l'elenco
    function scegli(i) {
      if (i < 0 || !trovate[i]) return; var v = trovate[i];
      c.value = typeof v === 'string' ? v : v.testo; chiudi(); c.dispatchEvent(new Event('change', { bubbles: true })); mostraCancella();
      c.dispatchEvent(new CustomEvent('autocomplete:scelta', { bubbles: true, detail: { voce: v, indice: i } }));
    }
    function filtra(elencoIntero) {
      var q = normalizza(c.value.trim());
      lista.innerHTML = ''; attiva = -1;
      if (elencoIntero) q = '';
      else if (senzaFiltro) { chiudi(); return; }   // senza filtro l'elenco si apre solo con la freccia o Freccia giù
      else if (q.length < 2) { chiudi(); stato.textContent = ''; return; }
      // Ricerca su un servizio [data-autocomplete-attesa="ms"]: la lista si apre subito con la riga «Cerco…» e l'anello,
      // poi arrivano le voci. Il lettore di schermo sente «Ricerca in corso» e poi il numero di risultati.
      if (attesa && !elencoIntero) {
        trovate = [];
        lista.innerHTML = '<li class="autocomplete-attesa" aria-hidden="true"><span class="attesa-anello"></span>' + (c.dataset.autocompleteAttesaTesto || 'Cerco…') + '</li>';
        apri(); stato.textContent = 'Ricerca in corso';
        clearTimeout(timerAttesa); timerAttesa = setTimeout(function () { disegna(q); }, attesa);
        return;
      }
      disegna(q);
    }
    function disegna(q) {
      lista.innerHTML = ''; attiva = -1;
      // voci semplici (stringhe) o ricche ({ testo, dettaglio }): si cerca su tutte e due le righe, si evidenzia il titolo
      var T = function (v) { return typeof v === 'string' ? v : v.testo; }, D = function (v) { return typeof v === 'string' ? '' : (v.dettaglio || ''); };
      trovate = q ? voci.filter(function (v) { return normalizza(T(v)).indexOf(q) === 0; })
        .concat(voci.filter(function (v) { var n = normalizza(T(v)); return n.indexOf(q) > 0 || (n.indexOf(q) < 0 && normalizza(D(v)).replace(/\s/g, '').indexOf(q.replace(/\s/g, '')) >= 0); })).slice(0, max) : voci.slice();
      trovate.forEach(function (v, k) {
        var li = document.createElement('li'); li.id = lista.id + '-' + k; li.setAttribute('role', 'option'); li.setAttribute('aria-selected', 'false');
        var tt = T(v), n = normalizza(tt), p = q && n.indexOf(q) >= 0 ? n.indexOf(q) : 0, lq = q && n.indexOf(q) >= 0 ? q.length : 0;
        li.innerHTML = '';
        var dove = li;
        if (D(v)) { li.className = 'autocomplete-ricca'; dove = document.createElement('span'); dove.className = 'tendina-titolo'; li.appendChild(dove); }
        dove.appendChild(document.createTextNode(tt.slice(0, p)));
        var b = document.createElement('mark'); b.textContent = tt.slice(p, p + lq); dove.appendChild(b);
        dove.appendChild(document.createTextNode(tt.slice(p + lq)));
        if (D(v)) { var d = document.createElement('span'); d.className = 'tendina-dettaglio'; d.textContent = D(v); li.appendChild(d); }
        li.addEventListener('mousedown', function (e) { e.preventDefault(); });   // il focus resta nel campo
        li.addEventListener('click', function () { scegli(k); });
        lista.appendChild(li);
      });
      if (!trovate.length) {
        var vuoto = document.createElement('li'); vuoto.className = 'autocomplete-vuoto'; vuoto.textContent = 'Nessun risultato'; lista.appendChild(vuoto);
      }
      apri();
      clearTimeout(timer);
      timer = setTimeout(function () { stato.textContent = trovate.length ? trovate.length + (trovate.length === 1 ? ' risultato' : ' risultati') + ', usa le frecce per sceglierlo' : 'Nessun risultato'; }, 500);
    }
    c.addEventListener('input', function () { filtra(); mostraCancella(); });
    c.addEventListener('keydown', function (e) {
      var n = trovate.length;
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        if (lista.hidden) { filtra(tutte && (senzaFiltro || normalizza(c.value.trim()).length < 2)); n = trovate.length; if (e.altKey) return; }
        if (n) evidenzia(attiva < n - 1 ? attiva + 1 : 0);
      }
      else if (e.key === 'ArrowUp') { e.preventDefault(); if (n) evidenzia(attiva > 0 ? attiva - 1 : n - 1); }
      else if (e.key === 'Enter') { if (!lista.hidden && attiva >= 0) { e.preventDefault(); scegli(attiva); } else if (!lista.hidden) chiudi(); }   // Invio senza voce scelta: l'elenco si chiude e il modulo fa il suo
      else if (e.key === 'Escape') { if (!lista.hidden) { e.preventDefault(); chiudi(); } else if (c.value) { e.preventDefault(); c.value = ''; mostraCancella(); } }
      else if (e.key === 'Tab') { chiudi(); }
    });
    c.addEventListener('blur', function () { clearTimeout(timerAttesa); setTimeout(chiudi, 150); });
    // la freccia in coda (campi misti): apre l'elenco intero; non è una fermata di Tab, il focus resta nel campo
    var freccia = c.closest('.form-group').querySelector('[data-apri-elenco]');
    if (freccia) {
      freccia.setAttribute('aria-controls', lista.id); freccia.setAttribute('aria-expanded', 'false');
      freccia.addEventListener('mousedown', function (e) { e.preventDefault(); });
      freccia.addEventListener('click', function () {
        if (lista.hidden) filtra(true); else chiudi();
        fuocoSenzaAnello(c);
      });
    }
    // «cancella»: compare quando il campo ha un valore
    var canc = c.closest('.form-group').querySelector('[data-cancella]');
    function mostraCancella() { if (canc) canc.hidden = !c.value; }
    if (canc) canc.addEventListener('click', function () { c.value = ''; mostraCancella(); chiudi(); c.focus(); annuncia('Campo svuotato'); });
    mostraCancella();
  }

  /* ------------------------------------------------------------------------
     Calendario (W3C APG «Date Picker Dialog»). Il campo resta scrivibile
     (gg/mm/aaaa): il calendario è un aiuto, non l'unico modo. Date escluse e
     date consigliate dagli attributi del campo:
       data-calendario="AAAA-MM-GG/AAAA-MM-GG"  primo e ultimo giorno ammessi
       data-esclusi-giorni="0,6"                 giorni della settimana chiusi (0 = domenica)
       data-escluse="AAAA-MM-GG,…"               date chiuse
       data-consigliate="AAAA-MM-GG,…"           date con più disponibilità
     Tastiera: frecce (giorno, settimana), Home/Fine (inizio/fine settimana),
     PagSu/PagGiù (mese), Maiusc+PagSu/PagGiù (anno), Invio o Spazio sceglie,
     Esc chiude e riporta il focus al campo. Si apre toccando il campo (l'icona
     in testa non è un bottone) o con Freccia giù.
     ------------------------------------------------------------------------ */
  var MESI = ['gennaio', 'febbraio', 'marzo', 'aprile', 'maggio', 'giugno', 'luglio', 'agosto', 'settembre', 'ottobre', 'novembre', 'dicembre'];
  var GIORNI = ['lunedì', 'martedì', 'mercoledì', 'giovedì', 'venerdì', 'sabato', 'domenica'];
  function iso(d) { return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2); }
  function daIso(s) { var p = s.split('-'); return new Date(+p[0], +p[1] - 1, +p[2]); }
  function leggiData(v) {
    var m = /^(\d{1,2})[\/\s.-](\d{1,2})[\/\s.-](\d{4})$/.exec((v || '').trim()); if (!m) return null;
    var d = new Date(+m[3], +m[2] - 1, +m[1]);
    return d.getDate() === +m[1] && d.getMonth() === +m[2] - 1 ? d : null;
  }
  function scriviData(d) { return ('0' + d.getDate()).slice(-2) + '/' + ('0' + (d.getMonth() + 1)).slice(-2) + '/' + d.getFullYear(); }
  function lunga(d) { return GIORNI[(d.getDay() + 6) % 7] + ' ' + d.getDate() + ' ' + MESI[d.getMonth()] + ' ' + d.getFullYear(); }
  function regole(c) {
    var r = (c.dataset.calendario || '').split('/');
    return {
      min: r[0] ? daIso(r[0]) : null, max: r[1] ? daIso(r[1]) : null,
      giorni: (c.dataset.esclusiGiorni || '').split(',').filter(Boolean).map(Number),
      escluse: (c.dataset.escluse || '').split(',').filter(Boolean),
      consigliate: (c.dataset.consigliate || '').split(',').filter(Boolean)
    };
  }
  function dataEsclusa(c, d) {
    var r = regole(c);
    if (r.min && d < r.min) return 'Scegli una data dal ' + lunga(r.min);
    if (r.max && d > r.max) return 'Scegli una data entro il ' + lunga(r.max);
    if (r.giorni.indexOf(d.getDay()) >= 0 || r.escluse.indexOf(iso(d)) >= 0) return 'Il ' + lunga(d) + ' non è disponibile: scegli un altro giorno';
    return '';
  }
  function iniziaCalendario(c) {
    /* Si apre dal CAMPO: l'icona in testa dice che è una data e non si clicca (regola dei campi, 02/10). Col mouse o
       col dito basta toccare il box; da tastiera Freccia giù o Alt+Freccia giù (come il selettore di sistema), e il
       suggerimento è nella nota per i lettori di schermo. Il campo resta scrivibile: chiudendo, il focus torna lì. */
    var box = c.closest('.input-group'), daMouse = false;
    var r = regole(c);
    var dlg = document.createElement('div');
    dlg.className = 'calendario'; dlg.setAttribute('role', 'dialog'); dlg.setAttribute('aria-modal', 'true'); dlg.hidden = true;
    var titoloId = id('cal-titolo');
    dlg.setAttribute('aria-labelledby', titoloId);
    dlg.innerHTML =
      '<div class="calendario-testa">' +
        '<button type="button" class="calendario-nav" data-mese="-1" aria-label="Mese precedente"><svg aria-hidden="true" focusable="false"><use href="' + SPRITE + '#008b-navigate-before-m"></use></svg></button>' +
        '<h2 class="calendario-titolo" id="' + titoloId + '" aria-live="polite"></h2>' +
        '<button type="button" class="calendario-nav" data-mese="1" aria-label="Mese successivo"><svg aria-hidden="true" focusable="false"><use href="' + SPRITE + '#008a-navigate-next-m"></use></svg></button>' +
      '</div>' +
      '<table class="calendario-griglia" role="grid" aria-labelledby="' + titoloId + '"><thead><tr>' +
        GIORNI.map(function (g) { return '<th scope="col" abbr="' + g + '">' + g.slice(0, 2) + '</th>'; }).join('') +
      '</tr></thead><tbody></tbody></table>' +
      (r.consigliate.length ? '<p class="calendario-legenda"><span class="calendario-punto" aria-hidden="true"></span>Più disponibilità</p>' : '') +
      '<div class="calendario-piede"><button type="button" class="btn btn-xs btn-secondary" data-chiudi>Annulla</button></div>';
    c.closest('.form-group').appendChild(dlg);
    c.closest('.form-group').classList.add('form-group-calendario');
    var corpo = dlg.querySelector('tbody'), titolo = dlg.querySelector('.calendario-titolo');
    var fuoco;   // la data col focus
    function chiusa(d) { return (r.min && d < r.min) || (r.max && d > r.max) || r.giorni.indexOf(d.getDay()) >= 0 || r.escluse.indexOf(iso(d)) >= 0; }
    function disegna() {
      var a = fuoco.getFullYear(), m = fuoco.getMonth();
      titolo.textContent = MESI[m].charAt(0).toUpperCase() + MESI[m].slice(1) + ' ' + a;
      var primo = new Date(a, m, 1), inizio = (primo.getDay() + 6) % 7, giorni = new Date(a, m + 1, 0).getDate();
      var scelta = leggiData(c.value), html = '', k = 0, oggi = iso(new Date());
      for (var riga = 0; riga < 6 && k < inizio + giorni; riga++) {
        html += '<tr>';
        for (var col = 0; col < 7; col++, k++) {
          var g = k - inizio + 1;
          if (g < 1 || g > giorni) { html += '<td></td>'; continue; }
          var d = new Date(a, m, g), s = iso(d), cl = ['calendario-giorno'], extra = '';
          if (chiusa(d)) { cl.push('is-chiusa'); extra += ' aria-disabled="true"'; }
          if (r.consigliate.indexOf(s) >= 0) { cl.push('is-consigliata'); }
          if (s === oggi) { cl.push('is-oggi'); extra += ' aria-current="date"'; }
          var sel = scelta && iso(scelta) === s;
          html += '<td role="gridcell" aria-selected="' + (sel ? 'true' : 'false') + '"><button type="button" class="' + cl.join(' ') + '" data-data="' + s + '" tabindex="' + (s === iso(fuoco) ? '0' : '-1') + '"' + extra +
            ' aria-label="' + lunga(d) + (r.consigliate.indexOf(s) >= 0 ? ', più disponibilità' : '') + (chiusa(d) ? ', non disponibile' : '') + '">' + g + '</button></td>';
        }
        html += '</tr>';
      }
      corpo.innerHTML = html;
      dlg.querySelector('[data-mese="-1"]').disabled = !!(r.min && new Date(a, m, 0) < r.min);
      dlg.querySelector('[data-mese="1"]').disabled = !!(r.max && new Date(a, m + 1, 1) > r.max);
    }
    function vai(d) {
      if (r.min && d < r.min) d = new Date(r.min); if (r.max && d > r.max) d = new Date(r.max);
      var cambiaMese = d.getMonth() !== fuoco.getMonth() || d.getFullYear() !== fuoco.getFullYear();
      fuoco = d; if (cambiaMese) disegna(); else $$('[data-data]', corpo).forEach(function (b) { b.tabIndex = b.dataset.data === iso(d) ? 0 : -1; });
      var b = corpo.querySelector('[data-data="' + iso(d) + '"]'); if (b) b.focus();
    }
    function apri() {
      fuoco = leggiData(c.value) || (r.min && r.min > new Date() ? new Date(r.min) : new Date());
      if (r.max && fuoco > r.max) fuoco = new Date(r.max);
      disegna(); dlg.hidden = false;
      var b = corpo.querySelector('[data-data="' + iso(fuoco) + '"]'); if (b) b.focus();
      document.addEventListener('mousedown', fuori, true);
    }
    function chiudi(rimetti) {
      dlg.hidden = true;
      document.removeEventListener('mousedown', fuori, true);
      if (rimetti !== false) { if (daMouse) fuocoSenzaAnello(c); else c.focus(); }
    }
    function fuori(e) { if (!dlg.contains(e.target) && !box.contains(e.target)) chiudi(false); }
    function scegli(s) {
      var d = daIso(s); if (chiusa(d)) { annuncia(lunga(d) + ' non è disponibile'); return; }
      c.value = scriviData(d); c.dispatchEvent(new Event('change', { bubbles: true })); chiudi();
      c.closest('.form-group').classList.contains('has-error') && togliErrore(c);
      annuncia('Scelto ' + lunga(d));
    }
    box.addEventListener('click', function () { if (c.disabled || c.readOnly) return; daMouse = true; if (dlg.hidden) apri(); });
    c.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowDown' && dlg.hidden && !c.disabled && !c.readOnly) { e.preventDefault(); daMouse = false; apri(); }
    });
    dlg.addEventListener('click', function (e) {
      var g = e.target.closest('[data-data]'), n = e.target.closest('[data-mese]');
      if (g) scegli(g.dataset.data);
      else if (n && !n.disabled) { var d = new Date(fuoco.getFullYear(), fuoco.getMonth() + +n.dataset.mese, 1); fuoco = d; disegna(); n.focus(); }
      else if (e.target.closest('[data-chiudi]')) chiudi();
    });
    dlg.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') { e.preventDefault(); chiudi(); return; }
      if (e.key === 'Tab') {   // il focus resta nel dialogo
        var f = $$('button:not([disabled])', dlg).filter(function (b) { return b.tabIndex !== -1; });
        var i = f.indexOf(document.activeElement);
        if (e.shiftKey && i === 0) { e.preventDefault(); f[f.length - 1].focus(); }
        else if (!e.shiftKey && i === f.length - 1) { e.preventDefault(); f[0].focus(); }
        return;
      }
      if (!e.target.dataset.data) return;
      var d = new Date(fuoco), k = e.key;
      if (k === 'ArrowLeft') d.setDate(d.getDate() - 1);
      else if (k === 'ArrowRight') d.setDate(d.getDate() + 1);
      else if (k === 'ArrowUp') d.setDate(d.getDate() - 7);
      else if (k === 'ArrowDown') d.setDate(d.getDate() + 7);
      else if (k === 'Home') d.setDate(d.getDate() - (d.getDay() + 6) % 7);
      else if (k === 'End') d.setDate(d.getDate() + 6 - (d.getDay() + 6) % 7);
      else if (k === 'PageUp') { var g = d.getDate(); d.setDate(1); d.setMonth(d.getMonth() - (e.shiftKey ? 12 : 1)); d.setDate(Math.min(g, new Date(d.getFullYear(), d.getMonth() + 1, 0).getDate())); }
      else if (k === 'PageDown') { var g2 = d.getDate(); d.setDate(1); d.setMonth(d.getMonth() + (e.shiftKey ? 12 : 1)); d.setDate(Math.min(g2, new Date(d.getFullYear(), d.getMonth() + 1, 0).getDate())); }
      else if (k === 'Enter' || k === ' ') { e.preventDefault(); scegli(e.target.dataset.data); return; }
      else return;
      e.preventDefault(); vai(d);
    });
  }

  /* ------------------------------------------------------------------------
     Orario [data-orario="08:30-19:00/15"], come il calendario: il campo apre un pannello con gli orari (mattina e
     pomeriggio, a passo fisso), [data-orari-esclusi] barrati e non sceglibili. Frecce fra gli orari (su e giù di una
     riga da 4), Home/Fine, Invio o Spazio sceglie, Esc chiude e torna al campo. Il campo resta scrivibile in 24 ore:
     i due punti li mette il campo; all'uscita si controlla che l'orario esista, stia nell'apertura e sul passo.
     ------------------------------------------------------------------------ */
  function iniziaOrario(c) {
    var box = c.closest('.input-group'), daMouse = false;
    var m = /^(\d{2}):(\d{2})-(\d{2}):(\d{2})\/(\d+)$/.exec(c.dataset.orario); if (!m) return;
    var da = +m[1] * 60 + +m[2], a = +m[3] * 60 + +m[4], passo = +m[5];
    var esclusi = (c.dataset.orariEsclusi || '').split(',').filter(Boolean);
    var hhmm = function (t) { return String(Math.floor(t / 60)).padStart(2, '0') + ':' + String(t % 60).padStart(2, '0'); };
    var orari = []; for (var t = da; t <= a; t += passo) orari.push(hhmm(t));
    var pieno = function (o) { return esclusi.indexOf(o) >= 0; };
    var dlg = document.createElement('div'), titoloId = id('orario-titolo');
    dlg.className = 'calendario orario'; dlg.setAttribute('role', 'dialog'); dlg.setAttribute('aria-modal', 'true'); dlg.setAttribute('aria-labelledby', titoloId); dlg.hidden = true;
    var gruppo = function (nome, lista) {
      return '<p class="orario-gruppo">' + nome + '</p><div class="orario-griglia" role="group" aria-label="' + nome + '">' + lista.map(function (o) {
        return '<button type="button" class="orario-ora' + (pieno(o) ? ' is-chiusa' : '') + '" data-ora="' + o + '" tabindex="-1"' +
          (pieno(o) ? ' aria-disabled="true" aria-label="' + o + ', non disponibile"' : '') + '>' + o + '</button>';
      }).join('') + '</div>';
    };
    dlg.innerHTML = '<h2 class="calendario-titolo" id="' + titoloId + '">Orari disponibili</h2>' +
      gruppo('Mattina', orari.filter(function (o) { return o < '13:00'; })) + gruppo('Pomeriggio', orari.filter(function (o) { return o >= '13:00'; })) +
      '<div class="calendario-piede"><button type="button" class="btn btn-xs btn-secondary" data-chiudi>Annulla</button></div>';
    c.closest('.form-group').appendChild(dlg); c.closest('.form-group').classList.add('form-group-calendario');
    var bottoni = $$('[data-ora]', dlg);
    function segna() { bottoni.forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.ora === c.value ? 'true' : 'false'); }); }
    function vai(i) { i = Math.max(0, Math.min(bottoni.length - 1, i)); bottoni.forEach(function (b, k) { b.tabIndex = k === i ? 0 : -1; }); bottoni[i].focus(); }
    function apri() {
      segna(); dlg.hidden = false;
      var i = orari.indexOf(c.value); if (i < 0) i = orari.findIndex(function (o) { return !pieno(o); });
      vai(i); document.addEventListener('mousedown', fuori, true);
    }
    function chiudi(rimetti) {
      dlg.hidden = true; document.removeEventListener('mousedown', fuori, true);
      if (rimetti !== false) { if (daMouse) fuocoSenzaAnello(c); else c.focus(); }
    }
    function fuori(e) { if (!dlg.contains(e.target) && !box.contains(e.target)) chiudi(false); }
    function scegli(o) {
      if (pieno(o)) { annuncia(o + ' non è disponibile'); return; }
      c.value = o; togliErrore(c); c.dispatchEvent(new Event('change', { bubbles: true })); chiudi(); annuncia('Scelto ' + o);
    }
    box.addEventListener('click', function () { if (c.disabled || c.readOnly) return; daMouse = true; if (dlg.hidden) apri(); });
    c.addEventListener('keydown', function (e) { if (e.key === 'ArrowDown' && dlg.hidden && !c.disabled && !c.readOnly) { e.preventDefault(); daMouse = false; apri(); } });
    dlg.addEventListener('click', function (e) {
      var b = e.target.closest('[data-ora]'); if (b) scegli(b.dataset.ora); else if (e.target.closest('[data-chiudi]')) chiudi();
    });
    dlg.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') { e.preventDefault(); chiudi(); return; }
      if (e.key === 'Tab') {   // il focus resta nel pannello: orario attivo e «Annulla»
        var f = [bottoni.filter(function (b) { return b.tabIndex === 0; })[0], dlg.querySelector('[data-chiudi]')];
        e.preventDefault(); f[f.indexOf(document.activeElement) === 0 ? 1 : 0].focus(); return;
      }
      var i = bottoni.indexOf(e.target); if (i < 0) return;
      var k = e.key;
      if (k === 'ArrowRight') vai(i + 1); else if (k === 'ArrowLeft') vai(i - 1);
      else if (k === 'ArrowDown') vai(i + 4); else if (k === 'ArrowUp') vai(i - 4);
      else if (k === 'Home') vai(0); else if (k === 'End') vai(bottoni.length - 1);
      else if (k === 'Enter' || k === ' ') scegli(e.target.dataset.ora);
      else return;
      e.preventDefault();
    });
    // scrittura: i due punti li mette il campo; il controllo all'uscita
    c.addEventListener('input', function (e) {
      if (e.inputType && e.inputType.indexOf('delete') === 0) return;
      var n = c.value.replace(/\D/g, '').slice(0, 4), v = n.length > 2 ? n.slice(0, 2) + ':' + n.slice(2) : n;
      if (n.length === 2) v += ':';
      if (v !== c.value) c.value = v;
      if (c.getAttribute('aria-invalid')) togliErrore(c);
    });
    c.addEventListener('change', function () {
      if (!c.value) return;
      var mm = /^(\d{2}):(\d{2})$/.exec(c.value), t2 = mm ? +mm[1] * 60 + +mm[2] : -1;
      var msg = !mm || +mm[1] > 23 || +mm[2] > 59 ? 'Scrivi un orario come 10:30'
        : t2 < da || t2 > a ? 'Scegli un orario fra le ' + hhmm(da) + ' e le ' + hhmm(a)
        : (t2 - da) % passo ? 'Scegli un orario ogni ' + passo + ' minuti, come ' + hhmm(t2 - (t2 - da) % passo)
        : pieno(c.value) ? 'Alle ' + c.value + ' è già pieno: scegli un altro orario' : null;
      if (msg) mettiErrore(c, msg); else togliErrore(c);
    });
  }

  /* ------------------------------------------------------------------------
     Caricamento di più file [data-carica-multiplo]: area di trascinamento + «Scegli i file», e un box per file sotto
     (nome, peso, barra mentre carica, esito, cestino). Controlli al momento dell'aggiunta: formato (accept del campo),
     peso [data-max-mb], numero [data-max-file]. Qui il caricamento è simulato; in produzione la barra segue
     l'avanzamento vero della richiesta. Ogni passaggio si annuncia ai lettori di schermo.
     ------------------------------------------------------------------------ */
  function iniziaCaricaMultiplo(fs) {
    var inp = fs.querySelector('input[type=file]'), zona = fs.querySelector('.dragging-upload-percentage'), lista = fs.querySelector('.lista-allegati');
    var maxFile = +fs.dataset.maxFile || 10, maxMb = +fs.dataset.maxMb || 5;
    var ammessi = (inp.getAttribute('accept') || '').split(',').map(function (x) { return x.trim().toLowerCase(); }).filter(Boolean);
    var peso = function (kb) { return kb < 1024 ? Math.max(1, Math.round(kb)) + ' kB' : (kb / 1024).toFixed(1).replace('.', ',') + ' MB'; };
    var lenti = !window.matchMedia || !matchMedia('(prefers-reduced-motion: reduce)').matches;
    function conta() { return $$('.allegato:not(.is-errore)', lista).length; }
    function voce(nome, kb, errore) {
      var li = document.createElement('li'); li.className = 'allegato'; var idI = id('allegato-info');
      li.innerHTML = '<span class="icon allegato-tipo" aria-hidden="true"><svg focusable="false"><use href="' + SPRITE + '#076a-description-m"></use></svg></span>' +
        '<span class="allegato-testi"><span class="allegato-nome"></span><span class="allegato-info" id="' + idI + '"></span>' +
        '<span class="allegato-barra" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0"><span></span></span></span>' +
        '<button type="button" class="btn btn-addon allegato-togli" aria-describedby="' + idI + '"><span class="icon" aria-hidden="true"><svg focusable="false"><use href="' + SPRITE + '#036a-delete-m"></use></svg></span></button>';
      li.querySelector('.allegato-nome').textContent = nome;
      li.querySelector('.allegato-barra').setAttribute('aria-label', 'Caricamento di ' + nome);
      li.querySelector('.allegato-togli').setAttribute('aria-label', 'Togli ' + nome);
      var info = li.querySelector('.allegato-info'), barra = li.querySelector('.allegato-barra'), riempi = barra.firstChild;
      lista.appendChild(li);
      if (errore) { li.classList.add('is-errore'); info.textContent = errore; barra.remove(); return li; }
      li.classList.add('is-carica'); info.textContent = peso(kb) + ' · caricamento 0%';
      var p = 0, t = setInterval(function () {
        p = Math.min(100, p + 10); riempi.style.width = p + '%'; barra.setAttribute('aria-valuenow', p); info.textContent = peso(kb) + ' · caricamento ' + p + '%';
        if (p === 100) { clearInterval(t); li.classList.remove('is-carica'); li.classList.add('is-fatto'); barra.remove(); info.textContent = peso(kb) + ' · caricato'; annuncia(nome + ' caricato'); }
      }, lenti ? 80 : 1);
      li._ferma = function () { clearInterval(t); };
      return li;
    }
    function aggiungi(files) {
      var aggiunti = 0;
      Array.prototype.forEach.call(files, function (f) {
        var est = '.' + (f.name.split('.').pop() || '').toLowerCase(), kb = f.size / 1024;
        if (ammessi.length && ammessi.indexOf(est) < 0) voce(f.name, kb, 'Formato non accettato: usa PDF, JPG o PNG');
        else if (kb > maxMb * 1024) voce(f.name, kb, 'Pesa ' + peso(kb) + ': il massimo è ' + maxMb + ' MB');
        else if (conta() >= maxFile) voce(f.name, kb, 'Hai già ' + maxFile + ' file: togline uno per aggiungerlo');
        else { voce(f.name, kb); aggiunti++; }
      });
      var err = files.length - aggiunti;
      annuncia((aggiunti ? (aggiunti === 1 ? '1 file in caricamento' : aggiunti + ' file in caricamento') : '') + (err ? (aggiunti ? '; ' : '') + (err === 1 ? '1 file non aggiunto' : err + ' file non aggiunti') : ''));
    }
    fs.querySelector('[data-scegli-file]').addEventListener('click', function () { inp.click(); });
    // svuotato al passo dopo: il JS del kit legge files[0] sullo stesso evento, e svuotandolo subito andrebbe in errore
    inp.addEventListener('change', function () { if (inp.files.length) aggiungi(inp.files); setTimeout(function () { inp.value = ''; }, 0); });
    ['dragenter', 'dragover'].forEach(function (ev) { zona.addEventListener(ev, function (e) { e.preventDefault(); zona.classList.add('is-sopra'); }); });
    ['dragleave', 'drop'].forEach(function (ev) { zona.addEventListener(ev, function (e) { e.preventDefault(); if (ev === 'drop' || !zona.contains(e.relatedTarget)) zona.classList.remove('is-sopra'); }); });
    zona.addEventListener('drop', function (e) { if (e.dataTransfer && e.dataTransfer.files.length) aggiungi(e.dataTransfer.files); });
    lista.addEventListener('click', function (e) {
      var b = e.target.closest('.allegato-togli'); if (!b) return;
      var li = b.closest('.allegato'), nome = li.querySelector('.allegato-nome').textContent, dopo = li.nextElementSibling || li.previousElementSibling;
      if (li._ferma) li._ferma(); li.remove(); annuncia(nome + ' tolto');
      // il focus non si perde: va al cestino accanto, o al bottone se la lista è vuota
      (dopo ? dopo.querySelector('.allegato-togli') : fs.querySelector('[data-scegli-file]')).focus();
    });
    // file di esempio della pagina di prova (già caricati o già scartati)
    try { JSON.parse(lista.dataset.fileDemo || '[]').forEach(function (f) { var li = voce(f.nome, f.kb, f.errore); if (!f.errore) { li._ferma(); li.classList.remove('is-carica'); li.classList.add('is-fatto'); var b = li.querySelector('.allegato-barra'); if (b) b.remove(); li.querySelector('.allegato-info').textContent = peso(f.kb) + ' · caricato'; } }); } catch (x) { /* niente esempi */ }
  }

  /* ------------------------------------------------------------------------
     Codice a caselle: una cifra per casella, il focus avanza da solo, Canc
     torna indietro, le frecce si muovono, incollare 6 cifre riempie tutto.
     L'SMS del telefono arriva sulla prima casella (autocomplete one-time-code)
     e viene distribuito come un incolla.
     ------------------------------------------------------------------------ */
  function iniziaOtp(g) {
    var c = $$('input', g);
    function distribuisci(da, testo) {
      var cifre = testo.replace(/\D/g, '').split('');
      for (var i = da; i < c.length && cifre.length; i++) c[i].value = cifre.shift();
      var dopo = c.filter(function (x) { return !x.value; })[0] || c[c.length - 1]; fuocoSenzaAnello(dopo);
    }
    c.forEach(function (x, i) {
      x.addEventListener('input', function () {
        if (x.value.length > 1) { var v = x.value; x.value = ''; distribuisci(i, v); return; }
        x.value = x.value.replace(/\D/g, '');
        if (x.value && c[i + 1]) fuocoSenzaAnello(c[i + 1]);
      });
      x.addEventListener('keydown', function (e) {
        if (e.key === 'Backspace' && !x.value && c[i - 1]) { e.preventDefault(); c[i - 1].value = ''; fuocoSenzaAnello(c[i - 1]); }
        else if (e.key === 'ArrowLeft' && c[i - 1]) { e.preventDefault(); c[i - 1].focus(); }
        else if (e.key === 'ArrowRight' && c[i + 1]) { e.preventDefault(); c[i + 1].focus(); }
      });
      x.addEventListener('paste', function (e) {
        var t = (e.clipboardData || window.clipboardData).getData('text'); if (!t) return;
        e.preventDefault(); distribuisci(i, t);
      });
      x.addEventListener('focus', function () { x.select(); });
    });
  }

  /* ------------------------------------------------------------------------
     Codice sconto: «Applica» verifica (qui contro data-codici-validi; in
     produzione è una chiamata al servizio), annuncia l'esito, e diventa
     «Rimuovi». Il campo si blocca in sola lettura finché il codice è applicato.
     ------------------------------------------------------------------------ */
  /* Codice sconto [data-codice-sconto]. Applicato, il campo si CONGELA con la grammatica del kit per i valori che non
     si modificano: niente box (un box promette un campo che si scrive), etichetta .label-like, valore .form-control-static,
     esito verde e «Rimuovi» accanto al valore. «Rimuovi» riporta il campo, vuoto, col focus dentro. Il valore resta
     nell'input (nascosto) e parte col modulo. */
  function iniziaSconto(b) {
    var c = document.getElementById(b.getAttribute('aria-controls')), g = c.closest('.form-group');
    var nota = document.getElementById(b.dataset.codiceSconto);
    var testoNota = nota ? nota.textContent : '';
    var validi = (b.dataset.codiciValidi || '').split(',');
    var etichetta = g.querySelector('label.control-label'), box = c.closest('.input-group'), congelati = [];
    function congela(codice, esito) {
      var idE = id('sconto-etichetta'), idV = id('sconto-valore'), idS = id('sconto-esito');
      var lab = document.createElement('span'); lab.className = 'label-like'; lab.id = idE;
      lab.innerHTML = '<img class="label-like-stato" src="' + ICONE.valido + '" alt="Valido:"> ';
      lab.appendChild(document.createTextNode(etichetta.textContent.trim()));
      var val = document.createElement('p'); val.className = 'form-control-static sconto-applicato'; val.id = idV;
      val.setAttribute('aria-describedby', idE + ' ' + idS);
      var testo = document.createElement('span'); testo.className = 'sconto-codice'; testo.textContent = codice;
      var rimuovi = document.createElement('button'); rimuovi.type = 'button'; rimuovi.className = 'btn-addon-text sconto-rimuovi';
      rimuovi.textContent = 'Rimuovi'; rimuovi.setAttribute('aria-describedby', idE + ' ' + idV);
      val.appendChild(testo); val.appendChild(rimuovi);
      var es = document.createElement('span'); es.className = 'help-block help-block-success'; es.id = idS; es.textContent = esito;
      [etichetta, box, nota].forEach(function (x) { if (x) x.classList.add('congelato-nascosto'); });
      g.classList.add('has-success', 'is-congelato');
      g.insertBefore(lab, etichetta); g.insertBefore(val, box); g.insertBefore(es, box);
      congelati = [lab, val, es];
      rimuovi.addEventListener('click', function () {
        congelati.forEach(function (x) { x.remove(); }); congelati = [];
        [etichetta, box, nota].forEach(function (x) { if (x) x.classList.remove('congelato-nascosto'); });
        g.classList.remove('has-success', 'is-congelato');
        c.value = ''; if (nota) nota.textContent = testoNota; b.textContent = 'Applica';
        c.focus(); annuncia('Sconto rimosso');
      });
      rimuovi.focus(); annuncia(esito);
    }
    b.addEventListener('click', function () {
      var v = c.value.trim().toUpperCase();
      if (!v) { mettiErrore(c, 'Scrivi il codice sconto'); c.focus(); return; }
      togliErrore(c);
      b.disabled = true; b.textContent = 'Verifica…'; g.setAttribute('aria-busy', 'true');
      if (nota) nota.textContent = 'Verifica del codice in corso';
      setTimeout(function () {
        b.disabled = false; g.removeAttribute('aria-busy'); b.textContent = 'Applica';
        if (nota) nota.textContent = testoNota || '';
        if (validi.indexOf(v) >= 0) { c.value = v; congela(v, 'Sconto del 10% applicato'); }
        else { mettiErrore(c, 'Il codice non è valido o è scaduto'); c.focus(); }
      }, 700);
    });
  }

  /* ------------------------------------------------------------------------
     Messaggio con la ×: si toglie, e il focus va al titolo della sezione
     (altrimenti resterebbe su un bottone che non c'è più).
     ------------------------------------------------------------------------ */
  document.addEventListener('click', function (e) {
    var x = e.target.closest('.box-messages-dismiss'); if (!x) return;
    var box = x.closest('.box-messages'), sezione = box.closest('.main-pills-wrap') || box.parentElement;
    var h = sezione && sezione.querySelector('h2, h3');
    box.remove();
    if (h) { if (!h.hasAttribute('tabindex')) h.setAttribute('tabindex', '-1'); h.focus(); }
    annuncia('Messaggio chiuso');
  });

  // Mostra/nascondi password: il bottone dice che cosa fa e il suo stato.
  document.addEventListener('click', function (e) {
    var b = e.target.closest('[data-mostra-password]'); if (!b) return;
    var campo = document.getElementById(b.getAttribute('data-mostra-password')); if (!campo) return;
    var mostra = campo.type === 'password';
    campo.type = mostra ? 'text' : 'password';
    b.setAttribute('aria-pressed', mostra ? 'true' : 'false');
    var u = b.querySelector('use');
    if (u) {   // variante con l'icona: il nome resta «Mostra la password», cambia lo stato e l'occhio
      var h = (u.getAttribute('href') || '').replace(/#.*$/, '') + (mostra ? '#016a-visibility-off-m' : '#016b-visibility-on-m');
      u.setAttribute('href', h); u.setAttribute('xlink:href', h);
    } else b.textContent = mostra ? 'Nascondi' : 'Mostra';
  });

  // Importo con i centesimi in un campo solo: all'uscita due decimali («21» → «21,00»).
  document.addEventListener('focusout', function (e) {
    var c = e.target;
    if (!c.matches || !c.matches('input[data-decimali]')) return;
    var v = c.value.trim().replace(/\./g, ',');
    if (!/^\d+(,\d{0,2})?$/.test(v)) return;
    var p = v.split(','), d = parseInt(c.getAttribute('data-decimali'), 10) || 2;
    c.value = p[0] + ',' + ((p[1] || '') + '00').slice(0, d);
  });

  /* Data di sistema: il kit nasconde il pulsante del selettore (core.css:5098). L'icona del calendario sta in testa
     ed è solo un'indicazione: il clic in qualunque punto del box (icona compresa) apre il selettore dove il browser
     lo consente. */
  document.addEventListener('click', function (e) {
    var g = e.target.closest && e.target.closest('.form-group-boxed > .input-group');
    var c = g ? g.querySelector('input[type=date], input[type=time]') : null;
    if (!c || c.disabled || c.readOnly || typeof c.showPicker !== 'function') return;
    try { c.showPicker(); } catch (err) { /* in un iframe di un altro dominio il browser lo rifiuta: resta l'icona */ }
  });

  // Un esito valido vale per il valore verificato: se il valore cambia, conferma verde e icona si tolgono.
  document.addEventListener('input', function (e) {
    var c = e.target;
    if (!c.matches || !c.matches('.form-group-boxed .form-control') || c.readOnly || c.hasAttribute('data-iban')) return;   // l'IBAN governa da sé il proprio esito
    var g = c.closest('.form-group');
    if (g && g.classList.contains('has-success')) togliValido(c);
  });

  /* ------------------------------------------------------------------------
     Selettore che si chiude sulla risposta (M17 + M22): fieldset[data-chiudi-risposta]
     con le chip a scelta unica. Si chiude al clic, al tocco o con Spazio; le frecce
     spostano e selezionano come in ogni gruppo di radio ma NON chiudono (W3C APG
     Radio Group: altrimenti la prima freccia chiuderebbe la domanda). Chiusa, resta
     la chip scelta con la × («Annulla risposta: …») e compare la domanda indicata da
     data-dipende. La × riapre: opzioni senza scelta, domanda dipendente nascosta e
     svuotata, focus sulla prima opzione.
     ------------------------------------------------------------------------ */
  function iniziaRisposta(fs) {
    var radios = $$('input[type=radio]', fs), cont = fs.querySelector('.container-switch'), frecce = false;
    var lg = fs.querySelector('legend');
    var r = document.createElement('div'); r.className = 'risposta-chiusa'; r.hidden = true;
    r.innerHTML = '<span class="risposta-testo"></span><button type="button" class="risposta-annulla">' +
      '<svg aria-hidden="true" focusable="false"><use href="' + SPRITE + '#009a-close-m"></use></svg></button>';
    cont.insertAdjacentElement('afterend', r);
    var testo = r.querySelector('.risposta-testo'), x = r.querySelector('.risposta-annulla');
    function dipendente() { return fs.dataset.dipende ? document.getElementById(fs.dataset.dipende) : null; }
    function chiudi(radio, daMouse) {
      var etich = radio.closest('label').querySelector('.lever').textContent.trim();
      testo.textContent = etich; x.setAttribute('aria-label', 'Annulla risposta: ' + etich);
      cont.hidden = true; r.hidden = false;
      var d = dipendente(), nuova = '';
      if (d) { d.hidden = false; var l2 = d.querySelector('legend'); nuova = l2 ? ' Nuova domanda: ' + l2.textContent.trim() : ''; }
      if (daMouse) fuocoSenzaAnello(x); else x.focus();
      annuncia('Risposta: ' + etich + '.' + nuova);
    }
    function riapri() {
      radios.forEach(function (q) { q.checked = false; });
      r.hidden = true; cont.hidden = false;
      var d = dipendente();
      if (d) {
        d.hidden = true;
        $$('input', d).forEach(function (q) { q.checked = false; });
        $$('.risposta-chiusa', d).forEach(function (q) { q.hidden = true; });
        $$('.container-switch', d).forEach(function (q) { q.hidden = false; });
      }
      radios[0].focus();
      annuncia((lg ? lg.textContent.trim() + ': ' : '') + 'risposta annullata');
    }
    fs.addEventListener('keydown', function (e) { if (/^Arrow/.test(e.key)) frecce = true; });
    fs.addEventListener('keyup', function (e) { if (/^Arrow/.test(e.key)) frecce = false; });
    radios.forEach(function (q) {
      q.addEventListener('click', function (e) { if (frecce) return; chiudi(q, e.detail > 0); });
      // Spazio su un radio già scelto (scelto con le frecce) non genera un clic: chiude da qui
      q.addEventListener('keydown', function (e) { if (e.key === ' ' && q.checked) { e.preventDefault(); chiudi(q, false); } });
    });
    x.addEventListener('click', riapri);
  }

  /* ------------------------------------------------------------------------
     Tendina custom (W3C APG «Select-Only Combobox»): [data-tendina] è il box
     (role=combobox, tabindex=0); le voci vengono da un JSON {iso, paese, v}.
     Nel box: bandiera + valore; nell'elenco: bandiera, paese e valore. Il valore
     va al modulo con l'input nascosto accanto. Tastiera: Invio, Spazio, Freccia
     giù/su aprono; frecce, Home, Fine scorrono; scrivere salta al paese che
     comincia con quelle lettere; Invio o Spazio scelgono; Esc chiude senza
     scegliere; Tab sceglie la voce evidenziata ed esce.
     ------------------------------------------------------------------------ */
  var BANDIERE = {   // bandiere a bande, disegnate qui: 24 × 16, bordo grigio per quelle chiare
    it: ['v', '#009246', '#ffffff', '#ce2b37'], fr: ['v', '#0055a4', '#ffffff', '#ef4135'], be: ['v', '#000000', '#fdda24', '#ef3340'],
    ro: ['v', '#002b7f', '#fcd116', '#ce1126'], ie: ['v', '#169b62', '#ffffff', '#ff883e'], de: ['h', '#000000', '#dd0000', '#ffce00'],
    at: ['h', '#ed2939', '#ffffff', '#ed2939'], es: ['h', '#aa151b', '#f1bf00', '#aa151b'], pl: ['h', '#ffffff', '#dc143c'], ua: ['h', '#0057b7', '#ffd700'], ch: ['ch']
  };
  function bandiera(iso) {
    var b = BANDIERE[iso] || ['h', '#c6c6c9'], r = '';
    if (b[0] === 'ch') r = '<rect width="24" height="16" fill="#da291c"/><rect x="10" y="3" width="4" height="10" fill="#fff"/><rect x="7" y="6" width="10" height="4" fill="#fff"/>';
    else {
      var n = b.length - 1, pesi = iso === 'es' ? [1, 2, 1] : null, tot = pesi ? 4 : n, pos = 0;
      for (var k = 0; k < n; k++) {
        var p = pesi ? pesi[k] : 1;
        r += b[0] === 'v' ? '<rect x="' + (24 * pos / tot) + '" width="' + (24 * p / tot) + '" height="16" fill="' + b[k + 1] + '"/>'
          : '<rect y="' + (16 * pos / tot) + '" width="24" height="' + (16 * p / tot) + '" fill="' + b[k + 1] + '"/>';
        pos += p;
      }
    }
    return '<svg class="bandiera" viewBox="0 0 24 16" width="24" height="16" aria-hidden="true" focusable="false">' + r +
      '<rect x=".5" y=".5" width="23" height="15" fill="none" stroke="#c6c6c9"/></svg>';
  }
  var CARTE = BASE + 'app/generic/img/';   // le mini illustrazioni delle carte del kit (53 × 36, @2x)
  function iniziaTendina(t) {
    // voci: { v: valore, testo, dettaglio?, iso? (bandiera), icona? (id dello sprite), carta? (mini illustrazione
    // payments-<carta>.png del kit) }. Per i prefissi «testo» è il paese.
    var voci = JSON.parse(document.getElementById(t.dataset.tendina).textContent).map(function (v) { if (!v.testo) v.testo = v.paese || v.v; return v; });
    var mostraValore = t.dataset.tendinaMostra === 'valore';   // nel box il valore (prefisso) invece del testo
    var g = t.closest('.form-group'), nascosto = g.querySelector('input[type=hidden]');
    var lista = document.createElement('ul'); lista.id = id('tendina'); lista.className = 'autocomplete-elenco tendina-elenco';
    lista.setAttribute('role', 'listbox'); lista.setAttribute('aria-labelledby', (g.querySelector('label') || {}).id || ''); lista.hidden = true; lista.tabIndex = -1;
    function media(v) {
      if (v.iso) return bandiera(v.iso);
      if (v.icona) return '<svg class="tendina-icona" aria-hidden="true" focusable="false"><use href="' + SPRITE + '#' + v.icona + '"></use></svg>';
      if (v.carta) return '<img class="tendina-carta" alt="" src="' + CARTE + 'payments-' + v.carta + '.png" srcset="' + CARTE + 'payments-' + v.carta + '@2x.png 2x">';
      return '';
    }
    voci.forEach(function (v, k) {
      var li = document.createElement('li'); li.id = lista.id + '-' + k; li.setAttribute('role', 'option'); li.setAttribute('aria-selected', 'false');
      li.innerHTML = media(v) + '<span class="tendina-testo"><span class="tendina-titolo" id="' + li.id + '-t">' + v.testo + '</span>' +
        (v.dettaglio ? '<span class="tendina-dettaglio" id="' + li.id + '-d">' + v.dettaglio + '</span>' : '') +
        // Zenit P1: voce NON disponibile col motivo scritto (v.non: «Bloccata», «Sospesa», «Da abilitare»…). Resta
        // nell'elenco e le frecce ci passano (W3C APG: le opzioni disabilitate di un listbox restano raggiungibili),
        // aria-disabled, il motivo è un testo visibile collegato con aria-describedby; non si sceglie.
        (v.non ? '<span class="tag tag-non-disponibile" id="' + li.id + '-m">' + v.non + '</span>' : '') + '</span>' +
        (mostraValore ? '<span class="tendina-codice">' + v.v + '</span>' : (v.extra ? '<span class="tendina-codice">' + v.extra + '</span>' : ''));
      if (v.non) {
        li.setAttribute('aria-disabled', 'true'); li.classList.add('is-non-disponibile');
        li.setAttribute('aria-labelledby', li.id + '-t' + (v.dettaglio ? ' ' + li.id + '-d' : ''));
        li.setAttribute('aria-describedby', li.id + '-m');
      }
      li.addEventListener('mousedown', function (e) { e.preventDefault(); });
      li.addEventListener('click', function () { if (v.non) { evidenzia(k); nonDisponibile(k); return; } scegli(k); chiudi(); fuocoSenzaAnello(t); });
      lista.appendChild(li);
    });
    g.classList.add('form-group-autocomplete'); t.insertAdjacentElement('afterend', lista); t.setAttribute('aria-controls', lista.id);
    // tendina vuota: data-valore="" → nessuna voce scelta, nel box il segnaposto (data-segnaposto, «Scegli»)
    var vuota = t.dataset.valore === '' && !nascosto.value;
    var scelta = vuota ? -1 : Math.max(0, voci.findIndex(function (v) { return v.v === (t.dataset.valore || nascosto.value); })), attiva = Math.max(0, scelta), cerca = '', timer;
    function mostra() {
      if (scelta < 0) { t.innerHTML = '<span class="tendina-valore tendina-segnaposto">' + (t.dataset.segnaposto || 'Scegli') + '</span>'; nascosto.value = ''; return; }
      var v = voci[scelta];
      t.innerHTML = media(v) + '<span class="tendina-valore">' + (mostraValore ? v.v : (v.breve || v.testo)) + '</span>' +
        '<span class="sr-only"> ' + (mostraValore ? v.testo : (v.dettaglio || '')) + '</span>';
      nascosto.value = v.v;
      $$('[role=option]', lista).forEach(function (o, k) { o.setAttribute('aria-selected', k === scelta ? 'true' : 'false'); o.classList.toggle('is-scelta', k === scelta); });
    }
    function evidenzia(k) {
      attiva = Math.max(0, Math.min(voci.length - 1, k));
      $$('[role=option]', lista).forEach(function (o, i) { o.classList.toggle('is-attiva', i === attiva); });
      t.setAttribute('aria-activedescendant', lista.id + '-' + attiva); lista.children[attiva].scrollIntoView({ block: 'nearest' });
    }
    function apri() { lista.hidden = false; t.setAttribute('aria-expanded', 'true'); evidenzia(Math.max(0, scelta)); }
    function chiudi() { lista.hidden = true; t.setAttribute('aria-expanded', 'false'); t.removeAttribute('aria-activedescendant'); }
    function scegli(k) { scelta = k; mostra(); t.dispatchEvent(new Event('change', { bubbles: true })); }
    // una voce non disponibile non si sceglie: l'elenco resta aperto e si annuncia il motivo
    function nonDisponibile(k) { annuncia(voci[k].testo + ': non disponibile, ' + voci[k].non.charAt(0).toLowerCase() + voci[k].non.slice(1)); }
    function puoi(k) { return !voci[k].non; }
    t.addEventListener('click', function () { if (t.getAttribute('aria-disabled') === 'true') return; if (lista.hidden) apri(); else chiudi(); });
    t.addEventListener('keydown', function (e) {
      if (t.getAttribute('aria-disabled') === 'true' && e.key !== 'Tab') { e.preventDefault(); return; }
      var k = e.key, aperta = !lista.hidden;
      if (!aperta && (k === 'Enter' || k === ' ' || k === 'ArrowDown' || k === 'ArrowUp')) { e.preventDefault(); apri(); return; }
      if (aperta) {
        if (k === 'ArrowDown') { e.preventDefault(); evidenzia(attiva + 1); }
        else if (k === 'ArrowUp') { e.preventDefault(); if (e.altKey) { if (puoi(attiva)) scegli(attiva); chiudi(); } else evidenzia(attiva - 1); }
        else if (k === 'Home') { e.preventDefault(); evidenzia(0); }
        else if (k === 'End') { e.preventDefault(); evidenzia(voci.length - 1); }
        else if (k === 'Enter' || k === ' ') { e.preventDefault(); if (puoi(attiva)) { scegli(attiva); chiudi(); } else nonDisponibile(attiva); }
        else if (k === 'Escape') { e.preventDefault(); chiudi(); }
        else if (k === 'Tab') { if (puoi(attiva)) scegli(attiva); chiudi(); }   // su una voce non disponibile Tab esce senza cambiare
      }
      if (k.length === 1 && k !== ' ') {   // scrivere salta alla voce che comincia così
        cerca += normalizza(k); clearTimeout(timer); timer = setTimeout(function () { cerca = ''; }, 600);
        var i = voci.findIndex(function (v) { return normalizza(v.testo).indexOf(cerca) === 0; });
        if (i >= 0) { if (!aperta) apri(); evidenzia(i); }
      }
    });
    t.addEventListener('blur', function () { setTimeout(chiudi, 150); });
    mostra();
  }

  // Aiuto sotto il campo (W3C APG Disclosure): il link apre e chiude la spiegazione, che resta nel flusso della pagina.
  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('.aiuto-campo, .aiuto-icona'); if (!b) return;
    var t = document.getElementById(b.getAttribute('aria-controls')); if (!t) return;
    var apri = b.getAttribute('aria-expanded') !== 'true';
    b.setAttribute('aria-expanded', apri ? 'true' : 'false'); t.hidden = !apri;
  });

  /* ------------------------------------------------------------------------
     Maiuscolo sui codici (IBAN, codice fiscale, codici sconto): [data-maiuscolo]
     converte mentre si scrive, senza spostare il cursore. Il CSS da solo non basta:
     il valore inviato resterebbe minuscolo. autocapitalize="characters" nel markup
     fa partire in maiuscolo la tastiera del telefono.
     ------------------------------------------------------------------------ */
  document.addEventListener('input', function (e) {
    var c = e.target; if (!c.matches || !c.matches('input[data-maiuscolo]')) return;
    var v = c.value.toUpperCase(); if (v === c.value) return;
    var a = c.selectionStart, b = c.selectionEnd; c.value = v;
    try { c.setSelectionRange(a, b); } catch (x) { /* type che non lo consentono */ }
  }, true);

  /* ------------------------------------------------------------------------
     Feedback mentre si scrive (02/10, linea GOV.UK): aiuti sì, errori solo su un
     valore finito.
     IBAN [data-iban="IT"]: gli spazi si tolgono; la nota conta i caratteri; a IBAN
     completo il controllo delle cifre (mod 97, ISO 13616) dà subito verde o rosso.
     ------------------------------------------------------------------------ */
  var IBAN_LUNGHEZZE = { IT: 25 };   // caratteri dopo il codice del paese
  function ibanTorna(paese, resto) {
    var s = (resto.slice(2) + paese + resto.slice(0, 2)).replace(/[A-Z]/g, function (l) { return String(l.charCodeAt(0) - 55); });
    var r = 0; for (var i = 0; i < s.length; i += 7) r = parseInt(String(r) + s.slice(i, i + 7), 10) % 97;
    return r === 1;
  }
  function iniziaIban(c) {
    var paese = c.dataset.iban, L = IBAN_LUNGHEZZE[paese] || 25;
    var nota = document.getElementById((c.getAttribute('aria-describedby') || '').split(' ')[0]);
    if (nota && nota.querySelector('.nota-conta')) nota = nota.querySelector('.nota-conta');   // il resto della nota (es. «anche in minuscolo») resta
    var base = nota ? nota.textContent : '', esito = '';
    c.addEventListener('input', function () {
      var p = c.selectionStart, v = c.value, senza = v.replace(/\s+/g, '');
      if (senza !== v) { var tolti = v.slice(0, p).length - v.slice(0, p).replace(/\s+/g, '').length; c.value = senza; try { c.setSelectionRange(p - tolti, p - tolti); } catch (x) {} }
      var n = c.value.length;
      if (nota) nota.textContent = n ? n + ' di ' + L + ' caratteri dopo ' + paese : base;
      if (n < L) { if (esito) { togliErrore(c); togliValido(c); esito = ''; } return; }
      var e2 = n > L ? 'lungo' : (/^\d{2}[A-Z]\d{10}[0-9A-Z]{12}$/.test(c.value) && ibanTorna(paese, c.value) ? 'ok' : 'no');
      if (e2 === esito) return; esito = e2;
      if (e2 === 'ok') { togliErrore(c); mettiValido(c, 'IBAN valido'); annuncia('IBAN valido'); }
      else { togliValido(c); mettiErrore(c, e2 === 'lungo' ? 'Dopo ' + paese + ' l’IBAN ha ' + L + ' caratteri: ne hai scritti ' + n : 'L’IBAN non torna: controlla le cifre'); }
    });
  }

  /* Requisiti della password [data-requisiti]: ogni voce si spunta quando è
     rispettata (segno + testo nascosto «fatto»/«da fare»); quando lo sono tutti, si
     annuncia una volta. Nessun errore mentre si scrive. */
  function iniziaRequisiti(c) {
    var lista = document.getElementById(c.dataset.requisiti); if (!lista) return;
    var voci = $$('li[data-regola]', lista), tutti = false;
    voci.forEach(function (li) {   // testo nascosto come nel kit: «Criterio di sicurezza (non) soddisfatto: »
      var t = li.querySelector('.fs-small') || li, s = document.createElement('span');
      s.className = 'sr-only stato'; s.textContent = 'Criterio di sicurezza non soddisfatto: '; t.insertBefore(s, t.firstChild);
    });
    function prova(regola, v) {
      var p = regola.split(':');
      if (p[0] === 'lunghezza') { var m = p[1].split('-'); return v.length >= +m[0] && (!m[1] || v.length <= +m[1]); }
      if (p[0] === 'maiuscola') return /[A-ZÀ-Ý]/.test(v);
      if (p[0] === 'minuscola') return /[a-zß-ÿ]/.test(v);
      if (p[0] === 'numero') return /\d/.test(v);
      return false;
    }
    c.addEventListener('input', function () {
      var ok = 0;
      voci.forEach(function (li) {
        var f = prova(li.dataset.regola, c.value), box = li.querySelector('.box-rack'), stato = box && box.querySelector('.box-heading > div');
        li.classList.toggle('is-fatto', f);
        if (box) { box.classList.toggle('box-green', f); box.classList.toggle('box-grey', !f); }
        if (stato) { stato.classList.toggle('object-state', f); stato.classList.toggle('state-success', f); }
        li.querySelector('.stato').textContent = f ? 'Criterio di sicurezza soddisfatto: ' : 'Criterio di sicurezza non soddisfatto: ';
        if (f) ok++;
      });
      var ora = ok === voci.length; if (ora && !tutti) annuncia('La password rispetta tutti i criteri'); tutti = ora;
    });
  }

  /* Dati che arrivano dal profilo [data-carica="ms"]: skeleton nel box (etichetta vera, barra grigia che pulsa piano),
     aria-busy e aria-disabled finché non arrivano; la nota dice che cosa si sta caricando. Se il campo non ha una nota
     sua, se ne crea una per l'attesa e si toglie all'arrivo dei dati (le note stanno solo dove servono). */
  function iniziaCarica(t) {
    var g = t.closest('.form-group'), nota = document.getElementById((t.getAttribute('aria-describedby') || '').split(' ')[0]);
    var base = nota ? nota.textContent : '', temporanea = false;
    if (!nota && t.dataset.caricaTesto) {
      nota = document.createElement('small'); nota.className = 'note'; nota.id = t.id + '-attesa'; temporanea = true;
      var dopo = g.querySelector(':scope > input[type=hidden]') || t; dopo.insertAdjacentElement('afterend', nota);
      t.setAttribute('aria-describedby', ((t.getAttribute('aria-describedby') || '') + ' ' + nota.id).trim());
    }
    g.classList.add('is-caricamento'); t.setAttribute('aria-busy', 'true'); t.setAttribute('aria-disabled', 'true');
    if (nota && t.dataset.caricaTesto) nota.textContent = t.dataset.caricaTesto;
    setTimeout(function () {
      g.classList.remove('is-caricamento'); t.removeAttribute('aria-busy'); t.removeAttribute('aria-disabled');
      if (temporanea) {
        var resto = (t.getAttribute('aria-describedby') || '').split(' ').filter(function (x) { return x && x !== nota.id; }).join(' ');
        if (resto) t.setAttribute('aria-describedby', resto); else t.removeAttribute('aria-describedby');
        nota.remove();
      } else if (nota) nota.textContent = base;
    }, +t.dataset.carica || 1000);
  }

  /* Interruttore che salva subito [data-salva-subito] — modello ottimista: scatta al tocco, l'anello nel pomello e la
     nota «Salvataggio…» dicono che sta salvando; riuscito, «Salvato» per un attimo; fallito, torna indietro e sotto
     compare il messaggio d'errore. data-salva-prova="errore-una-volta" simula un errore al primo tentativo. */
  function iniziaSalvaSubito(inp) {
    var lab = inp.closest('label'), g = inp.closest('.toggles'), desc = lab.querySelector('.toggles-description'), tentativi = 0;
    if (!desc) { desc = document.createElement('span'); desc.className = 'toggles-description'; desc.id = id('salva'); lab.appendChild(desc);
      inp.setAttribute('aria-describedby', ((inp.getAttribute('aria-describedby') || '') + ' ' + desc.id).trim()); }
    var base = desc.textContent, err = null, tornaBase;
    inp.addEventListener('click', function (e) { if (g.classList.contains('is-attesa')) e.preventDefault(); });
    inp.addEventListener('change', function () {
      var nuovo = inp.checked; tentativi++; clearTimeout(tornaBase); g.classList.remove('is-salvato', 'is-informato');
      if (err) { err.remove(); err = null; inp.removeAttribute('aria-invalid'); }
      g.classList.add('is-attesa'); inp.setAttribute('aria-busy', 'true'); desc.textContent = 'Salvataggio…';
      setTimeout(function () {
        g.classList.remove('is-attesa'); inp.removeAttribute('aria-busy');
        if (inp.dataset.salvaProva === 'errore-una-volta' && tentativi === 1) {
          inp.checked = !nuovo; desc.textContent = base;
          err = document.createElement('span'); err.className = 'help-block toggles-errore'; err.id = id('salva-errore');
          err.textContent = 'Non siamo riusciti a salvare: riprova'; g.appendChild(err);
          inp.setAttribute('aria-invalid', 'true'); inp.setAttribute('aria-describedby', ((inp.getAttribute('aria-describedby') || '') + ' ' + err.id).trim());
          annuncia('Non siamo riusciti a salvare: riprova');
        } else if (inp.dataset.salvaProva === 'neutro' && nuovo) {
          // esito neutro: salvato, ma con un'informazione da tenere (tempi, condizioni): il testo resta
          var m = inp.dataset.salvaMessaggio || 'Salvato'; desc.textContent = m; g.classList.add('is-informato'); annuncia(m);
        } else {
          g.classList.remove('is-informato');
          desc.textContent = 'Salvato'; g.classList.add('is-salvato'); annuncia('Salvato');
          tornaBase = setTimeout(function () { desc.textContent = base; g.classList.remove('is-salvato'); }, 2500);
        }
      }, 800);
    });
  }

  // Caricamento file: il cestino (comando sul valore, a destra) compare con un file scelto e lo toglie.
  function iniziaTogliFile(b) {
    var f = document.getElementById(b.dataset.togliFile), g = f.closest('.form-group'), nome = g.querySelector('.input-upload .form-control[aria-hidden]');
    function aggiorna() { g.classList.toggle('is-pieno', !!((f.files && f.files.length) || (nome && nome.value))); }
    f.addEventListener('change', aggiorna); aggiorna();
    b.addEventListener('click', function () {
      f.value = ''; if (nome) nome.value = ''; aggiorna();
      fuocoSenzaAnello(f); annuncia('File tolto');   // niente evento change: il JS del kit legge files[0] e andrebbe in errore
    });
  }

  /* Periodo [data-periodo="id del blocco «Altro periodo»"]: i chip coi periodi pronti; «Altro periodo» apre due date di
     sistema Dal e Al. Al ha per minimo Dal; se viene prima, l'errore è su Al (non su Dal, che la persona ha appena scelto). */
  function iniziaPeriodo(fs) {
    var altro = document.getElementById(fs.dataset.periodo); if (!altro) return;
    var dal = altro.querySelector('#periodo-dal'), al = altro.querySelector('#periodo-al'), nota = altro.querySelector('.note');
    function aggiorna() {
      var aperto = !!fs.querySelector('input[value=altro]:checked');
      if (aperto !== !altro.hidden) { altro.hidden = !aperto; annuncia(aperto ? 'Scrivi le date del periodo' : ''); }
    }
    fs.addEventListener('change', aggiorna); aggiorna();
    // gg/mm/aaaa → Date (null se la data non esiste: 31/02, anno 0001…)
    function leggi(v) {
      var m = /^(\d{2})\/(\d{2})\/(\d{4})$/.exec(v); if (!m) return null;
      var g = +m[1], me = +m[2], a = +m[3], d = new Date(a, me - 1, g);
      return a >= 1900 && d.getFullYear() === a && d.getMonth() === me - 1 && d.getDate() === g ? d : null;
    }
    var oggi = new Date(); oggi.setHours(0, 0, 0, 0);
    var minimo = new Date(oggi); minimo.setFullYear(minimo.getFullYear() - 1);
    // errore sul campo che sbaglia (mettiErrore dentro un fieldset segnerebbe tutto il gruppo, come la data in tre box)
    var msg = new Map();
    function errore(c, testo) {
      var g = c.closest('.form-group'), m = msg.get(c);
      if (testo && !m) {
        m = document.createElement('span'); m.className = 'help-block periodo-errore'; m.id = id('periodo-errore');
        nota.parentNode.insertBefore(m, nota); msg.set(c, m);
        g.classList.add('has-error'); c.setAttribute('aria-invalid', 'true'); iconaEtichetta(etichetta(c), 'errore');
        c.setAttribute('aria-describedby', m.id + ' ' + (c.getAttribute('aria-describedby') || ''));
      }
      if (testo && m.textContent !== testo) { m.textContent = testo; annuncia(testo); }
      riepilogoCampo(c, testo);
      if (!testo && m) {
        m.remove(); msg.delete(c); g.classList.remove('has-error'); c.removeAttribute('aria-invalid'); iconaEtichetta(etichetta(c), null);
        c.setAttribute('aria-describedby', (c.getAttribute('aria-describedby') || '').replace(/\S*periodo-errore\S*\s*/, '').trim());
      }
      // il primo errore sta sopra: l'ordine dei messaggi segue l'ordine dei campi
      var mD = msg.get(dal), mA = msg.get(al);
      if (mD && mA && mA.parentNode === nota.parentNode && mD.compareDocumentPosition(mA) & Node.DOCUMENT_POSITION_PRECEDING) nota.parentNode.insertBefore(mD, mA);
    }
    function controllaUno(c) {
      if (!c.value) return null;
      var d = leggi(c.value);
      if (!d) return 'Scrivi una data che esiste, come 01/07/2026';
      if (d > oggi) return 'La data non può essere dopo oggi';
      if (d < minimo) return 'Puoi andare indietro al massimo di 12 mesi';
      return null;
    }
    function controlla() {
      var eDal = controllaUno(dal), eAl = controllaUno(al), d1 = leggi(dal.value), d2 = leggi(al.value);
      if (!eDal && !eAl && d1 && d2 && d2 < d1) eAl = 'La data di fine viene prima di quella di inizio';
      errore(dal, eDal); errore(al, eAl);
    }
    [dal, al].forEach(function (c) {
      c.addEventListener('change', controlla);
      c.addEventListener('input', function () { if (msg.size) controlla(); });   // l'errore sparisce appena la data torna giusta
    });
    // si valida da sé: la validazione del modulo non tocca Dal e Al; all'invio (con «Altro periodo» aperto) chiede qui
    registraValidazione(dal.closest('fieldset') || altro, function () {
      if (altro.hidden) return [];
      controlla();
      return [dal, al].filter(function (c) { return msg.has(c); }).map(function (c) { return { campo: c, testo: msg.get(c).textContent }; });
    });
  }

  // Data scritta in cifre [data-data-testo]: le barre le mette il campo (gg/mm/aaaa) mentre si scrive; si cancella senza
  // inciampare nelle barre. Tastiera numerica dal markup (inputmode="numeric").
  document.addEventListener('input', function (e) {
    var c = e.target; if (!c.matches || !c.matches('input[data-data-testo]')) return;
    if (e.inputType && e.inputType.indexOf('delete') === 0) return;
    var n = c.value.replace(/\D/g, '').slice(0, 8), v = n.slice(0, 2);
    if (n.length > 2) v += '/' + n.slice(2, 4); if (n.length > 4) v += '/' + n.slice(4);
    if (n.length === 2 || n.length === 4) v += '/';
    if (v !== c.value) c.value = v;
  });

  /* ------------------------------------------------------------------------
     «i» d'aiuto: il popover del kit (Bootstrap 3, data-toggle="popover", al clic), inizializzato come nelle pagine
     ui-elements del kit. In più rispetto al kit: aria-expanded segue il popover (stato e disco della «i»), Esc lo
     chiude e rimette il focus sulla «i», un clic fuori lo chiude (WCAG 1.4.13: contenuto che si può chiudere).
     ------------------------------------------------------------------------ */
  function iniziaPopover() {
    var $ = window.jQuery; if (!$ || !$.fn.popover) return;
    var sel = '.form-ui-boxed [data-toggle="popover"]';
    $(sel).popover()
      .on('shown.bs.popover', function () { this.setAttribute('aria-expanded', 'true'); })
      .on('hidden.bs.popover', function () {
        this.setAttribute('aria-expanded', 'false');
        var d = $(this).data('bs.popover'); if (d && d.inState) d.inState.click = false;   // Bootstrap 3.3: senza, il clic dopo una chiusura esterna va a vuoto
      });
    document.addEventListener('keydown', function (e) {
      if (e.key !== 'Escape') return;
      $(sel).filter('[aria-expanded=true]').each(function () { $(this).popover('hide'); this.focus(); });
    });
    document.addEventListener('click', function (e) {
      if (e.target.closest('.popover') || e.target.closest(sel)) return;
      $(sel).filter('[aria-expanded=true]').popover('hide');
    });
  }

  /* ========================================================================
     RICERCA E INDIRIZZO (02/10, integrato da nuovi/ricerca). IN PROVA. Riusa l'autocomplete (data-autocomplete,
     evento autocomplete:scelta), la × [data-cancella] e la validazione all'invio (required, pattern, data-errore-*).
       [data-ricerca-pagina]    barra di ricerca della pagina: «Cerca», Invio e la scelta di un suggerimento avviano la
                                ricerca; dentro un <form role="search"> il form si invia, altrimenti l'esito si scrive
                                sotto la barra (pagina di prova)
       fieldset[data-indirizzo] indirizzo: ricerca + campi (GOV.UK «Addresses»); la scelta compila Via e civico, CAP,
                                Comune, Provincia; «Inseriscilo a mano» apre i campi vuoti
       [data-filtri]            filtri a chip: conteggio dei risultati e «Azzera filtri»; con .filtri-applicati (prova B) anche le
                                chip applicate rimovibili e il comando [data-filtri-apri] che apre il pannello dei filtri
     Ogni blocco si accende una volta sola (data-ricerca-pronto).
     ======================================================================== */
  var Ricerca = (function () {
    function normalizzaR(s) { return normalizza(String(s || '')).trim(); }
    function leggiJson(chi) {
      var el = chi && document.getElementById(chi);
      if (!el) return [];
      try { return JSON.parse(el.textContent); } catch (e) { return []; }
    }
    function una(el) {   // idempotente: un blocco già acceso non si riaccende
      if (el.hasAttribute('data-ricerca-pronto')) return false;
      el.setAttribute('data-ricerca-pronto', ''); return true;
    }
    // l'annuncio passa da vuoto a pieno, così due annunci uguali di fila si sentono tutti e due
    function annunciaIn(regione, testo) {
      if (!regione) return;
      regione.textContent = '';
      setTimeout(function () { regione.textContent = testo; }, 60);
    }

    /* La scelta di un suggerimento: l'autocomplete di form-boxed.js emette sul campo «autocomplete:scelta» con
       detail.voce (la voce così come sta nei dati: qui {testo, dettaglio, via, cap, comune, provincia}) e detail.indice,
       dopo aver scritto il titolo nel campo e chiuso l'elenco. */
    var SCELTA = 'autocomplete:scelta';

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
        var n = normalizzaR(q), parole = n.split(/\s+/);
        var trovati = indice.filter(function (v) {
          var t = normalizzaR(v.testo + ' ' + (v.dettaglio || ''));
          return parole.every(function (p) { return t.indexOf(p) >= 0; });
        }).length;
        annunciaIn(esito, trovati
          ? (trovati === 1 ? '1 risultato' : trovati + ' risultati') + ' per «' + q + '»'
          : 'Nessun risultato per «' + q + '». Controlla come l’hai scritto o prova con altre parole');
      }
      if (avvia) avvia.addEventListener('click', cerca);
      // Invio: se l'autocomplete l'ha già usato (opzione attiva) non si fa niente qui; altrimenti si cerca il testo
      // scritto. Dentro il modulo Invio non deve inviare il modulo intero.
      c.addEventListener('keydown', function (e) {
        if (e.key !== 'Enter' || e.defaultPrevented) return;
        e.preventDefault(); cerca();
      });
      // la scelta di un suggerimento avvia subito la ricerca: il suggerimento è già una domanda completa
      c.addEventListener(SCELTA, cerca);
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
      var n = normalizzaR(v).replace(/[’']/g, '');
      if (!n) return '';
      if (n.length === 2 && PROVINCE[n.toUpperCase()]) return n.toUpperCase();
      for (var i = 0; i < SIGLE.length; i++) if (normalizzaR(PROVINCE[SIGLE[i]]).replace(/[’']/g, '') === n) return SIGLE[i];
      return String(v).trim();
    }

    // Toglie lo stato d'errore messo dalla validazione del modulo su un campo, e la sua voce nel riepilogo
    function pulisciErrore(campo) {
      if (!campo.closest('.form-group').classList.contains('has-error')) return;
      togliErrore(campo); togliDalRiepilogo(campo);
    }

    function iniziaIndirizzo(fs) {
      if (!una(fs)) return;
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

      cerca.addEventListener(SCELTA, function (e) {
        var v = e.detail && e.detail.voce;
        if (!v || typeof v !== 'object') return;
        apriCampi(); compila(v);
        // il focus resta nella ricerca (si può cambiare idea); il lettore di schermo sente dove sono andati i dati
        annunciaIn(stato, 'Indirizzo inserito nei campi qui sotto: ' + v.via + ', ' + v.cap + ' ' + v.comune + ' ' + v.provincia + '. Controllalo prima di continuare');
      });
      // Invio senza un'opzione attiva: dentro il modulo non deve inviare tutto, e non c'è niente da scegliere
      cerca.addEventListener('keydown', function (e) {
        if (e.key !== 'Enter' || e.defaultPrevented) return;
        e.preventDefault();
        if (cerca.value.trim()) annunciaIn(stato, 'Scegli un indirizzo dall’elenco con le frecce, oppure inseriscilo a mano');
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

    function iniziaFiltri(sez) {
      if (!una(sez)) return;
      var dati = leggiJson(sez.getAttribute('data-filtri'));
      var oggi = sez.getAttribute('data-filtri-oggi') ? daIso(sez.getAttribute('data-filtri-oggi')) : new Date();
      var tipi = $$('input[type=checkbox]:not([data-filtro-prodotto])', sez), periodi = $$('input[type=radio]', sez);
      // Zenit (02/10): tessere del prodotto (primo livello) e intervallo d'importo, se ci sono
      var prodotti = $$('input[data-filtro-prodotto]', sez), importo = sez.querySelector('fieldset[data-importo-intervallo]');
      var partenza = periodi.filter(function (r) { return r.hasAttribute('data-filtro-partenza'); })[0] || periodi[0];
      var applicati = sez.querySelector('.filtri-applicati'), elenco = sez.querySelector('.filtri-applicati-elenco');
      var quanti = sez.querySelector('[data-filtri-quanti]'), azzera = sez.querySelector('.filtri-azzera');
      var conteggio = sez.querySelector('[data-filtri-conteggio]'), annuncio = sez.querySelector('[data-filtri-annuncio]');
      var risultati = sez.querySelector('.filtri-risultati');
      // B (prova): i filtri dietro «Filtri (n)», che apre la sezione con le chip (disclosure)
      var apri = sez.querySelector('[data-filtri-apri]'), quantiBottone = sez.querySelector('[data-filtri-quanti-bottone]');
      var pannello = apri ? document.getElementById(apri.getAttribute('aria-controls')) : null;
      var timer;
      function etichettaDi(i) {
        var l = i.closest('label') || sez.querySelector('label[for="' + i.id + '"]');
        return l ? (l.querySelector('.lever, .tessera-testo') || l).textContent.trim() : i.value;
      }

      function filtrati() {
        var scelti = tipi.filter(function (t) { return t.checked; }).map(function (t) { return t.value; });
        var pr = prodotti.filter(function (t) { return t.checked; }).map(function (t) { return t.value; });
        var p = periodi.filter(function (r) { return r.checked; })[0], giorni = p ? +p.value : 0;
        var dal = giorni ? new Date(oggi.getTime() - giorni * GIORNO) : null;
        var lim = importo ? limitiImporto(importo) : {};
        return dati.filter(function (m) {
          var v = Math.abs(m.importo);
          return (!scelti.length || scelti.indexOf(m.tipo) >= 0) && (!pr.length || pr.indexOf(m.prodotto) >= 0) && (!dal || daIso(m.data) >= dal) &&
            (lim.da == null || v >= lim.da) && (lim.a == null || v <= lim.a);
        });
      }
      function testoConteggio(n) { return n ? (n === 1 ? '1 movimento' : n + ' movimenti') : 'Nessun movimento con questi filtri'; }
      // i filtri attivi: { id, nome, togli } — una chip, un periodo diverso da quello di partenza, l'intervallo d'importo
      function attivi() {
        var a = prodotti.concat(tipi).filter(function (t) { return t.checked; }).map(function (t) { return { id: t.id, nome: etichettaDi(t), togli: function () { t.checked = false; } }; });
        periodi.forEach(function (r) { if (r.checked && r !== partenza) a.push({ id: r.id, nome: etichettaDi(r), togli: function () { partenza.checked = true; } }); });
        var lim = importo ? limitiImporto(importo) : {};
        if (lim.da != null || lim.a != null) a.push({ id: importo.querySelector('[data-importo-da]').id, togli: function () { azzeraImporto(importo); },
          nome: 'Importo ' + (lim.da != null ? 'da ' + euroBreve(lim.da) + (lim.a != null ? ' a ' + euroBreve(lim.a) : '') : 'fino a ' + euroBreve(lim.a)) });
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
        var a = attivi();
        if (quantiBottone) quantiBottone.textContent = a.length ? '(' + a.length + ')' : '';
        // A (default): niente riga di chip applicate, le chip in pagina dicono già che cosa è scelto; «Azzera filtri»
        // compare quando c'è almeno un filtro
        if (!elenco) { if (azzera) azzera.hidden = !a.length; return lista.length; }
        // B: filtri applicati fuori dal pannello, una chip per filtro, la × lo toglie
        elenco.innerHTML = '';
        a.forEach(function (i) {
          var li = document.createElement('li'), b = document.createElement('button');
          b.type = 'button'; b.className = 'filtro-applicato'; b.setAttribute('data-per', i.id); b._filtro = i;
          b.setAttribute('aria-label', 'Togli il filtro ' + i.nome);   // il nome contiene il testo visibile (WCAG 2.5.3)
          b.innerHTML = '<span class="filtro-applicato-testo"></span><svg class="filtro-applicato-x" aria-hidden="true" focusable="false"><use href="' + SPRITE + '#009a-close-m"></use></svg>';
          b.firstChild.textContent = i.nome;
          li.appendChild(b); elenco.appendChild(li);
        });
        quanti.textContent = a.length;
        applicati.hidden = !a.length;
        return lista.length;
      }
      function annunciaDopo(prima) {
        clearTimeout(timer);
        timer = setTimeout(function () { annunciaIn(annuncio, (prima ? prima + '. ' : '') + testoConteggio(filtrati().length)); }, prima ? 0 : 500);
      }

      sez.addEventListener('change', function (e) {
        if (!e.target.matches('input[type=checkbox], input[type=radio], input[data-importo-da], input[data-importo-a]')) return;
        disegna(); annunciaDopo('');
      });
      if (apri && pannello) apri.addEventListener('click', function () {
        var aperto = apri.getAttribute('aria-expanded') === 'true';
        apri.setAttribute('aria-expanded', String(!aperto)); pannello.hidden = aperto;
      });
      if (elenco) elenco.addEventListener('click', function (e) {
        var b = e.target.closest('.filtro-applicato'); if (!b || !b._filtro) return;
        var chips = $$('.filtro-applicato', elenco), pos = chips.indexOf(b), nome = b._filtro.nome;
        b._filtro.togli();
        disegna();
        // il focus va sulla chip che ha preso il posto di quella tolta, o sulla precedente; se non ne restano, sul primo filtro
        var resto = $$('.filtro-applicato', elenco);
        (resto[Math.min(pos, resto.length - 1)] || (pannello && pannello.hidden ? apri : (prodotti[0] || tipi[0]))).focus();
        annunciaDopo('Filtro ' + nome + ' tolto');
      });
      azzera.addEventListener('click', function () {
        prodotti.concat(tipi).forEach(function (t) { t.checked = false; });
        if (partenza) partenza.checked = true;
        if (importo) azzeraImporto(importo);
        disegna();
        (pannello && pannello.hidden ? apri : (prodotti[0] || tipi[0])).focus();   // «Azzera filtri» sparisce: il focus va all'inizio dei filtri (in B, chiusi, sul comando «Filtri»)
        annunciaDopo('Filtri azzerati');
      });
      disegna();
    }
    return { pagina: iniziaRicercaPagina, indirizzo: iniziaIndirizzo, filtri: iniziaFiltri };
  })();

  /* ========================================================================
     QUANTITÀ E SCELTE BREVI (02/10, integrato da nuovi/numeri). IN PROVA.
       [data-stepper]     .form-group con input[role=spinbutton] e i due bottoni [data-stepper-meno] / [data-stepper-piu]
       [data-cursore]     fieldset con input[type=range] e un campo di testo collegato
       [data-segmentato]  fieldset di radio; ogni radio con data-mostra="<id>" mostra quel blocco e nasconde gli altri
     Stepper e cursore si validano da sé (data-validazione-propria): intervallo, passo e cifre, coi messaggi
     data-errore-max / -min / -cifre / -passo / -richiesto; all'invio entrano nel riepilogo. Idempotente
     (data-numeri-pronto).
     ======================================================================== */
  var Numeri = (function () {
    function num(x, d) { var n = parseFloat(x); return isNaN(n) ? d : n; }
    // il valore scritto: cifre, al più con «€» e gli spazi; «150,00» vale 150. Altrimenti NaN.
    function leggi(testo) {
      var t = String(testo).replace(/[\s €]/g, '').replace(/,0{1,2}$/, '');
      return /^-?\d+$/.test(t) ? parseInt(t, 10) : NaN;
    }
    // un messaggio per caso, scritto come chiede GOV.UK: che cosa fare
    function messaggio(c, v, min, max, passo, unita) {
      var d = c.dataset, testo = (c.value || '').trim();
      if (!testo) return c.required ? (d.erroreRichiesto || 'Inserisci un numero da ' + min + ' a ' + max) : '';
      if (isNaN(v)) return d.erroreCifre || 'Scrivi solo cifre, per esempio ' + Math.min(max, min + passo);
      if (v > max) return d.erroreMax || 'Al massimo ' + max + unita;
      if (v < min) return d.erroreMin || 'Almeno ' + min + unita;
      if ((v - min) % passo) return d.errorePasso || 'Scegli un valore a passi di ' + passo + unita;
      return '';
    }
    // mostra = mettere l'errore se c'è (uscita dal campo, invio); altrimenti si toglie solo quello che non vale più
    function esito(c, m, mostra) {
      if (m && mostra) { mettiErrore(c, m); riepilogoCampo(c, m); }
      else if (!m && (c.getAttribute('aria-invalid') === 'true' || c.closest('.form-group').classList.contains('has-error'))) { togliErrore(c); riepilogoCampo(c, ''); }
      else if (m && c.getAttribute('aria-invalid') === 'true') { mettiErrore(c, m); riepilogoCampo(c, m); }   // cambia solo il testo
      return m;
    }
    // annuncio del valore cambiato con − e +: l'output si svuota dopo 2 s, come nell'esempio APG
    function annunciaValore(out, testo) {
      if (!out) return;
      clearTimeout(out._numeriTimer);
      out.textContent = '';
      setTimeout(function () { out.textContent = testo; }, 30);
      out._numeriTimer = setTimeout(function () { out.textContent = ''; }, 2000);
    }

    /* --- 1. STEPPER (W3C APG Spinbutton, esempio «Quantity Spin Button») --- */
    function iniziaStepper(g) {
      if (g.hasAttribute('data-numeri-pronto')) return; g.setAttribute('data-numeri-pronto', '');
      var c = g.querySelector('input[role="spinbutton"]');
      var meno = g.querySelector('[data-stepper-meno]'), piu = g.querySelector('[data-stepper-piu]');
      var out = g.querySelector('[data-stepper-annuncio]');
      if (!c || !meno || !piu) return;
      var min = num(c.getAttribute('aria-valuemin'), 0), max = num(c.getAttribute('aria-valuemax'), 99);
      var passo = num(g.getAttribute('data-passo'), 1);
      var grande = num(g.getAttribute('data-passo-grande'), Math.max(passo, Math.round((max - min) / 5 / passo) * passo || passo));
      function aggiorna() {
        var v = leggi(c.value), ok = !isNaN(v) && v >= min && v <= max;
        if (ok) { c.setAttribute('aria-valuenow', v); c.removeAttribute('aria-valuetext'); }
        else { c.removeAttribute('aria-valuenow'); c.setAttribute('aria-valuetext', (c.value || '').trim() || 'vuoto'); }
        if (!c.disabled) {
          meno.setAttribute('aria-disabled', !isNaN(v) && v <= min ? 'true' : 'false');
          piu.setAttribute('aria-disabled', !isNaN(v) && v >= max ? 'true' : 'false');
        }
        return v;
      }
      function valida(mostra) { return esito(c, messaggio(c, leggi(c.value), min, max, passo, g.getAttribute('data-unita') || ''), mostra); }
      function imposta(v, daBottone) {
        v = Math.min(max, Math.max(min, v));
        if (String(v) === c.value) { aggiorna(); return; }
        c.value = String(v);
        aggiorna();
        valida(false);   // un valore messo dai comandi è sempre nell'intervallo: se c'era un errore, sparisce
        c.dispatchEvent(new Event('input', { bubbles: true }));
        c.dispatchEvent(new Event('change', { bubbles: true }));
        if (daBottone) annunciaValore(out, String(v));
      }
      function passa(delta, daBottone) { var b = leggi(c.value); imposta(isNaN(b) ? min : b + delta, daBottone); }
      c.addEventListener('keydown', function (e) {
        if (c.disabled || c.readOnly) return;
        var k = e.key;
        if (k === 'ArrowUp') passa(passo);
        else if (k === 'ArrowDown') passa(-passo);
        else if (k === 'PageUp') passa(grande);
        else if (k === 'PageDown') passa(-grande);
        else if (k === 'Home' && !e.shiftKey) imposta(min);
        else if (k === 'End' && !e.shiftKey) imposta(max);
        else return;
        e.preventDefault();
      });
      // mentre si scrive l'errore si toglie appena il valore torna giusto; si mostra all'uscita dal campo (GOV.UK)
      c.addEventListener('input', function () { aggiorna(); valida(false); });
      c.addEventListener('change', function () { aggiorna(); valida(true); });
      [meno, piu].forEach(function (b) {
        // il focus resta dov'era: niente tastiera che si apre su mobile toccando − o +
        b.addEventListener('mousedown', function (e) { e.preventDefault(); });
        b.addEventListener('click', function () {
          if (c.disabled || b.getAttribute('aria-disabled') === 'true') return;
          passa(b === piu ? passo : -passo, true);
        });
      });
      registraValidazione(g, function () { if (c.disabled) return []; var m = valida(true); return m ? [{ campo: c, testo: m }] : []; });
      aggiorna();
      valida(g.classList.contains('has-error'));
    }

    /* --- 2. CURSORE CON CAMPO COLLEGATO (W3C APG Slider) --- */
    function iniziaCursore(fs) {
      if (fs.hasAttribute('data-numeri-pronto')) return; fs.setAttribute('data-numeri-pronto', '');
      var r = fs.querySelector('input[type="range"]');
      var c = fs.querySelector('.form-group input.form-control');
      if (!r || !c) return;
      var min = num(r.min, 0), max = num(r.max, 100), passo = num(r.step, 1);
      var grande = num(r.getAttribute('data-passo-grande'), passo * Math.max(1, Math.round((max - min) / 10 / passo)));
      var unita = r.getAttribute('data-unita') || ' €', parola = r.getAttribute('data-unita-lettura') || 'euro';
      function pieno() {
        var p = ((num(r.value, min) - min) / (max - min)) * 100;
        r.style.setProperty('--pieno', p + '%');
        r.setAttribute('aria-valuetext', r.value + ' ' + parola);
      }
      function valida(mostra) { return esito(c, messaggio(c, leggi(c.value), min, max, passo, unita), mostra); }
      // cursore → campo
      r.addEventListener('input', function () { c.value = r.value; pieno(); valida(false); });
      r.addEventListener('keydown', function (e) {
        if (e.key !== 'PageUp' && e.key !== 'PageDown') return;   // frecce, Home e Fine: li fa già l'input nativo
        e.preventDefault();
        var v = Math.min(max, Math.max(min, num(r.value, min) + (e.key === 'PageUp' ? grande : -grande)));
        if (String(v) === r.value) return;
        r.value = v; r.dispatchEvent(new Event('input', { bubbles: true })); r.dispatchEvent(new Event('change', { bubbles: true }));
      });
      // campo → cursore: solo con un valore ammesso; uno sbagliato lascia il cursore dov'era e lo dice all'uscita
      c.addEventListener('input', function () {
        var v = leggi(c.value), m = valida(false);
        if (!m && !isNaN(v)) { r.value = v; pieno(); }
      });
      c.addEventListener('change', function () { valida(true); });
      registraValidazione(fs, function () { if (c.disabled) return []; var m = valida(true); return m ? [{ campo: c, testo: m }] : []; });
      pieno();
      valida(false);
    }

    /* --- 3. SEGMENTATO (W3C APG Radio Group) ---
       I radio nativi fanno già tutto: Tab entra sullo scelto, le frecce scelgono. Qui solo i campi che cambiano:
       il campo nascosto è anche disabilitato (non si compila, non si invia, non si valida). */
    function iniziaSegmentato(fs) {
      if (fs.hasAttribute('data-numeri-pronto')) return; fs.setAttribute('data-numeri-pronto', '');
      var radio = $$('input[type="radio"][data-mostra]', fs);
      if (!radio.length) return;
      function mostra() {
        radio.forEach(function (x) {
          var p = document.getElementById(x.getAttribute('data-mostra')); if (!p) return;
          p.hidden = !x.checked;
          $$('input, select, textarea', p).forEach(function (c) { c.disabled = !x.checked; });
        });
      }
      radio.forEach(function (x) { x.addEventListener('change', mostra); });
      mostra();
    }
    return { stepper: iniziaStepper, cursore: iniziaCursore, segmentato: iniziaSegmentato };
  })();

  /* ========================================================================
     DATE: PERIODO E SCADENZA (02/10, integrato da nuovi/date). IN PROVA.
     1. Intervallo di date con UN calendario, due tocchi
          <fieldset class="form-fieldset-boxed" data-intervallo="oggi-12m/oggi" data-validazione-propria>
            … input[data-intervallo-inizio] … input[data-intervallo-fine] …
        Limiti: AAAA-MM-GG oppure «oggi», «oggi-12m», «oggi+30g». Facoltativi: data-esclusi-giorni="0,6",
        data-escluse="AAAA-MM-GG,…", data-errore-min, data-errore-max (sul fieldset), required e
        data-errore-richiesto (sui campi). Il calendario è quello del modulo (W3C APG «Date Picker Dialog»): frecce,
        Home/Fine, PagSu/PagGiù (mese), Maiusc+PagSu/PagGiù (anno), Invio o Spazio sceglie, Esc annulla. Il primo tocco
        fissa l'inizio, il secondo la fine; se il secondo viene prima del primo diventa il nuovo inizio.
        PROVA DA DECIDERE (02/10): con data-intervallo-conferma sul fieldset il secondo tocco fissa la fine ma il
        calendario resta aperto; in fondo «Annulla» e «Conferma» (aria-disabled, con la spiegazione nella riga di stato,
        finché inizio e fine non ci sono). «Conferma» scrive Dal e Al, chiude e rimette il focus sul campo da cui si è
        aperto; Annulla, Esc e il tocco fuori lasciano i valori di prima. Un nuovo tocco ricomincia dall'inizio.
     2. Mese e anno (scadenza della carta)
          <fieldset class="form-fieldset-boxed" data-scadenza data-validazione-propria>
            … input[data-scadenza-mese] … input[data-scadenza-anno] …
     Si validano da sé (data-validazione-propria): all'uscita dal campo cambiato e all'invio, un messaggio per errore
     sotto la riga dei box, nell'ordine dei campi; all'invio gli errori entrano nel riepilogo in cima al modulo.
     ======================================================================== */
  var Date_ = (function () {
    var lastMouse = false;      // l'ultima interazione è stata col puntatore?
    function oggi() { var d = new Date(); d.setHours(0, 0, 0, 0); return d; }
    function giorniMese(a, m) { return new Date(a, m + 1, 0).getDate(); }
    function leggi(v) {   // gg/mm/aaaa → Date; null se la data non esiste (31/02, anno 0001…)
      var m = /^(\d{2})\/(\d{2})\/(\d{4})$/.exec((v || '').trim()); if (!m) return null;
      var g = +m[1], me = +m[2], a = +m[3], d = new Date(a, me - 1, g);
      return a >= 1900 && d.getFullYear() === a && d.getMonth() === me - 1 && d.getDate() === g ? d : null;
    }
    function media(d) { return d.getDate() + ' ' + MESI[d.getMonth()] + ' ' + d.getFullYear(); }
    function breve(d) { return d.getDate() + ' ' + MESI[d.getMonth()]; }
    function da_(p, t) { return /^(8|11)\b/.test(t) ? p + 'l’' + t : p + ' ' + t; }   // «dal 6», «dall’8», «all’11»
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
    function fuoco(el) {   // il focus rimesso dopo un clic non accende il focus ring (logica del kit, utilita.js:690)
      if (lastMouse) el.classList.add('focus-mouse');
      el.focus();
    }
    document.addEventListener('mousedown', function () { lastMouse = true; }, true);
    document.addEventListener('keydown', function () { lastMouse = false; }, true);

    /* Esiti: sotto la riga dei box, un messaggio per errore, nell'ordine dei campi. Riconcilia il DOM con l'elenco
       calcolato; la voce del riepilogo di ogni campo segue (testo aggiornato, o tolta quando il campo è corretto). */
    function applica(st, lista, annunciaNuovi) {
      var fs = st.fs, nota = fs.querySelector(':scope > .note');
      var ids = lista.map(function (e) { return st.id + '-errore-' + e.chiave; });
      $$(':scope > .date-errore', fs).forEach(function (m) { if (ids.indexOf(m.id) < 0) m.remove(); });
      lista.forEach(function (e, i) {
        var m = document.getElementById(ids[i]);
        if (!m) { m = document.createElement('span'); m.className = 'help-block date-errore'; m.id = ids[i]; }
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
        iconaEtichetta(etichetta(c), on ? 'errore' : null);
        var suo = lista.filter(function (e) { return e.campi[0] === c; })[0];
        riepilogoCampo(c, suo ? suo.testo : '');
      });
      var testi = lista.map(function (e) { return e.testo; });
      if (annunciaNuovi) {
        var nuovi = testi.filter(function (t) { return st.ultimi.indexOf(t) < 0; });
        if (nuovi.length) annuncia(nuovi.join('. '));
      }
      st.ultimi = testi; st.correnti = lista;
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
    function nuovoStato(fs, campi, controlla) {
      if (!fs.id) fs.id = id('date');
      var st = { fs: fs, id: fs.id, campi: campi, controlla: controlla, toccati: [], ultimi: [], correnti: [], descr: new Map() };
      campi.forEach(function (c) {
        st.descr.set(c, (c.getAttribute('aria-describedby') || '').split(/\s+/).filter(function (x) { return x && x.indexOf(st.id + '-errore-') !== 0; }).join(' '));
        if (c.value.trim()) st.toccati.push(c);   // un valore che arriva dal server conta come scritto
      });
      // si valida da sé: all'invio il modulo chiede qui gli errori (un campo spento non si valida)
      registraValidazione(fs, function () {
        if (campi.every(function (c) { return c.disabled; })) return [];
        return valuta(st, 'invio').map(function (e) { return { campo: e.campi[0], testo: e.testo }; });
      });
      campi.forEach(function (c) {
        c.addEventListener('change', function () { if (st.toccati.indexOf(c) < 0) st.toccati.push(c); valuta(st, 'esco'); });
        c.addEventListener('input', function () { if (st.correnti.length) valuta(st, 'scrivo'); });
      });
      // un errore già scritto nel markup (risposta del server) si rilegge dai valori, con gli id di questo blocco
      if (fs.querySelector('.has-error, [aria-invalid="true"]')) {
        $$(':scope > .help-block', fs).forEach(function (m) { m.remove(); });
        campi.forEach(function (c) { if (st.toccati.indexOf(c) < 0) st.toccati.push(c); });
        st.ultimi = st.controlla(false).map(function (e) { return e.testo; });   // già sullo schermo: non si riannunciano
        valuta(st, 'esco');
      }
      return st;
    }

    /* --- 1. Intervallo di date ------------------------------------------------ */
    function iniziaIntervallo(fs) {
      if (fs.hasAttribute('data-intervallo-pronto')) return;
      var dal = fs.querySelector('input[data-intervallo-inizio]'), al = fs.querySelector('input[data-intervallo-fine]');
      if (!dal || !al) return;
      fs.setAttribute('data-intervallo-pronto', '');
      var conferma = fs.hasAttribute('data-intervallo-conferma');   // prova: il periodo si applica con «Conferma»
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
        if (invio && !dal.value.trim() && (dal.required || al.value.trim())) eDal = dal.dataset.erroreRichiesto || 'Inserisci la data di inizio';
        if (invio && !al.value.trim() && (al.required || dal.value.trim())) eAl = al.dataset.erroreRichiesto || 'Inserisci la data di fine';
        if (!eDal && !eAl && leggi(dal.value) && leggi(al.value) && leggi(al.value) < leggi(dal.value)) {
          lista.push({ chiave: 'ordine', campi: [al], testo: 'La data di fine viene prima di quella di inizio' });
          return lista;
        }
        if (eDal) lista.push({ chiave: 'dal', campi: [dal], testo: eDal });
        if (eAl) lista.push({ chiave: 'al', campi: [al], testo: eAl });
        return lista;
      }
      var st = nuovoStato(fs, [dal, al], controlla);

      // il calendario: lo stesso del modulo (.calendario), sotto la riga dei due box
      var riga = dal.closest('.form-boxed-row');
      riga.classList.add('intervallo-riga');
      var legenda = fs.querySelector('legend');
      if (legenda && !legenda.id) legenda.id = id('date-legenda');
      var titoloId = id('date-titolo'), statoId = id('date-stato');
      var dlg = document.createElement('div');
      dlg.className = 'calendario calendario-intervallo';
      dlg.setAttribute('role', 'dialog'); dlg.setAttribute('aria-modal', 'true'); dlg.hidden = true;
      dlg.setAttribute('aria-labelledby', (legenda ? legenda.id + ' ' : '') + titoloId);
      dlg.innerHTML =
        '<div class="calendario-testa">' +
          '<button type="button" class="calendario-nav" data-mese="-1" aria-label="Mese precedente"><svg aria-hidden="true" focusable="false"><use href="' + SPRITE + '#008b-navigate-before-m"></use></svg></button>' +
          '<h2 class="calendario-titolo" id="' + titoloId + '" aria-live="polite"></h2>' +
          '<button type="button" class="calendario-nav" data-mese="1" aria-label="Mese successivo"><svg aria-hidden="true" focusable="false"><use href="' + SPRITE + '#008a-navigate-next-m"></use></svg></button>' +
        '</div>' +
        '<p class="intervallo-stato" id="' + statoId + '" role="status" aria-live="polite"></p>' +
        '<table class="calendario-griglia" role="grid" aria-multiselectable="true" aria-labelledby="' + titoloId + '"><thead><tr>' +
          GIORNI.map(function (g) { return '<th scope="col" abbr="' + g + '">' + g.slice(0, 2) + '</th>'; }).join('') +
        '</tr></thead><tbody></tbody></table>' +
        '<div class="calendario-piede"><button type="button" class="btn btn-xs btn-secondary" data-chiudi>Annulla</button>' +
        (conferma ? '<button type="button" class="btn btn-xs btn-primary" data-conferma aria-disabled="true" aria-describedby="' + statoId + '">Conferma</button>' : '') +
        '</div>';
      riga.appendChild(dlg);
      var corpo = dlg.querySelector('tbody'), titolo = dlg.querySelector('.calendario-titolo'), rigaStato = dlg.querySelector('.intervallo-stato');

      var inizio = null, fine = null, fase = 'inizio', fuocoData = null, anteprima = null, prima = null, origine = dal;
      var bConferma = dlg.querySelector('[data-conferma]');
      function stato(t) { rigaStato.textContent = t; }
      function aggiornaConferma() {   // spento (ma raggiungibile) finché inizio e fine non ci sono
        if (bConferma) bConferma.setAttribute('aria-disabled', inizio && fine ? 'false' : 'true');
      }
      function scriviCampo(c, d) { c.value = d ? scriviData(d) : ''; }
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
          // mezza fascia verso l'interno solo se nella stessa riga c'è il giorno accanto: un inizio la domenica (o
          // l'ultimo del mese) e una fine il lunedì (o il primo del mese) non hanno una mezza barra che finisce nel vuoto
          var dopo = td.nextElementSibling, avanti = td.previousElementSibling;
          td.classList.toggle('is-banda-inizio', isI && !!fe && fe > inizio && !!dopo && dopo.getAttribute('role') === 'gridcell');
          td.classList.toggle('is-banda-fine', (isF || isA) && !!inizio && d > inizio && !!avanti && avanti.getAttribute('role') === 'gridcell');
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
        segna(); aggiornaConferma();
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
        stato(inizio && fine ? 'Periodo ' + da_('dal', breve(inizio)) + ' ' + da_('al', media(fine)) + '. Scegli il giorno di inizio per cambiarlo' : 'Scegli il giorno di inizio');
        var b = corpo.querySelector('[data-data="' + iso(fuocoData) + '"]'); if (b) b.focus();
        document.addEventListener('mousedown', fuori, true);
      }
      function chiudi(modo) {   // 'fatto' | 'annulla' | 'fuori'
        if (dlg.hidden) return;
        dlg.hidden = true;
        document.removeEventListener('mousedown', fuori, true);
        if (modo !== 'fatto') { dal.value = prima.dal; al.value = prima.al; leggiCampi(); }
        if (modo === 'fatto' && conferma) { scriviCampo(dal, inizio); scriviCampo(al, fine); }
        if (modo === 'fatto') {
          [dal, al].forEach(function (c, i) {
            if (c.value !== (i ? prima.al : prima.dal)) c.dispatchEvent(new Event('change', { bubbles: true }));
          });
          if (st.toccati.indexOf(dal) < 0) st.toccati.push(dal);
          if (st.toccati.indexOf(al) < 0) st.toccati.push(al);
          valuta(st, 'esco');
          fuoco(conferma ? origine : al);
          annuncia('Periodo scelto: ' + da_('dal', media(inizio)) + ' ' + da_('al', media(fine)));
        } else if (modo === 'annulla') fuoco(origine);
      }
      function fuori(e) { if (!dlg.contains(e.target) && !riga.contains(e.target)) { lastMouse = true; chiudi('fuori'); } }
      function scegli(s) {
        var d = daIso(s);
        if (chiusa(d)) { stato('Il ' + media(d) + ' non è disponibile: scegli un altro giorno'); return; }
        if (fase === 'inizio' || !inizio || d < inizio) {
          inizio = d; fine = null; fase = 'fine'; anteprima = d;
          if (!conferma) { scriviCampo(dal, d); scriviCampo(al, null); }   // con la conferma i campi si scrivono alla fine
          segna(); aggiornaConferma(); vai(d);
          stato('Inizio ' + breve(d) + ', scegli la fine');
          return;
        }
        fine = d;
        if (!conferma) { scriviCampo(al, d); segna(); chiudi('fatto'); return; }
        // con la conferma: il calendario resta aperto col periodo in vista; un nuovo tocco ricomincia dall'inizio
        fase = 'inizio'; anteprima = null; segna(); aggiornaConferma();
        stato(da_('Dal', breve(inizio)) + ' ' + da_('al', media(fine)) + ': conferma per applicare');
      }
      function confermaPeriodo() {
        if (!(inizio && fine)) { stato(inizio ? 'Per confermare scegli anche il giorno di fine' : 'Per confermare scegli il giorno di inizio e quello di fine'); return; }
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
        else if (e.target.closest('[data-conferma]')) confermaPeriodo();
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

    /* --- 2. Mese e anno (scadenza della carta): due box, come la data di nascita --- */
    function iniziaScadenza(fs) {
      if (fs.hasAttribute('data-scadenza-pronto')) return;
      var mese = fs.querySelector('input[data-scadenza-mese]'), anno = fs.querySelector('input[data-scadenza-anno]');
      if (!mese || !anno) return;
      fs.setAttribute('data-scadenza-pronto', '');
      function controlla(invio) {
        var m = mese.value.trim(), a = anno.value.trim(), lista = [];
        if (!m && !a) {
          if (invio && mese.required) lista.push({ chiave: 'vuota', campi: [mese, anno], testo: mese.dataset.erroreRichiesto || 'Inserisci la data di scadenza della carta' });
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
    return { intervallo: iniziaIntervallo, scadenza: iniziaScadenza };
  })();

  /* ========================================================================
     PIÙ SCELTE E CODICE (02/10, integrato da nuovi/selezione). IN PROVA.
       [data-scelta-multipla]   chip a checkbox → campo con elenco e scelte come chip (W3C APG Combobox, listbox
                                aria-multiselectable). data-scelta-id (id del campo che nasce), data-scelta-max (quante
                                al massimo, 0 = senza limite), data-scelta-richiesta (obbligatorio: il messaggio),
                                data-scelta-nessuna (contatore a zero), data-scelta-elenco (complemento del nome di «Elenco»).
                                Si valida da sé (data-validazione-propria).
       .otp-reinvio             «Non hai ricevuto il codice? Invialo di nuovo» con l'attesa (data-otp-attesa, secondi),
                                la scadenza (data-otp-scadenza) e lo stato scritto dal server (data-otp-stato="scaduto")
       input[data-otp-unico]    codice in un campo unico: solo cifre, incolla «482 913»
     Senza questo blocco le scelte restano chip a checkbox e «Invialo di nuovo» invia il modulo.
     ======================================================================== */
  var Selezione = (function () {
    var STATO = { errore: { classe: 'has-error' }, attenzione: { classe: 'has-warning' } };
    function svg(nome) {
      return '<svg focusable="false" aria-hidden="true"><use xlink:href="' + SPRITE + '#' + nome + '" href="' + SPRITE + '#' + nome + '"></use></svg>';
    }
    // Il focus spostato dallo script dopo un clic non accende il focus ring (come fuocoSenzaAnello)
    function metti(el, daMouse) { if (daMouse) el.classList.add('focus-mouse'); el.focus(); }
    // Un'area di annuncio per componente, «polite»: si svuota e si riscrive, così lo stesso testo si annuncia di nuovo.
    function areaAnnunci(dove) {
      var a = document.createElement('span');
      a.className = 'sr-only'; a.setAttribute('role', 'status'); a.setAttribute('aria-live', 'polite');
      dove.appendChild(a);
      var t;
      return function (testo) { clearTimeout(t); a.textContent = ''; t = setTimeout(function () { a.textContent = testo; }, 60); };
    }

    /* ------------------------------------------------------------------------
       1. SELEZIONE MULTIPLA DA ELENCO, LE SCELTE COME CHIP
       Partenza: <div data-scelta-multipla><fieldset class="form-choices"> con la legenda, le chip a checkbox del
       modulo, eventuale .help-block (esito del server) e la .note. Le checkbox restano nel DOM, nascoste: sono loro a
       portare i valori all'invio, e lo stato vero sta lì (checked). Nasce un .form-group-boxed con:
         input role=combobox (aria-controls, aria-expanded, aria-activedescendant)
         ul role=listbox aria-multiselectable=true, opzioni con aria-selected = scelta, la voce attiva è .is-attiva
         sotto: esito, nota, contatore («3 scelti») e le chip, ognuna con la × «Togli <voce>».
       Tastiera (APG): Freccia giù apre / scende, Freccia su sale, Invio sceglie o toglie la voce attiva (l'elenco resta
       aperto), Esc chiude (una seconda Esc svuota il testo), Backspace nel campo vuoto toglie l'ultima scelta, Tab esce.
       ------------------------------------------------------------------------ */
    function iniziaSceltaMultipla(w) {
      if (w.hasAttribute('data-scelta-pronta')) return;
      var fs = w.querySelector('fieldset'); if (!fs) return;
      w.setAttribute('data-scelta-pronta', '');
      var legenda = fs.querySelector('legend');
      var nomeCampo = legenda ? legenda.textContent.trim() : 'Scelte';
      var caselle = $$('input[type=checkbox]', fs);
      var voci = caselle.map(function (c, k) {
        var l = c.closest('label'), t = l ? (l.querySelector('.lever') || l).textContent.trim() : c.value;
        return { k: k, c: c, testo: t };
      });
      var max = +(w.getAttribute('data-scelta-max') || 0);
      var spento = fs.disabled;
      var nessuna = w.getAttribute('data-scelta-nessuna') || 'Nessuna scelta';
      var idCampo = w.getAttribute('data-scelta-id') || id('scelta');
      var esitoServer = fs.querySelector('.help-block'), notaServer = fs.querySelector('.note');
      var stato = w.classList.contains('has-error') ? 'errore' : (w.classList.contains('has-warning') ? 'attenzione' : null);
      // l'ordine delle scelte è quello in cui si fanno: la «ultima» del Backspace è l'ultima chip
      var scelti = voci.filter(function (v) { return v.c.checked; }).map(function (v) { return v.k; });

      var g = document.createElement('div');
      g.className = 'form-group form-group-abs form-group-boxed form-group-autocomplete form-group-scelta' + (spento ? ' disabled' : '');
      var idElenco = idCampo + '-elenco', idNota = idCampo + '-nota', idConta = idCampo + '-conta', idEsito = idCampo + '-esito';
      g.innerHTML =
        '<label class="control-label" for="' + idCampo + '"></label>' +
        '<div class="input-group">' +
          '<input type="text" class="form-control" id="' + idCampo + '" placeholder="" autocomplete="off" spellcheck="false" role="combobox"' +
          ' aria-autocomplete="list" aria-expanded="false" aria-controls="' + idElenco + '"' + (spento ? ' disabled' : '') + '>' +
          '<div class="input-group-addon">' +
            '<button type="button" class="btn btn-addon btn-addon-elenco" tabindex="-1" aria-controls="' + idElenco + '" aria-expanded="false"' + (spento ? ' disabled' : '') + '>' +
              '<span class="apri-elenco-testo">Elenco</span><span class="sr-only"> ' + (w.getAttribute('data-scelta-elenco') || '') + '</span>' +
              '<span class="icon" aria-hidden="true">' + svg('007a-expand-more-m') + '</span>' +
            '</button>' +
          '</div>' +
        '</div>' +
        '<ul class="autocomplete-elenco scelta-elenco" id="' + idElenco + '" role="listbox" aria-multiselectable="true" hidden></ul>' +
        '<div class="scelta-scelte">' +
          '<p class="scelta-conta" id="' + idConta + '"></p>' +
          '<ul class="scelta-chip"></ul>' +
        '</div>';
      var etichetta = g.querySelector('label'); etichetta.textContent = nomeCampo;
      var campo = g.querySelector('input'), freccia = g.querySelector('.btn-addon-elenco');
      var lista = g.querySelector('[role=listbox]'); lista.setAttribute('aria-label', nomeCampo);
      var blocco = g.querySelector('.scelta-scelte'), conta = g.querySelector('.scelta-conta'), chip = g.querySelector('.scelta-chip');
      chip.setAttribute('aria-label', nomeCampo + ': scelti');
      // nota del server: si sposta sotto il box (8), resta l'aiuto del campo
      var nota = document.createElement('small'); nota.className = 'note'; nota.id = idNota;
      nota.textContent = notaServer ? notaServer.textContent.trim() : '';
      g.insertBefore(nota, blocco);
      var annuncia = areaAnnunci(g);
      fs.hidden = true;
      fs.parentNode.insertBefore(g, fs);

      var esito = null;
      function descrizione() {
        campo.setAttribute('aria-describedby', (esito ? idEsito + ' ' : '') + idNota + ' ' + idConta);
      }
      function mettiStato(nuovo, testo) {
        ['has-error', 'has-warning'].forEach(function (c) { g.classList.remove(c); w.classList.remove(c); });
        if (esito) { esito.remove(); esito = null; }
        campo.removeAttribute('aria-invalid');
        iconaEtichetta(etichetta, nuovo);
        stato = nuovo;
        if (nuovo) {
          g.classList.add(STATO[nuovo].classe);
          esito = document.createElement('span'); esito.className = 'help-block'; esito.id = idEsito; esito.textContent = testo;
          g.insertBefore(esito, nota);
          if (nuovo === 'errore') campo.setAttribute('aria-invalid', 'true');
        }
        descrizione();
      }
      if (stato) mettiStato(stato, esitoServer ? esitoServer.textContent.trim() : ''); else descrizione();

      function quanti(n) { return n + (n === 1 ? ' scelto' : ' scelti'); }
      function testoConta() {
        var n = scelti.length;
        if (!n) return nessuna;
        return quanti(n) + (max && n >= max ? ', il massimo' : (max ? ' su ' + max : ''));
      }
      function pieno() { return max && scelti.length >= max; }

      // --- le chip ---
      function disegnaChip() {
        chip.innerHTML = '';
        scelti.forEach(function (k) {
          var v = voci[k], li = document.createElement('li');
          var c = document.createElement('span'); c.className = 'risposta-chiusa scelta-chip-voce' + (spento ? ' is-spenta' : '');
          var t = document.createElement('span'); t.className = 'scelta-chip-testo'; t.textContent = v.testo; c.appendChild(t);
          if (!spento) {
            var b = document.createElement('button'); b.type = 'button'; b.className = 'risposta-annulla scelta-togli';
            b.setAttribute('aria-label', 'Togli ' + v.testo); b.setAttribute('data-voce', k); b.innerHTML = svg('009a-close-m');
            c.appendChild(b);
          }
          li.appendChild(c); chip.appendChild(li);
        });
        conta.textContent = testoConta();
        blocco.hidden = !scelti.length;
        // a scelte finite le voci non ancora scelte si spengono (restano raggiungibili: Invio spiega perché non si può)
        $$('[role=option]', lista).forEach(function (o) {
          var k = +o.id.slice(idElenco.length + 1), sc = scelti.indexOf(k) >= 0;
          o.setAttribute('aria-selected', sc ? 'true' : 'false');
          if (!sc && pieno()) o.setAttribute('aria-disabled', 'true'); else o.removeAttribute('aria-disabled');
        });
      }

      // --- l'elenco ---
      var trovate = [], attiva = -1, timerConta;
      function apri() { lista.hidden = false; campo.setAttribute('aria-expanded', 'true'); freccia.setAttribute('aria-expanded', 'true'); }
      function chiudi() {
        lista.hidden = true; campo.setAttribute('aria-expanded', 'false'); freccia.setAttribute('aria-expanded', 'false');
        campo.removeAttribute('aria-activedescendant'); attiva = -1;
      }
      function filtra() {
        var q = normalizza(campo.value.trim());
        if (!q) return voci.map(function (v) { return v.k; });
        var inizio = voci.filter(function (v) { return normalizza(v.testo).indexOf(q) === 0; });
        var dentro = voci.filter(function (v) { return normalizza(v.testo).indexOf(q) > 0; });
        return inizio.concat(dentro).map(function (v) { return v.k; });
      }
      // conserva = ridisegna senza rifiltrare né spostare la voce attiva (cambio di scelta)
      function disegnaElenco(conserva) {
        var prima = attiva >= 0 ? trovate[attiva] : -1;
        if (!conserva) trovate = filtra();
        var q = normalizza(campo.value.trim());
        lista.innerHTML = '';
        trovate.forEach(function (k, i) {
          var v = voci[k], li = document.createElement('li');
          var sc = scelti.indexOf(k) >= 0;
          li.id = idElenco + '-' + k; li.setAttribute('role', 'option'); li.setAttribute('aria-selected', sc ? 'true' : 'false');
          if (!sc && pieno()) li.setAttribute('aria-disabled', 'true');
          var segno = document.createElement('span'); segno.className = 'scelta-segno'; segno.setAttribute('aria-hidden', 'true'); li.appendChild(segno);
          var t = document.createElement('span'); t.className = 'scelta-voce-testo';
          var n = normalizza(v.testo), p = q ? n.indexOf(q) : -1;
          if (p >= 0) {
            t.appendChild(document.createTextNode(v.testo.slice(0, p)));
            var m = document.createElement('mark'); m.textContent = v.testo.slice(p, p + q.length); t.appendChild(m);
            t.appendChild(document.createTextNode(v.testo.slice(p + q.length)));
          } else t.textContent = v.testo;
          li.appendChild(t);
          li.addEventListener('mousedown', function (e) { e.preventDefault(); });   // il focus resta nel campo
          li.addEventListener('click', function () { evidenzia(i); alterna(k, true); });
          lista.appendChild(li);
        });
        if (!trovate.length) {
          var vuoto = document.createElement('li'); vuoto.className = 'autocomplete-vuoto'; vuoto.setAttribute('role', 'presentation');
          vuoto.textContent = 'Nessun risultato'; lista.appendChild(vuoto);
        }
        attiva = -1; campo.removeAttribute('aria-activedescendant');
        if (prima >= 0 && trovate.indexOf(prima) >= 0) evidenzia(trovate.indexOf(prima));
        apri();
      }
      function evidenzia(i) {
        var opz = $$('[role=option]', lista);
        opz.forEach(function (o, j) { o.classList.toggle('is-attiva', j === i); });
        attiva = i;
        if (i >= 0 && opz[i]) { campo.setAttribute('aria-activedescendant', opz[i].id); opz[i].scrollIntoView({ block: 'nearest' }); }
        else campo.removeAttribute('aria-activedescendant');
      }
      function annunciaRisultati() {
        clearTimeout(timerConta);
        timerConta = setTimeout(function () {
          annuncia(trovate.length ? trovate.length + (trovate.length === 1 ? ' risultato' : ' risultati') + ', usa le frecce per sceglierli' : 'Nessun risultato');
        }, 500);
      }

      // --- scegliere e togliere ---
      function sincronizza() {
        voci.forEach(function (v) { v.c.checked = scelti.indexOf(v.k) >= 0; });
        w.dispatchEvent(new CustomEvent('scelta-cambiata', { bubbles: true, detail: { valori: scelti.map(function (k) { return voci[k].c.value; }) } }));
      }
      function dopoCambio() {
        if (stato === 'errore' && scelti.length) { mettiStato(null); riepilogoCampo(campo, ''); }   // «scegline almeno uno» si chiude scegliendo
        if (stato === 'attenzione' && !pieno()) mettiStato(null);               // «il massimo è raggiunto» si chiude togliendo
        sincronizza(); disegnaChip();
      }
      function alterna(k, daElenco) {
        var i = scelti.indexOf(k), v = voci[k];
        if (i >= 0) {
          scelti.splice(i, 1); dopoCambio();
          annuncia('Tolto: ' + v.testo + '. ' + testoConta());
        } else if (pieno()) {
          var msg = 'Ne hai già scelti ' + max + ', il massimo: per aggiungere ' + v.testo + ', togline uno';
          mettiStato('attenzione', msg); annuncia(msg);
        } else {
          scelti.push(k); dopoCambio();
          annuncia('Aggiunto: ' + v.testo + '. ' + testoConta());
        }
        // scelta dall'elenco filtrato: il testo scritto si svuota e l'elenco torna intero, sulla stessa voce
        if (daElenco && campo.value) { campo.value = ''; disegnaElenco(); evidenzia(trovate.indexOf(k)); }
      }
      function togli(k, daMouse) {
        var pos = scelti.indexOf(k); if (pos < 0) return;
        var v = voci[k];
        scelti.splice(pos, 1); dopoCambio();
        annuncia('Tolto: ' + v.testo + '. ' + testoConta());
        // il focus va sulla × che ha preso il suo posto, o sulla precedente, o torna nel campo
        var bottoni = $$('.scelta-togli', chip);
        var dopo = bottoni[pos] || bottoni[pos - 1];
        metti(dopo || campo, daMouse);
      }

      chip.addEventListener('click', function (e) {
        var b = e.target.closest('.scelta-togli'); if (!b) return;
        togli(+b.getAttribute('data-voce'), e.detail > 0);
      });
      campo.addEventListener('input', function () { disegnaElenco(); if (trovate.length) evidenzia(0); annunciaRisultati(); });
      campo.addEventListener('click', function () { if (lista.hidden && !campo.disabled) disegnaElenco(); });
      campo.addEventListener('keydown', function (e) {
        var n = trovate.length;
        if (e.key === 'ArrowDown') {
          e.preventDefault();
          if (lista.hidden) { disegnaElenco(); if (e.altKey) return; n = trovate.length; }
          if (n) evidenzia(attiva < n - 1 ? attiva + 1 : 0);
        } else if (e.key === 'ArrowUp') {
          e.preventDefault();
          if (lista.hidden) { disegnaElenco(); n = trovate.length; }
          if (n) evidenzia(attiva > 0 ? attiva - 1 : n - 1);
        } else if (e.key === 'Enter') {
          if (!lista.hidden && attiva >= 0) { e.preventDefault(); alterna(trovate[attiva], true); }
          else if (!lista.hidden) e.preventDefault();   // Invio a elenco aperto non invia il modulo
        } else if (e.key === 'Escape') {
          if (!lista.hidden) { e.preventDefault(); chiudi(); }
          else if (campo.value) { e.preventDefault(); campo.value = ''; }
        } else if (e.key === 'Backspace') {
          if (!campo.value && campo.selectionStart === 0 && scelti.length) {
            e.preventDefault();
            var k = scelti[scelti.length - 1];
            scelti.pop(); dopoCambio();
            annuncia('Tolto: ' + voci[k].testo + '. ' + testoConta());
          }
        } else if (e.key === 'Tab') chiudi();
      });
      campo.addEventListener('blur', function () { setTimeout(function () { if (document.activeElement !== campo) chiudi(); }, 150); });
      freccia.addEventListener('mousedown', function (e) { e.preventDefault(); });
      freccia.addEventListener('click', function () {
        if (lista.hidden) { campo.value = ''; disegnaElenco(); } else chiudi();
        metti(campo, true);
      });
      // si valida da sé: obbligatorio se porta data-scelta-richiesta (il messaggio); all'invio la voce va nel riepilogo
      // e porta al campo con l'elenco (le checkbox sono nascoste)
      registraValidazione(w, function () {
        var msg = w.getAttribute('data-scelta-richiesta');
        if (spento || !msg || scelti.length) return [];
        mettiStato('errore', msg);
        return [{ campo: campo, testo: msg }];
      });
      disegnaChip();
    }

    /* ------------------------------------------------------------------------
       2. CODICE VIA SMS: REINVIO E SCADENZA
       .otp-reinvio dentro il gruppo del codice (caselle .form-otp-boxed o campo unico .form-group-boxed), dopo la nota.
       In attesa: «Non hai ricevuto il codice?» e sotto «Puoi chiederne un altro tra 0:30» che scende ogni secondo.
       Il conto alla rovescia NON è una regione live (parlerebbe ogni secondo): chi lo raggiunge legge il valore di quel
       momento; si annuncia una volta sola la fine dell'attesa («Ora puoi chiedere un nuovo codice»). Poi «Invialo di
       nuovo» (bottone). Il codice scaduto è uno stato di attenzione del gruppo, col messaggio e il bottone subito attivo.
       Il tempo si legge da Date.now() (un timer rallentato in una scheda in secondo piano non sposta la scadenza).
       ------------------------------------------------------------------------ */
    function mmss(s) { return Math.floor(s / 60) + ':' + ('0' + (s % 60)).slice(-2); }
    function iniziaReinvio(r) {
      if (r.hasAttribute('data-otp-pronto')) return;
      r.setAttribute('data-otp-pronto', '');
      var g = r.closest('.form-group'); if (!g) return;
      var etichetta = g.querySelector(':scope > legend, :scope > label.control-label');
      var caselle = $$('.input-group-otp input', g), unico = g.querySelector('input[data-otp-unico]');
      var campi = unico ? [unico] : caselle;
      var nota = g.querySelector(':scope > .note');
      var attesaS = +(r.getAttribute('data-otp-attesa') || 0), scadenzaS = +(r.getAttribute('data-otp-scadenza') || 0);
      var domanda = r.querySelector('.otp-reinvio-domanda'), invia = r.querySelector('.otp-reinvio-invia');
      invia.type = 'button';                                       // con lo script non invia il modulo
      var testoInvia = invia.textContent.trim();
      var attesa = document.createElement('p'); attesa.className = 'otp-reinvio-attesa';
      attesa.innerHTML = 'Puoi chiederne un altro tra <span class="otp-reinvio-conto"></span>';
      var contoEl = attesa.querySelector('.otp-reinvio-conto');
      r.insertBefore(attesa, invia);
      var annuncia = areaAnnunci(r);
      var testoDomanda = domanda.textContent;
      var fineAttesa = 0, fineCodice = 0, tic = null, esito = null, scaduto = false, invio = false;

      function descrizione() {
        var d = (esito ? esito.id + ' ' : '') + (nota ? nota.id : '');
        campi.forEach(function (c) { if (d.trim()) c.setAttribute('aria-describedby', d.trim()); });
      }
      function mostra() {
        var resta = Math.max(0, Math.ceil((fineAttesa - Date.now()) / 1000));
        var aspetta = resta > 0 && !scaduto;
        attesa.hidden = !aspetta; invia.hidden = aspetta;
        if (aspetta) contoEl.textContent = mmss(resta);
        r.classList.toggle('is-attesa', aspetta);
        return aspetta;
      }
      function ciclo() {
        var prima = !attesa.hidden;
        var ora = mostra();
        if (prima && !ora && !scaduto) {
          domanda.textContent = testoDomanda;
          annuncia('Ora puoi chiedere un nuovo codice');
        }
        if (fineCodice && !scaduto && Date.now() >= fineCodice) scadi(true);
        if (!ora && !fineCodice) { clearInterval(tic); tic = null; }
      }
      function avvia() { clearInterval(tic); tic = setInterval(ciclo, 250); ciclo(); }
      function scadi(annuncio) {
        scaduto = true; fineCodice = 0;
        g.classList.remove('has-error', 'has-success'); g.classList.add('has-warning');
        campi.forEach(function (c) { c.removeAttribute('aria-invalid'); });
        if (etichetta) iconaEtichetta(etichetta, 'attenzione');
        $$(':scope > .help-block', g).forEach(function (h) { h.remove(); });
        esito = document.createElement('span'); esito.className = 'help-block'; esito.id = (nota && nota.id ? nota.id.replace(/-nota$/, '') : id('otp')) + '-scaduto';
        esito.textContent = 'Il codice è scaduto: chiedine uno nuovo';
        g.insertBefore(esito, nota || r);
        descrizione();
        domanda.hidden = true;
        invia.textContent = 'Invia un nuovo codice'; invia.removeAttribute('aria-describedby');
        mostra();
        if (annuncio) annuncia('Il codice è scaduto: chiedine uno nuovo con il bottone sotto il campo');
      }
      function torna() {   // via lo stato di scaduto o di errore: il nuovo codice è un'altra prova
        scaduto = false;
        g.classList.remove('has-warning', 'has-error');
        campi.forEach(function (c) { c.removeAttribute('aria-invalid'); c.value = ''; c.dispatchEvent(new Event('input', { bubbles: true })); });
        if (etichetta) iconaEtichetta(etichetta, null);
        $$(':scope > .help-block', g).forEach(function (h) { h.remove(); });
        esito = null; descrizione();
        domanda.hidden = false;
        invia.textContent = testoInvia; invia.setAttribute('aria-describedby', domanda.id);
      }
      invia.addEventListener('click', function (e) {
        if (invio) return;
        invio = true;
        var daMouse = e.detail > 0;
        // in produzione è una chiamata al servizio; qui un'attesa breve. Il bottone resta dov'è (il focus non si perde).
        invia.setAttribute('aria-disabled', 'true'); invia.classList.add('is-invio');
        invia.innerHTML = '<span class="attesa-anello" aria-hidden="true"></span>Invio in corso…';
        annuncia('Invio in corso');
        setTimeout(function () {
          invio = false;
          invia.removeAttribute('aria-disabled'); invia.classList.remove('is-invio');
          torna();
          domanda.textContent = 'Ti abbiamo mandato un nuovo codice.';
          fineAttesa = Date.now() + attesaS * 1000;
          if (scadenzaS) fineCodice = Date.now() + scadenzaS * 1000;
          avvia();
          metti(campi[0], daMouse);     // il passo dopo è scrivere il codice nuovo
          annuncia('Nuovo codice inviato.' + (attesaS ? ' Puoi chiederne un altro tra ' + attesaS + ' secondi' : ''));
        }, +(r.getAttribute('data-otp-invio-ms') || 800));
      });

      if (r.getAttribute('data-otp-stato') === 'scaduto') {
        // stato scritto dal server: l'esito c'è già, lo si adotta
        scaduto = true;
        esito = g.querySelector(':scope > .help-block');
        domanda.hidden = true; invia.textContent = 'Invia un nuovo codice'; invia.removeAttribute('aria-describedby');
        mostra();
      } else {
        fineAttesa = Date.now() + attesaS * 1000;
        if (scadenzaS) fineCodice = Date.now() + scadenzaS * 1000;
        if (attesaS || scadenzaS) avvia(); else mostra();
      }
    }

    /* ------------------------------------------------------------------------
       3. CODICE IN UN CAMPO UNICO (prova): restano solo le cifre. Incollare «482 913» o «482-913» dà «482913». Niente
       maxlength (senza script taglierebbe «482 913» a «482 91»): la lunghezza la controlla la validazione del modulo
       (data-lunghezza, data-errore-lunghezza) e il messaggio dice che cosa fare.
       ------------------------------------------------------------------------ */
    function iniziaUnico(c) {
      if (c.hasAttribute('data-otp-unico-pronto')) return;
      c.setAttribute('data-otp-unico-pronto', '');
      c.addEventListener('paste', function (e) {
        var t = (e.clipboardData || window.clipboardData).getData('text'); if (!t) return;
        e.preventDefault();
        var cifre = t.replace(/\D/g, '');
        var a = c.selectionStart, b = c.selectionEnd;
        var v = (c.value.slice(0, a) + cifre + c.value.slice(b)).replace(/\D/g, '');
        c.value = v; c.setSelectionRange(v.length, v.length);
        c.dispatchEvent(new Event('input', { bubbles: true }));
      });
      c.addEventListener('input', function () {
        var v = c.value.replace(/\D/g, '');
        if (v !== c.value) { var p = Math.min(v.length, c.selectionStart || v.length); c.value = v; c.setSelectionRange(p, p); }
      });
    }
    return { sceltaMultipla: iniziaSceltaMultipla, reinvio: iniziaReinvio, unico: iniziaUnico };
  })();

  /* ------------------------------------------------------------------------
     Prove da decidere (02/10 notte). Non vanno nel modulo vero.
     fieldset[data-prova-stacco="<id>"]: le radio scrivono data-stacco (24 · 16 · 16-24) sul pezzo <id>; un <output>
       [data-prova-stacco-misura] dice l'altezza del pezzo alla larghezza della finestra.
     [data-svuota-campo]: la × di un campo semplice (non ricerca né autocomplete): compare col valore, svuota, torna al campo.
     ------------------------------------------------------------------------ */
  function iniziaProvaStacco(fs) {
    var pezzo = document.getElementById(fs.getAttribute('data-prova-stacco'));
    if (!pezzo) return;
    var misura = document.querySelector('[data-prova-stacco-misura="' + pezzo.id + '"]');
    var NOMI = { '24': '24 ovunque', '16': '16 ovunque', '16-24': '16 a xs, 24 da sm' };
    function scrivi() {
      var r = fs.querySelector('input[type=radio]:checked'); if (!r) return;
      pezzo.setAttribute('data-stacco', r.value);
      if (misura) misura.textContent = 'Stacco ' + NOMI[r.value] + ': il pezzo è alto ' + Math.round(pezzo.getBoundingClientRect().height) + ' px a questa larghezza';
    }
    $$('input[type=radio]', fs).forEach(function (r) { r.addEventListener('change', scrivi); });
    window.addEventListener('resize', scrivi);
    scrivi();
  }
  function iniziaSvuotaCampo(b) {
    var g = b.closest('.form-group'), c = g && g.querySelector('.form-control');
    if (!c) return;
    function mostra() { b.hidden = !c.value; }
    c.addEventListener('input', mostra);
    b.addEventListener('click', function () { c.value = ''; mostra(); c.focus(); annuncia('Campo svuotato'); });
    mostra();
  }

  /* ========================================================================
     ZENIT (02/10): quattro pattern della libreria app Zenit portati nel modulo. IN PROVA.
     (relazione: consegna/nuova-ui-moduli/ZENIT-PATTERN.md)
       input[aria-disabled=true] (radio, checkbox)   scelta NON disponibile col motivo scritto: resta raggiungibile e
                                 leggibile (aria-describedby sul motivo), ma il clic, lo Spazio e le frecce non la
                                 scelgono; si annuncia il motivo. La tendina custom fa lo stesso con v.non (iniziaTendina).
       fieldset[data-indirizzi-salvati]   indirizzi salvati a radio; il radio con aria-controls («Un altro indirizzo»)
                                 rivela il blocco della ricerca e dei campi; chiuso, i suoi campi sono spenti (non si
                                 validano e non si inviano)
       fieldset[data-importo-intervallo]  importo «Da» / «A»: cifre, A non sotto Da, errore sul campo che sbaglia e nel
                                 riepilogo; i filtri lo leggono con limitiImporto()
     ======================================================================== */
  // importo scritto all'italiana: «50», «50,5», «1.250,00», con o senza «€». Vuoto → null, sbagliato → NaN
  function leggiImporto(testo) {
    var t = String(testo || '').replace(/[\s€]/g, '');
    if (!t) return null;
    if (!/^(\d{1,3}(\.\d{3})+|\d+)(,\d{1,2})?$/.test(t)) return NaN;
    return parseFloat(t.replace(/\./g, '').replace(',', '.'));
  }
  function euroBreve(n) {
    var p = (n % 1 ? n.toFixed(2) : String(n)).split('.');
    return p[0].replace(/\B(?=(\d{3})+(?!\d))/g, '.') + (p[1] ? ',' + p[1] : '') + ' €';
  }
  // i limiti validi dell'intervallo (un «A» sotto «Da» non vale finché non si corregge)
  function limitiImporto(fs) {
    var da = leggiImporto(fs.querySelector('[data-importo-da]').value), a = leggiImporto(fs.querySelector('[data-importo-a]').value);
    if (isNaN(da)) da = null;
    if (isNaN(a)) a = null;
    if (da != null && a != null && a < da) a = null;
    return { da: da, a: a };
  }
  function azzeraImporto(fs) { if (fs._azzera) fs._azzera(); }

  function iniziaImportoIntervallo(fs) {
    if (fs.hasAttribute('data-zenit-pronto')) return;
    fs.setAttribute('data-zenit-pronto', '');
    var da = fs.querySelector('[data-importo-da]'), a = fs.querySelector('[data-importo-a]'), nota = fs.querySelector('.note');
    var msg = new Map();
    // errore sul campo che sbaglia, sopra la nota del gruppo (come «Dal» e «Al» dell'altro periodo)
    function errore(c, testo) {
      var g = c.closest('.form-group'), m = msg.get(c);
      if (testo && !m) {
        m = document.createElement('span'); m.className = 'help-block importo-errore'; m.id = id('importo-errore');
        nota.parentNode.insertBefore(m, nota); msg.set(c, m);
        g.classList.add('has-error'); c.setAttribute('aria-invalid', 'true'); iconaEtichetta(etichetta(c), 'errore');
        aggiungiDescrizione(c, m.id);
      }
      if (testo && m.textContent !== testo) { m.textContent = testo; annuncia(testo); }
      riepilogoCampo(c, testo);
      if (!testo && m) {
        togliDescrizione(c, m.id); m.remove(); msg.delete(c);
        g.classList.remove('has-error'); c.removeAttribute('aria-invalid'); iconaEtichetta(etichetta(c), null);
      }
      var mD = msg.get(da), mA = msg.get(a);   // l'ordine dei messaggi segue quello dei campi
      if (mD && mA && (mD.compareDocumentPosition(mA) & Node.DOCUMENT_POSITION_PRECEDING)) nota.parentNode.insertBefore(mD, mA);
    }
    function controlla() {
      var vD = leggiImporto(da.value), vA = leggiImporto(a.value), cifre = 'Scrivi l’importo in cifre, per esempio 50 o 50,50';
      var eD = isNaN(vD) ? cifre : '', eA = isNaN(vA) ? cifre : '';
      if (!eD && !eA && vD != null && vA != null && vA < vD) eA = 'L’importo massimo deve essere almeno ' + euroBreve(vD);
      errore(da, eD); errore(a, eA);
    }
    [da, a].forEach(function (c) {
      c.addEventListener('change', controlla);
      c.addEventListener('input', function () { if (msg.size) controlla(); });   // l'errore sparisce appena l'importo torna giusto
    });
    fs._azzera = function () {
      da.value = ''; a.value = ''; controlla();
      [da, a].forEach(function (c) { c.dispatchEvent(new Event('input', { bubbles: true })); });   // l'etichetta del kit torna giù
    };
    registraValidazione(fs, function () {
      if (fs.closest('[hidden]') || da.disabled) return [];
      controlla();
      return [da, a].filter(function (c) { return msg.has(c); }).map(function (c) { return { campo: c, testo: msg.get(c).textContent }; });
    });
  }

  function iniziaIndirizziSalvati(fs) {
    if (fs.hasAttribute('data-zenit-pronto')) return;
    fs.setAttribute('data-zenit-pronto', '');
    var radio = $$('input[type=radio]', fs).filter(function (r) { return r.closest('fieldset') === fs; });
    function aggiorna() {
      radio.forEach(function (r) {
        var b = r.getAttribute('aria-controls') && document.getElementById(r.getAttribute('aria-controls'));
        if (!b) return;
        var aperto = r.checked, campi = b.querySelector('.indirizzo-campi'), cerca = b.querySelector('.indirizzo-cerca input.form-control');
        b.hidden = !aperto;
        $$('input, select, textarea', b).forEach(function (c) {
          // chiuso: tutto spento (non si valida, non si invia). Aperto: la ricerca sì; i campi seguono il loro blocco
          // (iniziaIndirizzo li apre con una scelta o con «Inseriscilo a mano») e sono richiesti solo adesso: senza
          // script il blocco resta in vista e facoltativo
          c.disabled = !aperto || !!(campi && campi.contains(c) && campi.hidden);
          if (c.hasAttribute('data-richiesto-se-scelto')) c.required = aperto;
          if (!aperto && c.closest('.form-group') && c.closest('.form-group').classList.contains('has-error')) { togliErrore(c); togliDalRiepilogo(c); }
        });
        if (cerca) cerca.required = aperto && !!campi && campi.hidden;
      });
    }
    fs.addEventListener('change', function (e) { if (radio.indexOf(e.target) >= 0) aggiorna(); });
    aggiorna();
  }

  // scelta non disponibile (radio o checkbox con aria-disabled): niente scelta, si dice perché
  function motivoDi(i) {
    return (i.getAttribute('aria-describedby') || '').split(/\s+/).map(function (x) { return x && document.getElementById(x); })
      .filter(function (x) { return x && x.classList.contains('tag-non-disponibile'); }).map(function (x) { return x.textContent.trim(); })[0] || '';
  }
  document.addEventListener('click', function (e) {
    var i = e.target;
    if (!i.matches || !i.matches('input[aria-disabled=true]:is([type=radio], [type=checkbox])')) return;
    e.preventDefault();   // il browser rimette la scelta di prima
    var l = document.getElementById((i.getAttribute('aria-labelledby') || '').split(/\s+/)[0]), m = motivoDi(i);
    annuncia((l ? l.textContent.trim() + ': ' : '') + 'non disponibile' + (m ? ', ' + m.charAt(0).toLowerCase() + m.slice(1) : ''));
  }, true);

  function avvia() {
    iniziaPopover();
    $$('form[data-valida]').forEach(iniziaValidazione);
    $$('textarea[data-contatore]').forEach(iniziaContatore);
    $$('input[data-autocomplete]').forEach(iniziaAutocomplete);
    $$('input[data-calendario]').forEach(iniziaCalendario);
    $$('input[data-orario]').forEach(iniziaOrario);
    $$('[data-carica-multiplo]').forEach(iniziaCaricaMultiplo);
    $$('.input-group[data-otp]').forEach(iniziaOtp);
    $$('[data-codice-sconto]').forEach(iniziaSconto);
    $$('fieldset[data-chiudi-risposta]').forEach(iniziaRisposta);
    $$('[data-carica]').forEach(iniziaCarica);
    $$('fieldset[data-periodo]').forEach(iniziaPeriodo);
    $$('input[data-salva-subito]').forEach(iniziaSalvaSubito);
    $$('[data-togli-file]').forEach(iniziaTogliFile);
    $$('[data-tendina]').forEach(iniziaTendina);
    $$('input[data-iban]').forEach(iniziaIban);
    $$('input[data-requisiti]').forEach(iniziaRequisiti);
    // controlli nuovi del 02/10 (ricerca e indirizzo, quantità, date, più scelte e codice)
    $$('[data-ricerca-pagina]').forEach(Ricerca.pagina);
    $$('fieldset[data-indirizzo]').forEach(Ricerca.indirizzo);
    $$('[data-filtri]').forEach(Ricerca.filtri);
    $$('[data-stepper]').forEach(Numeri.stepper);
    $$('[data-cursore]').forEach(Numeri.cursore);
    $$('[data-segmentato]').forEach(Numeri.segmentato);
    $$('fieldset[data-intervallo]').forEach(Date_.intervallo);
    $$('fieldset[data-scadenza]').forEach(Date_.scadenza);
    $$('[data-scelta-multipla]').forEach(Selezione.sceltaMultipla);
    $$('input[data-otp-unico]').forEach(Selezione.unico);
    $$('.otp-reinvio').forEach(Selezione.reinvio);
    $$('fieldset[data-prova-stacco]').forEach(iniziaProvaStacco);
    $$('[data-svuota-campo]').forEach(iniziaSvuotaCampo);
    // pattern Zenit (02/10)
    $$('fieldset[data-importo-intervallo]').forEach(iniziaImportoIntervallo);
    $$('fieldset[data-indirizzi-salvati]').forEach(iniziaIndirizziSalvati);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', avvia); else avvia();
})();
