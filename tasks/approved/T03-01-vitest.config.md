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
