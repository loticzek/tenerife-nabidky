---
id: T03-01
nazev: Delší limit pro testy (vitest.config.mjs, nový)
soubory:
  - vitest.config.mjs
akceptace: npx vitest run tests/davka-03/vitest-config.test.mjs
edit_format: whole
max_pokusu: 2
planovac: claude
---
**Co uvidíš:** Na webu nic. Testy s PHP a buildem dostanou na jeden test 30 s místo 5 s, aby celé testy (B2) nepadaly na vytíženém PC.

Vytvoř nový soubor `vitest.config.mjs` přesně s tímto obsahem. Nic nepřidávej ani neměň a nepiš žádný vysvětlující text mimo soubor.

```js
// Nastavení testů (Vitest). Testy, které spouštějí PHP nebo build, trvají na vytíženém PC déle než výchozích 5 s
// (dávka 2: B2 neprošlo jen kvůli zátěži po pre-review), proto delší limit na jeden test.
import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    testTimeout: 30000
  }
});
```

## Výsledek runneru

- čas: 2026-12-15 20:00:23
- stav: done
- důvod: akceptační test prošel
- pokusy: 1
- minuty: 5.8
- větev: task/T03-01
- základ: main
- commit: f0367ac9e5624fc3f17cac11ae6f332da9ee26d4
- změněné soubory: vitest.config.mjs
- model: gemma4:12b
- zasah_cloveka: (vyplní člověk: ne | po_oprave | prepsano_claudem)
