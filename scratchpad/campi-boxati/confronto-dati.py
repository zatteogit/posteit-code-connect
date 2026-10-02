"""Testi del confronto per sezione (artefatto del modulo): che cosa cambia rispetto al KIT HTML.
Gli scatti li fa confronto-sezioni.mjs; costruisci-modulo.py li incorpora (webp in data URI, dentro il contenuto cifrato).
kit=False: lo scatto del KIT HTML non dice niente (pezzi che nel kit non esistono), si mostra solo il testo."""
SEZIONI = [
 dict(kit=True, cambia=[
  "<strong>Box al posto del filetto</strong>: fondo #F7F7F9, bordo 1 #909194, raggio 16; l’etichetta sta dentro il box e sale quando c’è un valore.",
  "<strong>Errore</strong>: bordo rosso; sotto, prima l’esito colorato e poi la nota grigia. Nel KIT HTML la nota è corsiva da 12, qui è dritta da 14.",
  "<strong>Sola lettura</strong> (Cittadinanza): niente box, valore e nota come testo.",
  "<strong>Data di nascita</strong>: tre box affiancati sotto la legenda. Nel KIT HTML tre campi uno sotto l’altro e un titolo grande col filetto.",
  "<strong>Nuovi</strong>: Comune con i suggerimenti mentre si scrive; Paese misto, si scrive o si apre «Elenco»."]),
 dict(kit=True, cambia=[
  "<strong>Valido</strong>: bordo verde e «Indirizzo verificato» sopra la nota.",
  "<strong>Prefisso e numero</strong> affiancati in due box. Nel KIT HTML uno sotto l’altro.",
  "<strong>Prefisso con la bandiera</strong>: tendina nuova, nel KIT HTML non c’è (nello scatto resta il box vuoto).",
  "<strong>Attenzione</strong>: bordo e icona arancio del kit; il testo è #A85700, più scuro, per arrivare a 5,1:1 di contrasto."]),
 dict(kit=True, cambia=[
  "<strong>Importi</strong>: valore a destra con l’€ dopo; i centesimi non sono più un «,00» fisso.",
  "<strong>Euro e centesimi</strong> affiancati con la virgola in mezzo. Nel KIT HTML uno sotto l’altro.",
  "<strong>Aiuto e azioni nel box</strong>: «Dove trovo l’IBAN?» è un link, «Applica» è una parola blu nel box. Nel KIT HTML sono bottoni grigi.",
  "<strong>Scelte in box</strong>: la scelta fatta ha bordo blu da 2 e fondo azzurro, al posto del bordo giallo; si tocca tutto il box.",
  "<strong>Tendine con la carta e con l’icona</strong>: nuove (nello scatto del KIT HTML restano vuote)."]),
 dict(kit=True, cambia=[
  "<strong>Fascia oraria</strong>: chip alte 48 con raggio 8, al posto della pillola da 36.",
  "<strong>Data e ora</strong>: l’icona a sinistra indica soltanto; si clicca il campo, che apre il calendario.",
  "<strong>Ricerca dell’ufficio</strong>: la × per svuotare compare solo quando c’è un valore.",
  "<strong>Peso e unità</strong> in due box affiancati. Nel KIT HTML uno sotto l’altro.",
  "<strong>Note</strong>: il contatore scala mentre si scrive («Hai ancora 200 caratteri»), invece del limite fisso."]),
 dict(kit=True, cambia=[
  "<strong>Chip</strong>: alte 48 con raggio 8, testo da 16.",
  "<strong>Risposta singola</strong>: la domanda si chiude sulla scelta, resta la chip con la × per cambiarla, e compare la domanda che ne dipende.",
  "<strong>Sì / No</strong> in scelte in box affiancate. Nel KIT HTML due radio uno sotto l’altro."]),
 dict(kit=True, cambia=[
  "<strong>Periodi pronti a chip</strong>, come nel kit, con le chip nuove.",
  "<strong>Altro periodo</strong>: apre Dal e Al; se Al viene prima di Dal, l’errore è su Al."]),
 dict(kit=True, cambia=[
  "<strong>Motivo</strong>: campo misto con «Elenco».",
  "<strong>Caricamento</strong>: cartella a sinistra, che indica; il cestino a destra compare solo con un file scelto. Nel KIT HTML il cestino c’è sempre.",
  "<strong>Password</strong>: solo l’occhio; i requisiti sono box senza pallini e si spuntano mentre si scrive.",
  "<strong>Codice via SMS</strong>: sei box da 48. Nel KIT HTML sei filetti.",
  "<strong>Disabilitato</strong>: box grigio pieno al posto del filetto tratteggiato."]),
 dict(kit=True, cambia=[
  "<strong>Messaggi</strong>: uguali al kit; la × ha l’hover a disco del colore del messaggio, centrato.",
  "<strong>Interruttore</strong> 28 × 18 col pomello dentro e la spunta, al posto del binario chiaro col pomello che sporge; la descrizione va sotto, non sulla stessa riga.",
  "<strong>Salvataggio</strong>: scatta subito, l’anello nel pomello dice che sta salvando; poi tre esiti, positivo, negativo e neutro.",
  "<strong>Legende</strong> in semibold 16, al posto del titolo grande col filetto."]),
 dict(kit=False, cambia=[
  "Nel KIT HTML la «i» sta dentro il box, accanto al valore, e al clic apre il popover: è la prova A.",
  "B e C non hanno un «prima»: sono le alternative da decidere."]),
 dict(kit=True, cambia=[
  "Gli stessi stati, prima e dopo la compilazione, nel KIT HTML sono a filetto.",
  "I pezzi nuovi (tendine ricche, campi misti, requisiti) nel KIT HTML non hanno un «prima»: nello scatto restano senza stile."]),
]
