/* ==========================================================================
   numeri/script.js — Quantità e scelte brevi (02/10). IN PROVA, DA VALIDARE.
   Nessuna dipendenza, nessuna variabile globale. Si accende dagli attributi:

     [data-stepper]     .form-group con input[role=spinbutton] e i due bottoni [data-stepper-meno] / [data-stepper-piu]
     [data-cursore]     fieldset con input[type=range] e un campo di testo collegato
     [data-segmentato]  fieldset di radio; ogni radio con data-mostra="<id>" mostra quel blocco e nasconde gli altri
                        [data-segmentato-pannello] della stessa riga

   Idempotente: un elemento già acceso porta data-numeri-pronto e non si riaccende.
   Gli errori usano il markup di form-boxed.js (.has-error, icona nell'etichetta, .help-block prima della nota) e
   ne rispettano la validazione all'invio: lo script scrive su ogni campo un pattern con i valori ammessi e tiene
   data-errore-formato allineato al messaggio giusto, così form[data-valida] dice la stessa cosa nel riepilogo.
   ========================================================================== */
(function () {
  'use strict';

  // risorse accanto a form-boxed.js, come fa lui; altrimenti la radice del sito
  var BASE = (function () {
    var s = Array.prototype.filter.call(document.scripts, function (x) { return /core\/js\/form-boxed\.js/.test(x.src); })[0];
    return s ? s.src.replace(/core\/js\/form-boxed\.js.*$/, '') : '/assets-da/';
  })();
  var ICONE = { errore: BASE + 'app/generic/img/input-state-error.svg', valido: BASE + 'app/generic/img/input-state-success.svg' };
  var uid = 0;
  function nuovoId(p) { uid += 1; return p + '-numeri-' + uid; }
  function $$(sel, ctx) { return Array.prototype.slice.call((ctx || document).querySelectorAll(sel)); }
  function num(x, d) { var n = parseFloat(x); return isNaN(n) ? d : n; }

  /* --- descrizioni e stati, nella forma di form-boxed.js ------------------- */
  function aggiungiDescr(c, id) {
    var d = (c.getAttribute('aria-describedby') || '').split(/\s+/).filter(Boolean);
    if (d.indexOf(id) < 0) d.unshift(id);
    c.setAttribute('aria-describedby', d.join(' '));
  }
  function togliDescr(c, id) {
    var d = (c.getAttribute('aria-describedby') || '').split(/\s+/).filter(function (x) { return x && x !== id; });
    if (d.length) c.setAttribute('aria-describedby', d.join(' ')); else c.removeAttribute('aria-describedby');
  }
  function etichetta(c) { var g = c.closest('.form-group'); return g && g.querySelector('label.control-label'); }
  function iconaStato(l, tipo) {
    if (!l) return;
    $$('.icon', l).forEach(function (ic) { if (ic.hasAttribute('data-stato') || ic.querySelector('img[src*="input-state-"]')) ic.remove(); });
    if (!tipo) return;
    var s = document.createElement('span'); s.className = 'icon'; s.setAttribute('data-stato', tipo);
    var i = document.createElement('img'); i.src = ICONE[tipo]; i.alt = tipo === 'errore' ? 'Errore:' : 'Valido:';
    s.appendChild(i); l.insertBefore(s, l.firstChild);
  }
  function mettiErrore(c, testo) {
    var g = c.closest('.form-group');
    $$('.help-block-success', g).forEach(function (m) { togliDescr(c, m.id); m.remove(); });
    g.classList.remove('has-success'); g.classList.add('has-error');
    c.setAttribute('aria-invalid', 'true');
    var msg = g.querySelector(':scope > .help-block:not(.help-block-success)');
    if (!msg) {
      msg = document.createElement('span'); msg.className = 'help-block'; msg.id = nuovoId('errore');
      g.querySelector(':scope > .input-group').insertAdjacentElement('afterend', msg);
    }
    if (msg.textContent !== testo) msg.textContent = testo;
    aggiungiDescr(c, msg.id);
    iconaStato(etichetta(c), 'errore');
  }
  function togliErrore(c) {
    var g = c.closest('.form-group');
    if (!g.classList.contains('has-error') && c.getAttribute('aria-invalid') !== 'true') return;
    g.classList.remove('has-error');
    c.removeAttribute('aria-invalid');
    $$(':scope > .help-block:not(.help-block-success)', g).forEach(function (m) { togliDescr(c, m.id); m.remove(); });
    var l = etichetta(c), ic = l && l.querySelector('.icon');
    if (ic && ic.querySelector('img[src*="error"]')) ic.remove();
    togliDalRiepilogo(c);
  }
  // corretto il valore, la sua voce esce dal riepilogo degli errori (come fa form-boxed.js per i suoi campi):
  // qui serve perché l'errore lo togliamo noi, mentre si usano − e + o le frecce, e form-boxed.js all'uscita non
  // ricontrolla un campo che non è più in errore
  function togliDalRiepilogo(c) {
    var form = c.form, r = form && form.querySelector('[data-riepilogo-errori]');
    var a = r && !r.hidden && c.id && r.querySelector('a[href="#' + c.id + '"]');
    if (!a) return;
    a.closest('li').remove();
    var n = r.querySelectorAll('li').length, t = r.querySelector('[data-riepilogo-titolo]');
    if (t && n) t.textContent = n === 1 ? 'Controlla 1 campo' : 'Controlla ' + n + ' campi';
    if (!n) r.hidden = true;
  }
  // il valore scritto: cifre, al più con «€» e gli spazi; «150,00» vale 150. Altrimenti NaN.
  function leggi(testo) {
    var t = String(testo).replace(/[\s €]/g, '').replace(/,0{1,2}$/, '');
    return /^-?\d+$/.test(t) ? parseInt(t, 10) : NaN;
  }
  // i valori ammessi come pattern, letto da form-boxed.js all'invio (fino a 500 valori; oltre, solo le cifre)
  function patternAmmessi(min, max, passo) {
    var v = [];
    for (var x = min; x <= max && v.length <= 500; x += passo) v.push(x);
    return v.length > 500 ? '\\d+' : v.join('|');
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
  // annuncio: l'output si svuota dopo 2 s, come nell'esempio APG (così lo stesso valore si può riannunciare)
  function annuncia(out, testo) {
    if (!out) return;
    clearTimeout(out._numeriTimer);
    out.textContent = '';
    setTimeout(function () { out.textContent = testo; }, 30);
    out._numeriTimer = setTimeout(function () { out.textContent = ''; }, 2000);
  }

  /* --- 1. STEPPER (W3C APG Spinbutton, esempio «Quantity Spin Button») ----- */
  function iniziaStepper(g) {
    var c = g.querySelector('input[role="spinbutton"]');
    var meno = g.querySelector('[data-stepper-meno]'), piu = g.querySelector('[data-stepper-piu]');
    var out = g.querySelector('[data-stepper-annuncio]');
    if (!c || !meno || !piu) return;
    var min = num(c.getAttribute('aria-valuemin'), 0), max = num(c.getAttribute('aria-valuemax'), 99);
    var passo = num(g.getAttribute('data-passo'), 1);
    var grande = num(g.getAttribute('data-passo-grande'), Math.max(passo, Math.round((max - min) / 5 / passo) * passo || passo));
    c.setAttribute('pattern', patternAmmessi(min, max, passo));

    function aggiorna() {
      var v = leggi(c.value), ok = !isNaN(v) && v >= min && v <= max;
      if (ok) { c.setAttribute('aria-valuenow', v); c.removeAttribute('aria-valuetext'); }
      else {
        c.removeAttribute('aria-valuenow');
        c.setAttribute('aria-valuetext', (c.value || '').trim() || 'vuoto');
      }
      var spento = c.disabled;
      if (!spento) {
        meno.setAttribute('aria-disabled', !isNaN(v) && v <= min ? 'true' : 'false');
        piu.setAttribute('aria-disabled', !isNaN(v) && v >= max ? 'true' : 'false');
      }
      return v;
    }
    function valida(mostra) {
      var v = leggi(c.value), m = messaggio(c, v, min, max, passo, g.getAttribute('data-unita') || '');
      if (m) c.dataset.erroreFormato = m;
      if (m && mostra) mettiErrore(c, m);
      else if (!m) togliErrore(c);
      return m;
    }
    function imposta(v, daBottone) {
      v = Math.min(max, Math.max(min, v));
      if (String(v) === c.value) { aggiorna(); return; }
      c.value = String(v);
      aggiorna();
      valida(false);   // un valore messo dai comandi è sempre nell'intervallo: se c'era un errore, sparisce
      c.dispatchEvent(new Event('input', { bubbles: true }));
      c.dispatchEvent(new Event('change', { bubbles: true }));
      if (daBottone) annuncia(out, String(v));
    }
    function base() { var v = leggi(c.value); return isNaN(v) ? null : v; }
    function passa(delta, daBottone) {
      var b = base();
      if (b === null) imposta(min, daBottone);
      else imposta(b + delta, daBottone);
    }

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
    // mentre si scrive: solo cifre accettate dalla tastiera numerica; l'errore si toglie appena il valore torna giusto,
    // si mostra all'uscita dal campo (GOV.UK: non interrompere mentre si scrive)
    c.addEventListener('input', function () { aggiorna(); if (g.classList.contains('has-error')) valida(true); else valida(false); });
    c.addEventListener('change', function () { aggiorna(); valida(true); });
    [meno, piu].forEach(function (b) {
      // il focus resta dov'era (sul campo, se c'era): niente tastiera che si apre su mobile toccando − o +
      b.addEventListener('mousedown', function (e) { e.preventDefault(); });
      b.addEventListener('click', function () {
        if (c.disabled || b.getAttribute('aria-disabled') === 'true') return;
        passa(b === piu ? passo : -passo, true);
      });
    });
    // form-boxed.js, dopo il primo invio, ricontrolla all'uscita i campi in errore con le sue regole (pattern):
    // lo stesso esito, ma ripristiniamo il messaggio specifico («Al massimo 10 pezzi») se lo avesse riscritto
    document.addEventListener('focusout', function (e) { if (e.target === c && g.classList.contains('has-error')) valida(true); });
    aggiorna();
    if (g.classList.contains('has-error')) valida(true); else valida(false);
  }

  /* --- 2. CURSORE CON CAMPO COLLEGATO (W3C APG Slider) --------------------- */
  function iniziaCursore(fs) {
    var r = fs.querySelector('input[type="range"]');
    var c = fs.querySelector('.form-group input.form-control');
    if (!r || !c) return;
    var min = num(r.min, 0), max = num(r.max, 100), passo = num(r.step, 1);
    var grande = num(r.getAttribute('data-passo-grande'), passo * Math.max(1, Math.round((max - min) / 10 / passo)));
    var unita = r.getAttribute('data-unita') || ' €', parola = r.getAttribute('data-unita-lettura') || 'euro';
    c.setAttribute('pattern', patternAmmessi(min, max, passo));

    function pieno() {
      var p = ((num(r.value, min) - min) / (max - min)) * 100;
      r.style.setProperty('--pieno', p + '%');
      r.setAttribute('aria-valuetext', r.value + ' ' + parola);
    }
    function valida(mostra) {
      var v = leggi(c.value), m = messaggio(c, v, min, max, passo, unita);
      if (m) c.dataset.erroreFormato = m;
      if (m && mostra) mettiErrore(c, m); else if (!m) togliErrore(c);
      return m;
    }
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
      var v = leggi(c.value), m = valida(fs.querySelector('.has-error') !== null);
      if (!m && !isNaN(v)) { r.value = v; pieno(); }
    });
    c.addEventListener('change', function () { valida(true); });
    document.addEventListener('focusout', function (e) { if (e.target === c && c.closest('.form-group').classList.contains('has-error')) valida(true); });
    pieno();
    valida(false);
  }

  /* --- 3. SEGMENTATO (W3C APG Radio Group) --------------------------------- */
  // I radio nativi fanno già tutto: Tab entra sul scelto, le frecce scelgono. Qui solo i campi che cambiano.
  function iniziaSegmentato(fs) {
    var radio = $$('input[type="radio"][data-mostra]', fs);
    if (!radio.length) return;
    var pannelli = radio.map(function (x) { return document.getElementById(x.getAttribute('data-mostra')); }).filter(Boolean);
    function mostra() {
      radio.forEach(function (x) {
        var p = document.getElementById(x.getAttribute('data-mostra')); if (!p) return;
        p.hidden = !x.checked;
        // nascosto = non si compila e non si invia (né si valida)
        $$('input, select, textarea', p).forEach(function (c) { c.disabled = !x.checked; });
      });
    }
    radio.forEach(function (x) { x.addEventListener('change', mostra); });
    if (pannelli.length) mostra();
  }

  function inizia(ctx) {
    $$('[data-stepper]:not([data-numeri-pronto])', ctx).forEach(function (g) { g.setAttribute('data-numeri-pronto', ''); iniziaStepper(g); });
    $$('[data-cursore]:not([data-numeri-pronto])', ctx).forEach(function (f) { f.setAttribute('data-numeri-pronto', ''); iniziaCursore(f); });
    $$('[data-segmentato]:not([data-numeri-pronto])', ctx).forEach(function (f) { f.setAttribute('data-numeri-pronto', ''); iniziaSegmentato(f); });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { inizia(document); });
  else inizia(document);
})();
