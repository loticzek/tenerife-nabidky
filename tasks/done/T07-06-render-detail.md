---
id: T07-06
nazev: Menší fotky v detailu Claude (render-detail.php)
soubory:
  - public/lib/render-detail.php
akceptace: npx vitest run tests/davka-07/foto-velikost.test.mjs -t "render-detail.php" && npx vitest run tests/davka-01/detail-render.test.mjs
zavisi_na: T07-01
edit_format: diff
max_pokusu: 2
planovac: claude
---
**Co uvidíš:** Detail varianty Claude se načte rychleji.

Uprav `public/lib/render-detail.php`, počet změn níže: 2. Každý blok najdi přesně (je v souboru jen jednou) a nahraď ho uvedeným textem. Nic jiného v souboru neměň a nepiš žádný vysvětlující text mimo úpravy.

1) Nahraď blok (kotva: `require_once __DIR__ . '/format.php';`)

```php
require_once __DIR__ . '/format.php';
```

tímto:

```php
require_once __DIR__ . '/format.php';
require_once __DIR__ . '/foto-velikost.php';
```

2) Nahraď blok (kotva: `        return '<a class="galerie-foto' . ($i === 0 ? ' galerie-foto--hlavni' : '') . '" href="' . tn_e($fotky[$i]) . '">'`)

```php
        return '<a class="galerie-foto' . ($i === 0 ? ' galerie-foto--hlavni' : '') . '" href="' . tn_e($fotky[$i]) . '">'
            . '<img src="' . tn_e($fotky[$i]) . '" alt="' . tn_e($alt) . '" width="1200" height="800"'
```

tímto:

```php
        return '<a class="galerie-foto' . ($i === 0 ? ' galerie-foto--hlavni' : '') . '" href="' . tn_e(tn_foto_velikost($fotky[$i], 'velka')) . '">'
            . '<img src="' . tn_e(tn_foto_velikost($fotky[$i], $i === 0 ? 'detail' : 'karta')) . '" alt="' . tn_e($alt) . '" width="1200" height="800"'
```

## Výsledek runneru

- čas: 2026-12-16 14:57:20
- stav: done
- důvod: akceptační test prošel
- pokusy: 1
- minuty: 0.4
- větev: task/T07-06
- základ: task/T07-01
- commit: 942f67d5e313fb9c51677d1a2d45eab42bd33616
- změněné soubory: public/lib/render-detail.php
- model: gemma4:12b
- zasah_cloveka: (vyplní člověk: ne | po_oprave | prepsano_claudem)
