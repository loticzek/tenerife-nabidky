---
id: T04-06
nazev: Volitelný nadpis formuláře (render-poptavka.php)
soubory:
  - public/lib/render-poptavka.php
akceptace: npx vitest run tests/davka-04/render-remax-detail.test.mjs -t "render-poptavka.php" && npx vitest run tests/davka-03/render-poptavka.test.mjs
edit_format: diff
max_pokusu: 2
planovac: claude
---
**Co uvidíš:** Na webu zatím nic. Formulář může mít v detailu REMAX West stejný nadpis jako na remax-west.cz.

Uprav `public/lib/render-poptavka.php`, počet změn níže: 2. Každý blok najdi přesně (je v souboru jen jednou) a nahraď ho uvedeným textem. Nic jiného v souboru neměň a nepiš žádný vysvětlující text mimo úpravy.

1) Nahraď blok (kotva: `/** Blok „Máte o tuto nemovitost zájem?“ s formulářem. $ted = čas zobrazení (časová pojistka), $vysledek z adresy. */`)

```php
/** Blok „Máte o tuto nemovitost zájem?“ s formulářem. $ted = čas zobrazení (časová pojistka), $vysledek z adresy. */
function tn_poptavka_html(int $id, int $ted, string $vysledek = ''): string
```

tímto:

```php
/** Blok s nadpisem $nadpis a formulářem. $ted = čas zobrazení (časová pojistka), $vysledek z adresy. */
function tn_poptavka_html(int $id, int $ted, string $vysledek = '', string $nadpis = 'Máte o tuto nemovitost zájem?'): string
```

2) Nahraď blok (kotva: `    $html .= '<h2 id="zajem-nadpis">Máte o tuto nemovitost zájem?</h2>';`)

```php
    $html .= '<h2 id="zajem-nadpis">Máte o tuto nemovitost zájem?</h2>';
```

tímto:

```php
    $html .= '<h2 id="zajem-nadpis">' . tn_e($nadpis) . '</h2>';
```

## Výsledek runneru

- čas: 2026-12-15 22:36:05
- stav: done
- důvod: akceptační test prošel
- pokusy: 1
- minuty: 0.4
- větev: task/T04-06
- základ: main
- commit: 4a211c65267939c57203ed17151dd313951c9234
- změněné soubory: public/lib/render-poptavka.php
- model: gemma4:12b
- zasah_cloveka: (vyplní člověk: ne | po_oprave | prepsano_claudem)
