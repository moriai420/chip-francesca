// SITE-CONFIG // le impostazioni di questo sito. Qui si cambia tutto cio' che e' diverso da un sito all'altro.
window.SITE = {
  id: "francesca",
  name: "SOFT.SIGNAL // FRANCESCA'S",
   // Alza "version" quando aggiorni: fa comparire il pallino "Novità"
  version: 7,
  changelog: [
    {
      v: 7,
      date: "14/12/2026",
      items: [
        "tolta la funzione offline e il messaggio in alto",
        "il sito chiede al telefono di non cancellarti i dati anche se non lo apri per tanto",
        "icona del sito sulla schermata Home al posto dell'iniziale"
      ]
    },
    {
      v: 6,
      date: "10/12/2026",
      items: [
        "testo piccolo, normale o grande (impostazioni)",
        "i bottoni non lasciano più macchie di colore quando li tocchi",
        "backup completo: salva anche i siti, e ti dice cosa ha salvato",
        "read-me riscritto con le info aggiornate"
      ]
    }
  ],

  // codice d'ingresso (8 dicembre -> 0812)
  unlockCode: "0812",
  storagePrefixes: ["francesca_", "nfc_", "mori_sites_"],
  dbNames: ["francesca_blobs_v1"],
  contact: {
    whatsapp: "+39 3519190662",
    intro: "vuoi dirmi qualcosa? scegli un messaggio o scrivine uno.",
    presets: ["pensami!", "chiamami quando puoi", "ti voglio bene ♥"]
  }
};