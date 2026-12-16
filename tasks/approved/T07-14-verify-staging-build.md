---
id: T07-14
nazev: Kontrola nových souborů před nasazením (verify-staging-build.mjs)
soubory:
  - scripts/verify-staging-build.mjs
akceptace: npx vitest run tests/davka-07/formular.test.mjs -t "verify-staging-build.mjs" && npx vitest run tests/davka-04/verify-staging.test.mjs
edit_format: diff
max_pokusu: 2
planovac: claude
---
**Co uvidíš:** Na webu nic; kontrola před nasazením hlídá nové soubory.

Uprav `scripts/verify-staging-build.mjs`, počet změn níže: 1. Každý blok najdi přesně (je v souboru jen jednou) a nahraď ho uvedeným textem. Nic jiného v souboru neměň a nepiš žádný vysvětlující text mimo úpravy.

1) Nahraď blok (kotva: `for (const soubor of ['dist/foto.php', 'dist/lib/foto.php', 'dist/lib/bez-partnera.php', 'dist/lib/render-remax-detail.php', 'dist/lib/sprava.php', 'dist/sprava/index.php']) {`)

```js
for (const soubor of ['dist/foto.php', 'dist/lib/foto.php', 'dist/lib/bez-partnera.php', 'dist/lib/render-remax-detail.php', 'dist/lib/sprava.php', 'dist/sprava/index.php']) {
  await access(soubor);
}
```

tímto:

```js
for (const soubor of ['dist/foto.php', 'dist/lib/foto.php', 'dist/lib/bez-partnera.php', 'dist/lib/render-remax-detail.php', 'dist/lib/sprava.php', 'dist/sprava/index.php']) {
  await access(soubor);
}
// Dávka 7: zmenšené fotky a formulář makléře podle remax-west.cz.
for (const soubor of ['dist/lib/foto-velikost.php', 'dist/lib/render-remax-makler.php']) {
  await access(soubor);
}
```
