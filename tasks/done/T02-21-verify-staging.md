---
id: T02-21
nazev: Kontrola stagingového buildu i pro variantu REMAX West (verify-staging-build.mjs)
soubory:
  - scripts/verify-staging-build.mjs
akceptace: npx vitest run tests/davka-02/staging-skripty.test.mjs tests/davka-01/staging-skripty.test.mjs
edit_format: diff
max_pokusu: 2
planovac: claude
---
**Co uvidíš:** Na webu nic. Kontrola před nasazením ohlídá i šablony varianty REMAX West a místo pro lištu.

Uprav `scripts/verify-staging-build.mjs` jednou změnou níže. Každý blok najdi přesně (je v souboru jen jednou) a nahraď ho uvedeným textem. Nic jiného v souboru neměň a nepiš žádný vysvětlující text mimo úpravy.

1) Nahraď řádek (kotva: `for (const soubor of ['dist/index.php', 'dist/nabidka.php', 'dist/lib/canarex-data.php']) {`)

```js
for (const soubor of ['dist/index.php', 'dist/nabidka.php', 'dist/lib/canarex-data.php']) {
```

tímto:

```js
// Dávka 2: šablony varianty REMAX West a místo pro lištu „Varianta vzhledu“ ve všech čtyřech šablonách.
const [vypisRemax, detailRemax] = await Promise.all([
  readFile('dist/sablony/vypis-remax/index.html', 'utf8'),
  readFile('dist/sablony/detail-remax/index.html', 'utf8')
]);
for (const [nazev, html, misto] of [['vypis', vypis, '%%TN_VYPIS%%'], ['detail', detail, '%%TN_DETAIL%%'], ['vypis-remax', vypisRemax, '%%TN_VYPIS%%'], ['detail-remax', detailRemax, '%%TN_DETAIL%%']]) {
  if (!html.includes('name="robots" content="noindex,nofollow"') || !html.includes(misto) || !html.includes('%%TN_PREPINAC%%')) {
    throw new Error(`Šablona ${nazev}: chybí noindex,nofollow, ${misto} nebo %%TN_PREPINAC%%.`);
  }
}

for (const soubor of ['dist/index.php', 'dist/nabidka.php', 'dist/lib/canarex-data.php', 'dist/lib/varianta.php', 'dist/lib/render-remax-vypis.php']) {
```

## Výsledek runneru

- čas: 2026-12-14 22:27:23
- stav: done
- důvod: akceptační test prošel
- pokusy: 1
- minuty: 0.4
- větev: task/T02-21
- základ: main
- commit: f64d22ce52a449012a3d1d8411433365aa3ae6fa
- změněné soubory: scripts/verify-staging-build.mjs
- model: gemma4:12b
- zasah_cloveka: (vyplní člověk: ne | po_oprave | prepsano_claudem)
