---
id: T05-05
nazev: Fotka a telefon Roberta v detailu (render-remax-detail.php)
soubory:
  - public/lib/render-remax-detail.php
akceptace: npx vitest run tests/davka-05/makler.test.mjs -t "render-remax-detail.php" && npx vitest run tests/davka-04/render-remax-detail.test.mjs
edit_format: diff
max_pokusu: 2
planovac: claude
---
**Co uvidíš:** V detailu REMAX West je u makléře Robertova fotka a telefon +420 777 990 303.

Uprav `public/lib/render-remax-detail.php`, počet změn níže: 2. Každý blok najdi přesně (je v souboru jen jednou) a nahraď ho uvedeným textem. Nic jiného v souboru neměň a nepiš žádný vysvětlující text mimo úpravy.

1) Nahraď blok (kotva: `require_once __DIR__ . '/render-remax-karta.php';`)

```php
require_once __DIR__ . '/render-remax-karta.php';
```

tímto:

```php
require_once __DIR__ . '/render-remax-karta.php';

const TN_MAKLER_TELEFON = '+420 777 990 303';
```

2) Nahraď blok (kotva: `        . '<p class="rd-makler-jmeno">Robert Benoni</p>'`)

```php
        . '<p class="rd-makler-jmeno">Robert Benoni</p>'
```

tímto:

```php
        . '<div class="rd-makler-foto" role="img" aria-label="Robert Benoni"></div>'
        . '<p class="rd-makler-jmeno">Robert Benoni</p>'
        . '<p><a href="tel:' . str_replace(' ', '', TN_MAKLER_TELEFON) . '">' . TN_MAKLER_TELEFON . '</a></p>'
```

## Výsledek runneru

- čas: 2026-12-15 23:30:50
- stav: done
- důvod: akceptační test prošel
- pokusy: 1
- minuty: 1.1
- větev: task/T05-05
- základ: main
- commit: a0697b20b081954350f9d1d5b67106f0e7d79597
- změněné soubory: public/lib/render-remax-detail.php
- model: gemma4:12b
- zasah_cloveka: (vyplní člověk: ne | po_oprave | prepsano_claudem)
