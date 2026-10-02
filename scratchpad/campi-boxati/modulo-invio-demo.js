// In questa pagina il modulo non ha un servizio a cui arrivare: se è tutto corretto lo diciamo qui, senza inviare.
document.documentElement.lang = 'it';

// Interruttore del tema scuro (PROPOSTA, tema-scuro-proposta.css): mette o toglie «tema-scuro» su <html>, ricorda la
// scelta in localStorage e, finché non c'è una scelta, segue l'impostazione del sistema (prefers-color-scheme).
(function () {
  var CHIAVE = 'modulo-prova-tema', radice = document.documentElement, b = document.getElementById('tema-interruttore');
  var leggi = function () { try { return localStorage.getItem(CHIAVE); } catch (e) { return null; } };
  var scrivi = function (v) { try { localStorage.setItem(CHIAVE, v); } catch (e) { /* senza memoria: vale per questa visita */ } };
  var sistema = window.matchMedia ? window.matchMedia('(prefers-color-scheme: dark)') : null;
  var applica = function (scuro) {
    radice.classList.toggle('tema-scuro', scuro);
    if (b) b.setAttribute('aria-pressed', scuro ? 'true' : 'false');
  };
  var salvato = leggi();
  applica(salvato ? salvato === 'scuro' : !!(sistema && sistema.matches));
  if (sistema) {
    var segui = function (e) { if (!leggi()) applica(e.matches); };
    if (sistema.addEventListener) sistema.addEventListener('change', segui); else if (sistema.addListener) sistema.addListener(segui);
  }
  if (b) b.addEventListener('click', function () {
    var scuro = !radice.classList.contains('tema-scuro'); applica(scuro); scrivi(scuro ? 'scuro' : 'chiaro');
  });
})();
document.addEventListener('DOMContentLoaded', function () {
  var f = document.getElementById('form-1'); if (!f) return;
  f.addEventListener('submit', function (e) {
    if (e.defaultPrevented) return;          // ci sono errori: li ha già mostrati form-boxed.js
    e.preventDefault();
    var box = document.getElementById('modulo-pronto');
    if (!box) {
      box = document.createElement('div'); box.id = 'modulo-pronto'; box.tabIndex = -1; box.setAttribute('role', 'status');
      box.className = 'box-advice box-messages box-messages-large box-success mb-4';
      box.innerHTML = '<div class="box-heading"><h2 class="h3 mt-0"><span class="icon icon-round icon-round-success"><svg focusable="false" aria-hidden="true"><use xlink:href="assets-da/core/img/iconset/sprite.svg#006a-success-m" href="assets-da/core/img/iconset/sprite.svg#006a-success-m"></use></svg></span> Tutti i campi sono corretti</h2></div><div class="box-body"><p class="mb-0">In questa pagina di prova il modulo non viene inviato.</p></div>';
      var r = document.getElementById('riepilogo-errori'); r.parentNode.insertBefore(box, r);
    }
    box.focus(); box.scrollIntoView({ block: 'start' });
  });
});
