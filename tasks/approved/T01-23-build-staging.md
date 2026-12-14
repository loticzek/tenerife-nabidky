---
id: T01-23
nazev: Build pro staging (build-staging.mjs, převzato z RSH)
soubory:
  - scripts/build-staging.mjs
akceptace: npx vitest run tests/davka-01/staging-skripty.test.mjs -t "build-staging"
edit_format: whole
max_pokusu: 2
planovac: claude
---
**Co uvidíš:** Na webu nic. „npm run build:staging“ postaví web pro staging.martinkosar.cz/tenerife-nabidky/.

Vytvoř nový soubor `scripts/build-staging.mjs` přesně s tímto obsahem. Nic nepřidávej ani neměň a nepiš žádný vysvětlující text mimo soubor.

```js
// Build pro staging (podsložka /tenerife-nabidky/, noindex). Převzato z realitnisuperhrdina.
import { build } from 'astro';

process.env.TN_ENV = 'staging';

await build({
  root: process.cwd()
});
```
