/* ==========================================================================
   selezione.js — «Più scelte e codice» (Poste.it, nuova UI dei moduli). IN PROVA.
   Si carica dopo form-boxed.js. Nessuna dipendenza, nessuna variabile globale,
   idempotente (rilanciarlo non raddoppia niente). Tutto è miglioramento
   progressivo: senza questo file le scelte restano chip a checkbox e il
   bottone «Invialo di nuovo» invia il modulo.

     [data-scelta-multipla]   chip a checkbox → campo con elenco e scelte come chip
                              (W3C APG Combobox, listbox aria-multiselectable)
       data-scelta-id         id del campo che nasce
       data-scelta-max        quante scelte al massimo (0 = senza limite)
       data-scelta-nessuna    testo del contatore a zero («Nessun servizio scelto»)
       data-scelta-elenco     complemento del nome della freccia («Elenco dei servizi»)
     .otp-reinvio             «Non hai ricevuto il codice? Invialo di nuovo» con l'attesa
       data-otp-attesa        secondi prima di poter chiedere un altro codice (0 = subito)
       data-otp-scadenza      secondi di validità del codice (facoltativo): poi «codice scaduto»
       data-otp-stato="scaduto"  il codice è già scaduto (stato scritto dal server)
     input[data-otp-unico]    codice in un campo unico: solo cifre, incolla «123 456»
   ========================================================================== */
(function () {
  'use strict';

  var uid = 0;
  function nuovoId(p) { uid += 1; return 'sel-' + p + '-' + uid; }
  function $$(sel, ctx) { return Array.prototype.slice.call((ctx || document).querySelectorAll(sel)); }
  function normalizza(s) { return s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, ''); }
  // Le risorse stanno accanto a form-boxed.js (…/assets-da/core/js/form-boxed.js → …/assets-da/), come fa quel file.
  var BASE = (function () {
    var s = $$('script[src]').filter(function (x) { return /core\/js\/form-boxed\.js/.test(x.src); })[0];
    return s ? s.src.replace(/core\/js\/form-boxed\.js.*$/, '') : '/assets-da/';
  })();
  var SPRITE = BASE + 'core/img/iconset/sprite.svg';
  var STATO = {
    errore: { classe: 'has-error', img: 'input-state-error.svg', alt: 'Errore:' },
    attenzione: { classe: 'has-warning', img: 'input-state-warning.svg', alt: 'Attenzione:' }
  };
  function svg(nome) {
    return '<svg focusable="false" aria-hidden="true"><use xlink:href="' + SPRITE + '#' + nome + '" href="' + SPRITE + '#' + nome + '"></use></svg>';
  }
  // Il focus spostato dallo script dopo un clic non è navigazione da tastiera: il kit (utilita.js) accende il focus
  // ring per ogni focus non preceduto da un clic, quindi lo marchiamo come fa form-boxed.js.
  function metti(el, daMouse) { if (daMouse) el.classList.add('focus-mouse'); el.focus(); }
  // Un'area di annuncio per componente, «polite»: si svuota e si riscrive, così lo stesso testo si annuncia di nuovo.
  function areaAnnunci(dove) {
    var a = document.createElement('span');
    a.className = 'sr-only'; a.setAttribute('role', 'status'); a.setAttribute('aria-live', 'polite');
    dove.appendChild(a);
    var t;
    return function (testo) { clearTimeout(t); a.textContent = ''; t = setTimeout(function () { a.textContent = testo; }, 60); };
  }
  // icona di stato nell'etichetta (stessa grammatica di form-boxed.js: .icon con l'img e il testo alternativo)
  function iconaStato(etichetta, stato) {
    $$('.icon', etichetta).forEach(function (i) { if (i.querySelector('img[src*="input-state-"]')) i.remove(); });
    if (!stato) return;
    var s = document.createElement('span'); s.className = 'icon';
    s.innerHTML = '<img src="' + BASE + 'app/generic/img/' + STATO[stato].img + '" alt="' + STATO[stato].alt + '">';
    etichetta.insertBefore(s, etichetta.firstChild);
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
    var idCampo = w.getAttribute('data-scelta-id') || nuovoId('scelta');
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
      iconaStato(etichetta, nuovo);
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
      if (stato === 'errore' && scelti.length) mettiStato(null);              // un errore «scegline almeno uno» si chiude scegliendo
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
      if (etichetta) iconaStato(etichetta, 'attenzione');
      $$(':scope > .help-block', g).forEach(function (h) { h.remove(); });
      esito = document.createElement('span'); esito.className = 'help-block'; esito.id = (nota && nota.id ? nota.id.replace(/-nota$/, '') : nuovoId('otp')) + '-scaduto';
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
      if (etichetta) iconaStato(etichetta, null);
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
     3. CODICE IN UN CAMPO UNICO (prova): solo cifre, al massimo 6. Incollare «123 456» o «123-456» dà «123456»
     (maxlength da solo taglierebbe a «123 45»: GOV.UK chiede di accettare spazi e trattini).
     ------------------------------------------------------------------------ */
  function iniziaUnico(c) {
    if (c.hasAttribute('data-otp-unico-pronto')) return;
    c.setAttribute('data-otp-unico-pronto', '');
    var max = +(c.getAttribute('maxlength') || 6);
    c.addEventListener('paste', function (e) {
      var t = (e.clipboardData || window.clipboardData).getData('text'); if (!t) return;
      e.preventDefault();
      var cifre = t.replace(/\D/g, '');
      var a = c.selectionStart, b = c.selectionEnd;
      var v = (c.value.slice(0, a) + cifre + c.value.slice(b)).replace(/\D/g, '').slice(0, max);
      c.value = v; c.setSelectionRange(v.length, v.length);
      c.dispatchEvent(new Event('input', { bubbles: true }));
    });
    c.addEventListener('input', function () {
      var v = c.value.replace(/\D/g, '').slice(0, max);
      if (v !== c.value) { var p = Math.min(v.length, c.selectionStart || v.length); c.value = v; c.setSelectionRange(p, p); }
    });
  }

  function avvia() {
    $$('[data-scelta-multipla]').forEach(iniziaSceltaMultipla);
    $$('input[data-otp-unico]').forEach(iniziaUnico);
    $$('.otp-reinvio').forEach(iniziaReinvio);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', avvia); else avvia();
})();
