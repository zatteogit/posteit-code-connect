// url=https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/UI-Library---Poste.it?node-id=11302-10471
// source=kit_posteit_current/includes-da/object/pills-light-content-video-basic.html
// component=embed-video
import figma from 'figma'

// Il contenitore a rapporto fisso di un video. È Bootstrap puro
// (`.embed-responsive.embed-responsive-16by9`, vendor), e la sua altezza è un
// `padding-bottom: 56.25%` sul contenitore, cioè **9/16 espresso in percentuale
// della larghezza**.
//
// ⚠ È LA SCATOLA TRAVESTITA DA PROPRIETÀ, ed è il motivo per cui questo
// componente compariva fra i sospetti «non risponde al breakpoint» del
// censimento del 06/08: nessuna proprietà CSS cambia con la banda, ma
// l'altezza sì — perché è una percentuale della larghezza. Non è un asse
// responsive mancante: è la definizione stessa del rapporto d'aspetto.
//
// Il kit lo usa in due forme, e la differenza è cosa sta dentro:
//   basic   -> `<video controls>` con `<source>` e `<track>` (sottotitoli);
//   youtube -> `<iframe class="embed-responsive-item" loading="lazy">`.
// Il contenitore è identico nei due casi.

// DIVERGENZE FIGMA/CODICE — da sistemare in Figma.
// 1) IL COMPONENTE NON HA NESSUNA PROPERTY, e quindi non dice quale delle due
//    forme sia. Sono due markup diversi con lo stesso contenitore: serve un
//    asse `sorgente = file | youtube`. Emetto la forma `basic`, che è quella
//    con i sottotitoli e quindi la più completa.
// 2) IL RAPPORTO È CABLATO A 16:9. Bootstrap ha anche `embed-responsive-4by3`,
//    e il kit non lo usa — quindi la scelta è giusta — ma il componente non
//    dichiara che 16:9 è l'unico caso previsto.
// 3) `<track>` NON È MODELLATO, ed è la parte accessibile del componente: un
//    video senza sottotitoli non è utilizzabile da chi non sente. Lo emetto
//    perché il kit ce l'ha; in Figma non c'è nulla che ne ricordi l'esistenza.
// 4) SENZA RETE NON DISEGNA NIENTE. Nel cancello visivo dell'08/08 questa è
//    una delle due voci che restano ambigue **per lo strumento**: in uno
//    screenshot l'embed è un rettangolo vuoto. Si guarda sul nodo, non sul PNG.
export default {
  example: figma.code`
    <div class="embed-responsive embed-responsive-16by9">
      <video controls>
        <source src="…" type="video/mp4">
        <track src="…" label="Italiano" kind="subtitles" srclang="it" default>
      </video>
    </div>
  `,
  id: 'embed-video',
  metadata: {
    nestable: true,
  },
}
