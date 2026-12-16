---
id: T07-12
nazev: Skript formuláře v kostře REMAX West (RemaxLayout.astro)
soubory:
  - src/layouts/RemaxLayout.astro
akceptace: npx vitest run tests/davka-07/formular.test.mjs -t "RemaxLayout" && npx vitest run tests/davka-03/layouty.test.mjs -t "RemaxLayout" && npx vitest run tests/davka-04/vzhled.test.mjs -t "RemaxLayout"
zavisi_na: T07-11
edit_format: diff
max_pokusu: 2
planovac: claude
---
**Co uvidíš:** Když se poptávka neodešle, zůstane vyplněná a zpráva je hned nad formulářem.

Uprav `src/layouts/RemaxLayout.astro`, počet změn níže: 1. Každý blok najdi přesně (je v souboru jen jednou) a nahraď ho uvedeným textem. Nic jiného v souboru neměň a nepiš žádný vysvětlující text mimo úpravy.

1) Nahraď blok (kotva: `      import '../scripts/galerie.js';`)

```astro
      import '../scripts/galerie.js';
```

tímto:

```astro
      import '../scripts/galerie.js';
      import '../scripts/formular.js';
```
