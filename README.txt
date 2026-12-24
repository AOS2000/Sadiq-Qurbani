Portfolio Sadiq Qurbani – Aufbau

index.html      Die Seite. Bindet css/style.css und js/main.js ein.
css/style.css   Das ganze Design (Farben ganz oben in :root).
ts/main.ts      Das Verhalten der Seite in TypeScript (hier bearbeiten).
js/main.js      Daraus erzeugtes JavaScript, das der Browser lädt.
tsconfig.json   Einstellungen für den TypeScript-Compiler.
assets/         Alle Bilder.

Nach einer Änderung in ts/main.ts im Ordner "portfolio" ausführen:
  npx tsc
Dann wird js/main.js neu erzeugt.
