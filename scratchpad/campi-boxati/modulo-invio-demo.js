// In questa pagina il modulo non ha un servizio a cui arrivare: se è tutto corretto lo diciamo qui, senza inviare.
document.documentElement.lang = 'it';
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
// Interruttore della fascia: focus ring e hover nuovi (blu con distacco, hover di link e bottoni) oppure quelli precedenti, per confronto.
document.addEventListener('DOMContentLoaded', function () {
  var b = document.querySelector('.fascia-anello'), ls = document.querySelectorAll('link[data-proposta]'); if (!b || !ls.length) return;
  b.addEventListener('click', function () {
    var on = b.getAttribute('aria-pressed') !== 'true';
    b.setAttribute('aria-pressed', on); ls.forEach(function (l) { l.media = on ? 'all' : 'not all'; });
    b.querySelector('span').textContent = on ? 'nuovi' : 'precedenti';
  });
});
