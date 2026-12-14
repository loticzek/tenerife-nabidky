---
id: T02-07
nazev: Detail nabídky podle zvolené varianty (nabidka.php)
soubory:
  - public/nabidka.php
akceptace: npx vitest run tests/davka-02/stranky-php.test.mjs -t "nabidka.php varianty" && npx vitest run tests/davka-01/nabidka-php.test.mjs
edit_format: diff
max_pokusu: 2
planovac: claude
---
**Co uvidíš:** Po sloučení dávky: detail nabídky má lištu „Varianta vzhledu“; ve variantě REMAX West je v hlavičce a patičce REMAX West.

Uprav `public/nabidka.php` třemi změnami níže. Každý blok najdi přesně (je v souboru jen jednou) a nahraď ho uvedeným textem. Nic jiného v souboru neměň a nepiš žádný vysvětlující text mimo úpravy.

1) Nahraď řádek (kotva: `require_once __DIR__ . '/lib/sablona.php';`)

```php
require_once __DIR__ . '/lib/sablona.php';
```

tímto:

```php
require_once __DIR__ . '/lib/sablona.php';
require_once __DIR__ . '/lib/varianta.php';
```

2) Nahraď blok (5 řádků) (kotva: `    echo tn_sablona($sablona, ['TITULEK' => 'Nabídka nenalezena', 'POPIS' => '', 'OBRAZEK' => ''], ['DETAIL' => tn_nenalezeno_html()]);`)

```php
$sablona = __DIR__ . '/sablony/detail/index.html';

if ($detail === null) {
    http_response_code(404);
    echo tn_sablona($sablona, ['TITULEK' => 'Nabídka nenalezena', 'POPIS' => '', 'OBRAZEK' => ''], ['DETAIL' => tn_nenalezeno_html()]);
```

tímto:

```php
// Varianta vzhledu (Claude, nebo REMAX West) z adresy nebo cookie; obsah detailu je v obou stejný.
$varianta = tn_varianta_z_pozadavku();
$sablona = __DIR__ . ($varianta === 'remax' ? '/sablony/detail-remax/index.html' : '/sablony/detail/index.html');
$prepinac = tn_prepinac_html($varianta, $detail === null ? './' : 'nabidka.php?id=' . $detail['id']);

if ($detail === null) {
    http_response_code(404);
    echo tn_sablona($sablona, ['TITULEK' => 'Nabídka nenalezena', 'POPIS' => '', 'OBRAZEK' => ''], ['DETAIL' => tn_nenalezeno_html(), 'PREPINAC' => $prepinac]);
```

3) Nahraď řádek (kotva: `echo tn_sablona($sablona, ['TITULEK' => $titulek, 'POPIS' => $popis, 'OBRAZEK' => $detail['foto']], ['DETAIL' => tn_detail_html($detail)]);`)

```php
echo tn_sablona($sablona, ['TITULEK' => $titulek, 'POPIS' => $popis, 'OBRAZEK' => $detail['foto']], ['DETAIL' => tn_detail_html($detail)]);
```

tímto:

```php
echo tn_sablona($sablona, ['TITULEK' => $titulek, 'POPIS' => $popis, 'OBRAZEK' => $detail['foto']], ['DETAIL' => tn_detail_html($detail), 'PREPINAC' => $prepinac]);
```

## Výsledek runneru

- čas: 2026-12-14 22:19:09
- stav: done
- důvod: akceptační test prošel
- pokusy: 1
- minuty: 0.4
- větev: task/T02-07
- základ: main
- commit: bf9d7c18d7887fff806e2016fc81336de574b476
- změněné soubory: public/nabidka.php
- model: gemma4:12b
- zasah_cloveka: (vyplní člověk: ne | po_oprave | prepsano_claudem)
