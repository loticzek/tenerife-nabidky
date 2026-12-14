---
id: T01-24
nazev: Kontrola stagingového buildu (verify-staging-build.mjs, převzato z RSH)
soubory:
  - scripts/verify-staging-build.mjs
akceptace: npx vitest run tests/davka-01/staging-skripty.test.mjs -t "verify-staging"
edit_format: whole
max_pokusu: 2
planovac: claude
---
**Co uvidíš:** Na webu nic. „npm run verify:staging“ zastaví nasazení, kdyby staging neměl noindex, správnou cestu nebo soubory PHP.

Vytvoř nový soubor `scripts/verify-staging-build.mjs` přesně s tímto obsahem. Nic nepřidávej ani neměň a nepiš žádný vysvětlující text mimo soubor.

```js
// Kontrola stagingového buildu (po npm run build:staging). Převzato z realitnisuperhrdina a upraveno pro šablony a PHP.
import { access, readFile } from 'node:fs/promises';

const [vypis, detail, robots] = await Promise.all([
  readFile('dist/sablony/vypis/index.html', 'utf8'),
  readFile('dist/sablony/detail/index.html', 'utf8'),
  readFile('dist/robots.txt', 'utf8')
]);

for (const [nazev, html] of [['vypis', vypis], ['detail', detail]]) {
  if (!html.includes('name="robots" content="noindex,nofollow"')) {
    throw new Error(`Šablona ${nazev} na stagingu musí mít noindex,nofollow.`);
  }
}

if (!vypis.includes('%%TN_VYPIS%%') || !detail.includes('%%TN_DETAIL%%')) {
  throw new Error('Šablonám chybí místo pro obsah z PHP (%%TN_VYPIS%% / %%TN_DETAIL%%).');
}

if (!vypis.includes('href="/tenerife-nabidky/"')) {
  throw new Error('Staging musí mít základní cestu /tenerife-nabidky/.');
}

if (robots !== 'User-agent: *\nDisallow: /\n') {
  throw new Error('Staging robots.txt musí zakázat procházení.');
}

for (const soubor of ['dist/index.php', 'dist/nabidka.php', 'dist/lib/canarex-data.php']) {
  await access(soubor);
}

let indexHtml = true;
try {
  await access('dist/index.html');
} catch {
  indexHtml = false;
}
if (indexHtml) {
  throw new Error('dist/index.html nesmí existovat: na hostingu by přebil index.php.');
}

console.log('Staging: noindex, základní cesta, šablony a PHP soubory v pořádku.');
```

## Výsledek runneru

- čas: 2026-12-14 20:53:52
- stav: done
- důvod: akceptační test prošel
- pokusy: 1
- minuty: 0.2
- větev: task/T01-24
- základ: main
- commit: e48b5229df666456dfa28088cb20acaa09b13df8
- změněné soubory: scripts/verify-staging-build.mjs
- model: gemma4:12b
- zasah_cloveka: (vyplní člověk: ne | po_oprave | prepsano_claudem)
