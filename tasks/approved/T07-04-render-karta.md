---
id: T07-04
nazev: Menší fotky ve výpisu Claude (render-karta.php)
soubory:
  - public/lib/render-karta.php
akceptace: npx vitest run tests/davka-07/foto-velikost.test.mjs -t "render-karta.php" && npx vitest run tests/davka-01/karta.test.mjs
zavisi_na: T07-01
edit_format: diff
max_pokusu: 2
planovac: claude
---
**Co uvidíš:** Výpis varianty Claude se načte rychleji.

Uprav `public/lib/render-karta.php`, počet změn níže: 2. Každý blok najdi přesně (je v souboru jen jednou) a nahraď ho uvedeným textem. Nic jiného v souboru neměň a nepiš žádný vysvětlující text mimo úpravy.

1) Nahraď blok (kotva: `require_once __DIR__ . '/format.php';`)

```php
require_once __DIR__ . '/format.php';
```

tímto:

```php
require_once __DIR__ . '/format.php';
require_once __DIR__ . '/foto-velikost.php';
```

2) Nahraď blok (kotva: `        $html .= '<img src="' . tn_e($n['foto']) . '" alt="" width="640" height="427" loading="lazy" decoding="async">';`)

```php
        $html .= '<img src="' . tn_e($n['foto']) . '" alt="" width="640" height="427" loading="lazy" decoding="async">';
```

tímto:

```php
        $html .= '<img src="' . tn_e(tn_foto_velikost($n['foto'], 'karta')) . '" alt="" width="640" height="427" loading="lazy" decoding="async">';
```
