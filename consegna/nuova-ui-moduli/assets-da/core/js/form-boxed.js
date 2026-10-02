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
    valido: BASE + 'app/generic/img/input-state-success.svg'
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
    var i = document.createElement('img'); i.src = ICONE[tipo]; i.alt = tipo === 'errore' ? 'Errore:' : 'Valido:';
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
    function contaRiepilogo() {
      var titolo = riepilogo.querySelector('[data-riepilogo-titolo]'), n = $$('li', riepilogo).length;
      if (titolo) titolo.textContent = n === 1 ? 'Controlla 1 campo' : 'Controlla ' + n + ' campi';
      return n;
    }
    // Corretto un campo, la sua voce esce dal riepilogo e il conteggio scende; all'ultima il riepilogo si chiude.
    function togliDalRiepilogo(c) {
      if (!riepilogo || riepilogo.hidden || !c || !c.id) return;
      var a = riepilogo.querySelector('a[href="#' + c.id + '"]'); if (!a) return;
      var li = a.closest('li'), fermo = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
      function via() { li.remove(); if (!contaRiepilogo()) { riepilogo.hidden = true; annuncia('Tutti i campi sono a posto'); } }
      if (fermo) via(); else { li.classList.add('esce'); setTimeout(via, 150); }   // la voce sfuma prima di uscire
    }
    form.addEventListener('submit', function (e) {
      inviato = true;
      var errori = [], visti = [];
      $$('input, select, textarea', form).forEach(function (c) {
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
      contaRiepilogo();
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
      if (!inviato || !c.matches || !c.matches('input, select, textarea')) return;
      if (c.getAttribute('aria-invalid') === 'true' || c.closest('.has-error')) valuta(c);
    });
    form.addEventListener('change', function (e) {
      if (inviato && e.target.type === 'checkbox' && e.target.getAttribute('aria-invalid') === 'true') valuta(e.target);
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
      li.innerHTML = media(v) + '<span class="tendina-testo"><span class="tendina-titolo">' + v.testo + '</span>' +
        (v.dettaglio ? '<span class="tendina-dettaglio">' + v.dettaglio + '</span>' : '') + '</span>' +
        (mostraValore ? '<span class="tendina-codice">' + v.v + '</span>' : (v.extra ? '<span class="tendina-codice">' + v.extra + '</span>' : ''));
      li.addEventListener('mousedown', function (e) { e.preventDefault(); });
      li.addEventListener('click', function () { scegli(k); chiudi(); fuocoSenzaAnello(t); });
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
    t.addEventListener('click', function () { if (t.getAttribute('aria-disabled') === 'true') return; if (lista.hidden) apri(); else chiudi(); });
    t.addEventListener('keydown', function (e) {
      if (t.getAttribute('aria-disabled') === 'true' && e.key !== 'Tab') { e.preventDefault(); return; }
      var k = e.key, aperta = !lista.hidden;
      if (!aperta && (k === 'Enter' || k === ' ' || k === 'ArrowDown' || k === 'ArrowUp')) { e.preventDefault(); apri(); return; }
      if (aperta) {
        if (k === 'ArrowDown') { e.preventDefault(); evidenzia(attiva + 1); }
        else if (k === 'ArrowUp') { e.preventDefault(); if (e.altKey) { scegli(attiva); chiudi(); } else evidenzia(attiva - 1); }
        else if (k === 'Home') { e.preventDefault(); evidenzia(0); }
        else if (k === 'End') { e.preventDefault(); evidenzia(voci.length - 1); }
        else if (k === 'Enter' || k === ' ') { e.preventDefault(); scegli(attiva); chiudi(); }
        else if (k === 'Escape') { e.preventDefault(); chiudi(); }
        else if (k === 'Tab') { scegli(attiva); chiudi(); }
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
     aria-busy e aria-disabled finché non arrivano; la nota dice che cosa si sta caricando. */
  function iniziaCarica(t) {
    var g = t.closest('.form-group'), nota = document.getElementById((t.getAttribute('aria-describedby') || '').split(' ')[0]);
    var base = nota ? nota.textContent : '';
    g.classList.add('is-caricamento'); t.setAttribute('aria-busy', 'true'); t.setAttribute('aria-disabled', 'true');
    if (nota && t.dataset.caricaTesto) nota.textContent = t.dataset.caricaTesto;
    setTimeout(function () {
      g.classList.remove('is-caricamento'); t.removeAttribute('aria-busy'); t.removeAttribute('aria-disabled');
      if (nota) nota.textContent = base;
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
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', avvia); else avvia();
})();
