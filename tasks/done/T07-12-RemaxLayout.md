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

## Výsledek runneru

- čas: 2026-12-16 15:06:15
- stav: done
- důvod: akceptační test prošel
- pokusy: 1
- minuty: 0.4
- větev: task/T07-12
- základ: task/T07-11
- commit: 4b593067698ba40084e6e9b4b9722c91fd936196
- změněné soubory: src/layouts/RemaxLayout.astro
- model: gemma4:12b
- zasah_cloveka: (vyplní člověk: ne | po_oprave | prepsano_claudem)
