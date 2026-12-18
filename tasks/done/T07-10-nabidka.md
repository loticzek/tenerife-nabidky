---
id: T07-10
nazev: Menší fotka při sdílení (nabidka.php)
soubory:
  - public/nabidka.php
akceptace: npx vitest run tests/davka-07/foto-velikost.test.mjs -t "nabidka.php" && npx vitest run tests/davka-04/nabidka-php.test.mjs
zavisi_na: T07-01
edit_format: diff
max_pokusu: 2
planovac: claude
---
**Co uvidíš:** Náhled při sdílení odkazu se načte rychleji.

Uprav `public/nabidka.php`, počet změn níže: 2. Každý blok najdi přesně (je v souboru jen jednou) a nahraď ho uvedeným textem. Nic jiného v souboru neměň a nepiš žádný vysvětlující text mimo úpravy.

1) Nahraď blok (kotva: `require_once __DIR__ . '/lib/canarex-data.php';`)

```php
require_once __DIR__ . '/lib/canarex-data.php';
```

tímto:

```php
require_once __DIR__ . '/lib/canarex-data.php';
require_once __DIR__ . '/lib/foto-velikost.php';
```

2) Nahraď blok (kotva: `    ? ($https ? 'https' : 'http') . '://' . $host . $slozka . '/' . $detail['foto']`)

```php
    ? ($https ? 'https' : 'http') . '://' . $host . $slozka . '/' . $detail['foto']
```

tímto:

```php
    ? ($https ? 'https' : 'http') . '://' . $host . $slozka . '/' . tn_foto_velikost($detail['foto'], 'detail')
```

## Výsledek runneru

- čas: 2026-12-16 15:05:26
- stav: done
- důvod: akceptační test prošel
- pokusy: 1
- minuty: 0.4
- větev: task/T07-10
- základ: task/T07-01
- commit: 69892e8c5003b13106073e01cb96fe11e94da0c0
- změněné soubory: public/nabidka.php
- model: gemma4:12b
- zasah_cloveka: (vyplní člověk: ne | po_oprave | prepsano_claudem)
