---
id: T04-24
nazev: Kontrola stagingu pro dávku 4 (verify-staging-build.mjs)
soubory:
  - scripts/verify-staging-build.mjs
akceptace: npx vitest run tests/davka-04/verify-staging.test.mjs && npx vitest run tests/davka-01/staging-skripty.test.mjs -t "verify" && npx vitest run tests/davka-02/staging-skripty.test.mjs && npx vitest run tests/davka-03/verify-staging.test.mjs
edit_format: diff
max_pokusu: 2
planovac: claude
---
**Co uvidíš:** Nasazení se zastaví, kdyby se na některé stránce objevil CanarexReal nebo chyběla správa či fotky.

Uprav `scripts/verify-staging-build.mjs`, počet změn níže: 1. Každý blok najdi přesně (je v souboru jen jednou) a nahraď ho uvedeným textem. Nic jiného v souboru neměň a nepiš žádný vysvětlující text mimo úpravy.

1) Nahraď blok (kotva: `for (const soubor of ['dist/index.php', 'dist/nabidka.php', 'dist/lib/canarex-data.php', 'dist/lib/varianta.php', 'dist/lib/render-remax-vypis.php']) {`)

```js
for (const soubor of ['dist/index.php', 'dist/nabidka.php', 'dist/lib/canarex-data.php', 'dist/lib/varianta.php', 'dist/lib/render-remax-vypis.php']) {
  await access(soubor);
}

```

tímto:

```js
for (const soubor of ['dist/index.php', 'dist/nabidka.php', 'dist/lib/canarex-data.php', 'dist/lib/varianta.php', 'dist/lib/render-remax-vypis.php']) {
  await access(soubor);
}

// Dávka 4: fotky přes náš server, detail REMAX West a správa poptávek; partner, od kterého jsou nabídky, se na webu neuvádí.
for (const soubor of ['dist/foto.php', 'dist/lib/foto.php', 'dist/lib/bez-partnera.php', 'dist/lib/render-remax-detail.php', 'dist/lib/sprava.php', 'dist/sprava/index.php']) {
  await access(soubor);
}
const chyba404 = await readFile('dist/404.html', 'utf8');
for (const [nazev, html] of [['vypis', vypis], ['detail', detail], ['vypis-remax', vypisRemax], ['detail-remax', detailRemax], ['ochrana-osobnich-udaju', ochrana], ['404', chyba404]]) {
  if (/canarex/i.test(html)) {
    throw new Error(`Stránka ${nazev} zmiňuje CanarexReal.`);
  }
}
for (const [nazev, html] of [['ochrana-osobnich-udaju', ochrana], ['404', chyba404]]) {
  if (html.includes('%%TN_')) {
    throw new Error(`Stránka ${nazev} má nevyplněné místo %%TN_…%% (PHP ji nevyplňuje).`);
  }
}

```

## Výsledek runneru

- čas: 2026-12-15 22:47:26
- stav: done
- důvod: akceptační test prošel
- pokusy: 1
- minuty: 0.6
- větev: task/T04-24
- základ: main
- commit: 2595ec75ef8721e24daf85cbd7230746b0cc4c27
- změněné soubory: scripts/verify-staging-build.mjs
- model: gemma4:12b
- zasah_cloveka: (vyplní člověk: ne | po_oprave | prepsano_claudem)
