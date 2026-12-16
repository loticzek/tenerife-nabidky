---
id: T07-13
nazev: Skript formuláře v kostře Claude (BaseLayout.astro)
soubory:
  - src/layouts/BaseLayout.astro
akceptace: npx vitest run tests/davka-07/formular.test.mjs -t "BaseLayout" && npx vitest run tests/davka-03/layouty.test.mjs -t "BaseLayout"
zavisi_na: T07-11
edit_format: diff
max_pokusu: 2
planovac: claude
---
**Co uvidíš:** Totéž ve variantě Claude.

Uprav `src/layouts/BaseLayout.astro`, počet změn níže: 1. Každý blok najdi přesně (je v souboru jen jednou) a nahraď ho uvedeným textem. Nic jiného v souboru neměň a nepiš žádný vysvětlující text mimo úpravy.

1) Nahraď blok (kotva: `      import '../scripts/mapa.js';`)

```astro
      import '../scripts/mapa.js';
```

tímto:

```astro
      import '../scripts/mapa.js';
      import '../scripts/formular.js';
```
