---
id: T03-12
nazev: Detail předá formuláři výsledek odeslání (nabidka.php)
soubory:
  - public/nabidka.php
akceptace: npx vitest run tests/davka-03/nabidka-php.test.mjs && npx vitest run tests/davka-01/nabidka-php.test.mjs && npx vitest run tests/davka-02/stranky-php.test.mjs
zavisi_na: T03-11
edit_format: diff
max_pokusu: 2
planovac: claude
---
**Co uvidíš:** Po odeslání poptávky uvidí zájemce v detailu poděkování, nebo co má opravit.

Uprav `public/nabidka.php` dvěma změnami níže. Každý blok najdi přesně (je v souboru jen jednou) a nahraď ho uvedeným textem. Nic jiného v souboru neměň a nepiš žádný vysvětlující text mimo úpravy.

1) Nahraď řádek (kotva: `require_once __DIR__ . '/lib/render-detail.php';`)

```php
require_once __DIR__ . '/lib/render-detail.php';
```

tímto:

```php
require_once __DIR__ . '/lib/render-detail.php';
require_once __DIR__ . '/lib/render-poptavka.php';
```

2) Nahraď řádek (kotva: `['DETAIL' => tn_detail_html($detail), 'PREPINAC' => $prepinac]`)

```php
['DETAIL' => tn_detail_html($detail), 'PREPINAC' => $prepinac]
```

tímto:

```php
['DETAIL' => tn_detail_html($detail, time(), tn_poptavka_vysledek($_GET['poptavka'] ?? null)), 'PREPINAC' => $prepinac]
```
