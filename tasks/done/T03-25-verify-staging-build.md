---
id: T03-25
nazev: Kontrola stagingového buildu: formulář, mapa, ochrana údajů (verify-staging-build.mjs)
soubory:
  - scripts/verify-staging-build.mjs
akceptace: npx vitest run tests/davka-03/verify-staging.test.mjs && npx vitest run tests/davka-02/staging-skripty.test.mjs && npx vitest run tests/davka-01/staging-skripty.test.mjs
edit_format: diff
max_pokusu: 2
planovac: claude
---
**Co uvidíš:** Na webu nic. Kontrola před nasazením hlídá i stránku o ochraně údajů (noindex) a soubory formuláře a mapy.

Uprav `scripts/verify-staging-build.mjs` jednou změnou níže. Každý blok najdi přesně (je v souboru jen jednou) a nahraď ho uvedeným textem. Nic jiného v souboru neměň a nepiš žádný vysvětlující text mimo úpravy.

1) Nahraď řádek (kotva: `for (const soubor of ['dist/index.php', 'dist/nabidka.php', 'dist/lib/canarex-data.php', 'dist/lib/varianta.php', 'dist/lib/render-remax-vypis.php']) {`)

```js
for (const soubor of ['dist/index.php', 'dist/nabidka.php', 'dist/lib/canarex-data.php', 'dist/lib/varianta.php', 'dist/lib/render-remax-vypis.php']) {
```

tímto:

```js
// Dávka 3: poptávkový formulář, mapa a stránka o ochraně osobních údajů (noindex jako ostatní stránky stagingu).
const ochrana = await readFile('dist/ochrana-osobnich-udaju/index.html', 'utf8');
if (!ochrana.includes('name="robots" content="noindex,nofollow"') || !ochrana.includes('Informace o zpracování osobních údajů')) {
  throw new Error('Stránka ochrany osobních údajů: chybí noindex,nofollow nebo nadpis.');
}
for (const soubor of ['dist/poptavka.php', 'dist/lib/poptavka.php', 'dist/lib/render-poptavka.php', 'dist/lib/render-mapa.php', 'dist/lib/qr.php']) {
  await access(soubor);
}

for (const soubor of ['dist/index.php', 'dist/nabidka.php', 'dist/lib/canarex-data.php', 'dist/lib/varianta.php', 'dist/lib/render-remax-vypis.php']) {
```

## Výsledek runneru

- čas: 2026-12-15 20:14:18
- stav: done
- důvod: akceptační test prošel
- pokusy: 1
- minuty: 0.4
- větev: task/T03-25
- základ: main
- commit: 1d3ac720a54ed3f01f736376b688887b1aee8ac8
- změněné soubory: scripts/verify-staging-build.mjs
- model: gemma4:12b
- zasah_cloveka: (vyplní člověk: ne | po_oprave | prepsano_claudem)
