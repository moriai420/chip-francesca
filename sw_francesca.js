// Service worker di FRANCESCA'S: tutta la logica e' in extras/sw-core.js (uguale per tutti i siti).
// Quando aggiorni il sito alza "version": i telefoni scaricano i file nuovi.
importScripts("extras/sw-core.js");
SS_SW({
  id: "francesca",
  version: 6,
  core: [
  "./",
  "index.html",
  "index_francesca.html",
  "style_francesca.css",
  "app_francesca.js",
  "diario-foto.js",
  "suonerie_francesca.js",
  "manifest_francesca.json",
  "config.js",
  "site-config.js?v=3",
  "extras/extras.js?v=3",
  "extras/extras.css?v=3",
  "readme/readme.js?v=3",
  "readme/readme_francesca.css?v=3",
  "games/index.html",
  "games/galaga.html",
  "games/peggle.html",
  "games/block-blaster.html",
  "daily-meme/daily-meme.html",
  "daily-meme/daily-meme.css",
  "daily-meme/daily-meme.js",
  "daily-meme/config.js",
  "daily-meme/bottone.js",
  "tamagochi/pou_francesca.html",
  "tamagochi/pou_francesca.css",
  "tamagochi/pou_francesca.js"
]
});
