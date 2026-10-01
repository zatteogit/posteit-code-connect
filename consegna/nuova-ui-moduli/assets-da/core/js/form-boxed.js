/* form-boxed.js — FACOLTATIVO. Nuova UI degli elementi di modulo, in prova.
   La resa dei campi non dipende da questo file: serve solo a due comportamenti
   che il kit oggi non ha. Nessuna dipendenza (nemmeno jQuery). */
(function () {
  'use strict';

  // 1. Mostra/nascondi password: il bottone dice che cosa fa e il suo stato.
  document.addEventListener('click', function (e) {
    var b = e.target.closest('[data-mostra-password]');
    if (!b) return;
    var campo = document.getElementById(b.getAttribute('data-mostra-password'));
    if (!campo) return;
    var mostra = campo.type === 'password';
    campo.type = mostra ? 'text' : 'password';
    b.setAttribute('aria-pressed', mostra ? 'true' : 'false');
    b.textContent = mostra ? 'Nascondi' : 'Mostra';
  });

  // 2. Importo con i centesimi in un campo solo: all'uscita due decimali
  //    («21» → «21,00», «21,3» → «21,30»). Accetta virgola o punto.
  document.addEventListener('focusout', function (e) {
    var c = e.target;
    if (!c.matches || !c.matches('input[data-decimali]')) return;
    var v = c.value.trim().replace(/\./g, ',');
    if (!/^\d+(,\d{0,2})?$/.test(v)) return;           // non tocca un valore non valido: lo segnala la validazione
    var p = v.split(','), d = parseInt(c.getAttribute('data-decimali'), 10) || 2;
    c.value = p[0] + ',' + ((p[1] || '') + '00').slice(0, d);
  });
})();
