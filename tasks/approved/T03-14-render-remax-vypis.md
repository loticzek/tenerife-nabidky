---
id: T03-14
nazev: Mapa ve výpisu, varianta REMAX West (render-remax-vypis.php)
soubory:
  - public/lib/render-remax-vypis.php
akceptace: npx vitest run tests/davka-03/vypis-mapa.test.mjs -t "render-remax-vypis.php" && npx vitest run tests/davka-02/remax-vypis.test.mjs
zavisi_na: T03-10
edit_format: diff
max_pokusu: 2
planovac: claude
---
**Co uvidíš:** Ve výpisu REMAX West je pod záložkami řazení „Zobrazit na mapě (N)“ se všemi nabídkami podle filtrů.

Uprav `public/lib/render-remax-vypis.php` dvěma změnami níže. Každý blok najdi přesně (je v souboru jen jednou) a nahraď ho uvedeným textem. Nic jiného v souboru neměň a nepiš žádný vysvětlující text mimo úpravy.

1) Nahraď řádek (kotva: `require_once __DIR__ . '/render-remax-filtry.php';`)

```php
require_once __DIR__ . '/render-remax-filtry.php';
```

tímto:

```php
require_once __DIR__ . '/render-remax-filtry.php';
require_once __DIR__ . '/render-mapa.php';
```

2) Nahraď řádek (kotva: `    $html .= '<div class="rw-karty">';`)

```php
    $html .= '<div class="rw-karty">';
```

tímto:

```php
    $html .= tn_mapa_vypis_html($vysledky);
    $html .= '<div class="rw-karty">';
```
