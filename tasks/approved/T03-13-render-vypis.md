---
id: T03-13
nazev: Mapa ve výpisu, varianta Claude (render-vypis.php)
soubory:
  - public/lib/render-vypis.php
akceptace: npx vitest run tests/davka-03/vypis-mapa.test.mjs -t "render-vypis.php" && npx vitest run tests/davka-01/vypis.test.mjs
zavisi_na: T03-10
edit_format: diff
max_pokusu: 2
planovac: claude
---
**Co uvidíš:** Ve výpisu (varianta Claude) je nad kartami „Zobrazit na mapě (N)“ se všemi nabídkami podle filtrů.

Uprav `public/lib/render-vypis.php` dvěma změnami níže. Každý blok najdi přesně (je v souboru jen jednou) a nahraď ho uvedeným textem. Nic jiného v souboru neměň a nepiš žádný vysvětlující text mimo úpravy.

1) Nahraď řádek (kotva: `require_once __DIR__ . '/render-filtry.php';`)

```php
require_once __DIR__ . '/render-filtry.php';
```

tímto:

```php
require_once __DIR__ . '/render-filtry.php';
require_once __DIR__ . '/render-mapa.php';
```

2) Nahraď řádek (kotva: `    $html .= '<div class="vypis-mrizka">';`)

```php
    $html .= '<div class="vypis-mrizka">';
```

tímto:

```php
    $html .= tn_mapa_vypis_html($vysledky);
    $html .= '<div class="vypis-mrizka">';
```
